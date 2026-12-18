
/*
* Licensed to the Apache Software Foundation (ASF) under one
* or more contributor license agreements.  See the NOTICE file
* distributed with this work for additional information
* regarding copyright ownership.  The ASF licenses this file
* to you under the Apache License, Version 2.0 (the
* "License"); you may not use this file except in compliance
* with the License.  You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing,
* software distributed under the License is distributed on an
* "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
* KIND, either express or implied.  See the License for the
* specific language governing permissions and limitations
* under the License.
*/

import {map} from 'zrender/src/core/util';
import Element from 'zrender/src/Element';
import ZRText from 'zrender/src/graphic/Text';
import {RectLike} from 'zrender/src/core/BoundingRect';
import ExtensionAPI from '../core/ExtensionAPI';
import GlobalModel from '../model/Global';
import Model from '../model/Model';
import {makeInner} from '../util/model';
import {
    CallbackDataParams, HTMLLabelLayoutOption, HTMLLabelPosition, SeriesLabelOption
} from '../util/types';

type Placement = {
    componentIndex: number
    dataIndex: number
    original: RectLike
    placed: RectLike | null
};
export interface HTMLLayoutResult {
    moved: number
    hidden: number
    diagnostics?: {elapsedMs: number, placements: Placement[]}
}

interface Metadata {
    options: HTMLLabelLayoutOption
    priority: number
    dataIndex: number
    edge: boolean
}
interface Item extends Metadata {
    text: ZRText
    host: Element
    componentIndex: number
    box: RectLike
}
const labelInfo = makeInner<{value?: Metadata}, ZRText>();
const active = makeInner<{enabled?: boolean}, GlobalModel>();
const state = makeInner<{
    result?: HTMLLayoutResult
    restore?: (() => void)[]
    cancel?: () => void
}, ExtensionAPI>();

export function configureHTMLLayout(text: ZRText, model?: Model<SeriesLabelOption>, params?: CallbackDataParams) {
    if (!model) {
        if (text.style.html) {
            labelInfo(text).value = null;
        }
        return;
    }
    const options = model.get('htmlLayout');
    if (!options || !model.ecModel) {
        return;
    }
    active(model.ecModel).enabled = true;
    const score = model.get('htmlPriority') || (options && options.priority);
    const priority = score ? score(params) : 0;
    labelInfo(text).value = {
        options, priority: isFinite(priority) ? priority : 0,
        dataIndex: params.dataIndex, edge: params.dataType === 'edge'
    };
}

export function getHTMLLayoutResult(api: ExtensionAPI): HTMLLayoutResult {
    return api && state(api).result || {moved: 0, hidden: 0};
}

// Restore only our changes before views apply the next option or partial layout.
export function resetHTMLLayout(api: ExtensionAPI) {
    const current = state(api);
    if (current.cancel) {
        current.cancel();
        current.cancel = null;
    }
    const restore = current.restore;
    if (restore) {
        for (let i = restore.length - 1; i >= 0; i--) {
            restore[i]();
        }
        current.restore = null;
    }
    current.result = null;
}

function screenBox(el: Element): RectLike {
    const transform = el.getComputedTransform();
    const rect = el.getBoundingRect().clone();
    if (transform) {
        rect.applyTransform(transform);
    }
    return rect;
}

interface Blocker {
    box: RectLike
    gap: number
}

// Index padded bounds in screen coordinates. Exact comparisons use the larger
// of the two clearances, so adjacent labels do not pay the same gap twice.
function spatialIndex(width: number, height: number) {
    const columns = Math.ceil(width / 64) + 1;
    const cells: Blocker[][] = [];
    return (box: RectLike, gap: number, insert?: boolean): Blocker | 'outside' | null => {
        const right = box.x + box.width;
        const bottom = box.y + box.height;
        if (!insert && (box.x < 0 || box.y < 0 || right > width || bottom > height)) {
            return 'outside';
        }
        const lastX = Math.floor(Math.min(width, right + gap) / 64);
        const lastY = Math.floor(Math.min(height, bottom + gap) / 64);
        const entry = {box, gap};
        for (let y = Math.max(0, Math.floor((box.y - gap) / 64)); y <= lastY; y++) {
            for (let x = Math.max(0, Math.floor((box.x - gap) / 64)); x <= lastX; x++) {
                const key = y * columns + x;
                const cell = cells[key];
                if (insert) {
                    (cell || (cells[key] = [])).push(entry);
                }
                else if (cell) {
                    for (let i = 0; i < cell.length; i++) {
                        const other = cell[i].box;
                        const distance = Math.max(gap, cell[i].gap);
                        if (right + distance > other.x && bottom + distance > other.y
                            && box.x < other.x + other.width + distance
                            && box.y < other.y + other.height + distance) {
                            return cell[i];
                        }
                    }
                }
            }
        }
        return null;
    };
}

const sides: HTMLLabelPosition[] = ['current', 'top', 'bottom', 'right', 'left'];

function findSpace(item: Item, gap: number, test: ReturnType<typeof spatialIndex>): RectLike {
    const {host, box, edge, options} = item;
    const anchor = host && !edge && !host.getTextGuideLine() ? screenBox(host) : box;
    const positions = options.candidates || sides;
    const slide = isFinite(options.maxShift) ? Math.max(0, options.maxShift) : 0;
    for (let i = 0; i < positions.length; i++) {
        const side = positions[i];
        if (side === 'current') {
            if (!test(box, gap)) {
                return box;
            }
            continue;
        }
        const {width, height} = box;
        const rect = {width, height, x: anchor.x + (anchor.width - width) / 2,
            y: anchor.y + (anchor.height - height) / 2};
        const axis = side === 'top' || side === 'bottom' ? 'y' : 'x';
        const size = axis === 'y' ? 'height' : 'width';
        const before = side === 'top' || side === 'left';
        const beside = (b: RectLike, distance: number) => {
            return b[axis] + (before ? -rect[size] - distance : b[size] + distance);
        };
        const start = rect[axis] = beside(anchor, gap);
        // Jump over blockers rather than probing every pixel.
        while (Math.abs(rect[axis] - start) <= slide) {
            const hit = test(rect, gap);
            if (!hit) {
                return rect;
            }
            if (hit === 'outside' || !slide) {
                break;
            }
            const next = beside(hit.box, Math.max(gap, hit.gap));
            if (next === rect[axis]) {
                break;
            }
            rect[axis] = next;
        }
    }
}

function local(el: Element, dx: number, dy: number) {
    const m = el && el.getComputedTransform();
    if (!m) {
        return [dx, dy];
    }
    const det = m[0] * m[3] - m[1] * m[2];
    return Math.abs(det) > 1e-10
        ? [(m[3] * dx - m[2] * dy) / det, (m[0] * dy - m[1] * dx) / det] : null;
}

function shift(item: Item, dx: number, dy: number, restore: (() => void)[]) {
    const {host, text} = item;
    if (!host) {
        const delta = local(text.parent, dx, dy);
        if (!delta) {
            return false;
        }
        const {x, y} = text;
        text.attr({x: x + delta[0], y: y + delta[1]});
        restore.push(() => text.attr({x, y}));
        return true;
    }
    const config = host.textConfig || {};
    const delta = local(config.origin != null && config.rotation != null ? config.local && host : text, dx, dy);
    if (!delta) {
        return false;
    }
    const offset = config.offset;
    host.setTextConfig({offset: [(offset ? offset[0] : 0) + delta[0], (offset ? offset[1] : 0) + delta[1]]});
    restore.push(() => host.setTextConfig({offset}));
    const guide = host.getTextGuideLine();
    const points = guide && guide.shape.points;
    const move = guide && local(guide, dx, dy);
    if (points && points.length > 1 && move) {
        guide.setShape('points', map(points, (p, i) => (i ? [p[0] + move[0], p[1] + move[1]] : p)));
        restore.push(() => guide.setShape('points', points));
    }
    return true;
}

function hide(el: Element, restore: (() => void)[]) {
    if (el && !el.ignore) {
        el.hide();
        restore.push(() => el.show());
    }
}

export function layoutHTMLLabels(ecModel: GlobalModel, api: ExtensionAPI) {
    if (!ecModel.supportsHTMLText || !active(ecModel).enabled) {
        return;
    }
    const current = state(api);
    const zr = api.getZr();
    const restore = current.restore = [] as (() => void)[];
    const result: HTMLLayoutResult = {moved: 0, hidden: 0};
    current.result = result;
    const start = +new Date();
    const items: Item[] = [];
    const index = spatialIndex(api.getWidth(), api.getHeight());
    ecModel.eachSeries(series => {
        api.getViewOfSeriesModel(series).group.traverse(child => {
            if (child.ignore) {
                return true;
            }
            const text = child instanceof ZRText ? child : child.getTextContent();
            if (!text || text.ignore || text.invisible || !text.style.html) {
                return;
            }
            const meta = labelInfo(text).value;
            const box = screenBox(text);
            if (!(box.width > 0 && box.height > 0 && isFinite(box.x + box.y + box.width + box.height))) {
                return;
            }
            if (!meta || !meta.options.avoidOverlap) {
                index(box, 0, true);
            }
            if (meta) {
                if (meta.options.diagnostics && !result.diagnostics) {
                    result.diagnostics = {elapsedMs: 0, placements: []};
                }
                items.push({
                    options: meta.options, priority: meta.priority, dataIndex: meta.dataIndex, edge: meta.edge,
                    box, text, host: text.__hostTarget, componentIndex: series.seriesIndex
                });
            }
        });
    });
    if (!items.length) {
        active(ecModel).enabled = false;
        return;
    }
    items.sort((a, b) => b.priority - a.priority || a.componentIndex - b.componentIndex || a.dataIndex - b.dataIndex);
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const {box, options, dataIndex, componentIndex} = item;
        let placed = box;
        if (options.avoidOverlap) {
            const gap = isFinite(options.gap) ? Math.max(0, options.gap) : 4;
            placed = findSpace(item, gap, index);
            if (placed && (placed.x !== box.x || placed.y !== box.y)) {
                if (shift(item, placed.x - box.x, placed.y - box.y, restore)) {
                    result.moved++;
                }
                else {
                    placed = null;
                }
            }
            if (!placed && options.overflow === 'keep') {
                placed = box;
            }
            if (placed) {
                index(placed, gap, true);
            }
            else {
                hide(item.text, restore);
                hide(item.host && item.host.getTextGuideLine(), restore);
                result.hidden++;
            }
        }
        if (options.diagnostics) {
            result.diagnostics.placements.push({componentIndex, dataIndex, original: box, placed: placed || null});
        }
    }
    if (result.diagnostics) {
        result.diagnostics.elapsedMs = +new Date() - start;
    }
    // Animated hosts may not have reached their target geometry on the layout pass.
    if (!zr.animation.isFinished()) {
        const settle = () => {
            if (zr.animation.isFinished()) {
                resetHTMLLayout(api);
                layoutHTMLLabels(ecModel, api);
            }
        };
        zr.on('rendered', settle);
        current.cancel = () => zr.off('rendered', settle);
    }
}
