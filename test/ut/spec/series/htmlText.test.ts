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

import { createChart } from '../../core/utHelper';
import { EChartsType, init } from '../../../../src/echarts.all';

describe('HTML series labels', function () {
    let chart: EChartsType;
    const proto = HTMLCanvasElement.prototype as any;
    const ctx = CanvasRenderingContext2D.prototype as any;
    const savedContent = Object.getOwnPropertyDescriptor(proto, 'content');
    const savedDraw = Object.getOwnPropertyDescriptor(ctx, 'drawElementImage');

    function enable() {
        Object.defineProperty(proto, 'content', {value: '', configurable: true});
        Object.defineProperty(ctx, 'drawElementImage', {value: jest.fn(), configurable: true});
    }

    function leaves() {
        return chart.getZr().storage.getDisplayList().filter(el => el.type === 'html-text');
    }

    function render(factory: Function, mode = 'html') {
        chart.setOption({
            animation: false,
            xAxis: {type: 'category', data: ['A', 'B']},
            yAxis: {max: 100},
            series: [{
                type: 'bar', data: [20, 60],
                label: {
                    show: true, position: 'top', renderMode: mode,
                    formatter: 'plain-{c}', width: 70, height: 22, htmlFormatter: factory
                }
            }]
        });
    }

    afterEach(() => {
        if (chart && !chart.isDisposed()) {
            chart.dispose();
        }
        delete proto.content;
        delete ctx.drawElementImage;
        if (savedContent) {
            Object.defineProperty(proto, 'content', savedContent);
        }
        if (savedDraw) {
            Object.defineProperty(ctx, 'drawElementImage', savedDraw);
        }
    });

    it('keeps existing labels unchanged without native support', async () => {
        delete ctx.drawElementImage;
        chart = createChart();
        const factory = jest.fn();
        render(factory);
        expect(factory).not.toHaveBeenCalled();
        expect(leaves()).toHaveLength(0);
        expect(chart.getZr().storage.getDisplayList().some(el => el.style.text === 'plain-60')).toBe(true);
        expect(await chart.whenHTMLTextReady()).toBe(true);
    });

    it('allows cached layers without enabling the HTML factory on unsupported browsers', () => {
        delete ctx.drawElementImage;
        const root = document.createElement('div');
        chart = init(root, null, {
            width: 600, height: 400, htmlText: {cache: 'layer', willReadFrequently: true}
        });
        const factory = jest.fn();
        render(factory);
        expect(factory).not.toHaveBeenCalled();
        expect(root.querySelector('[drawable]')).toBeNull();
        expect(root.querySelectorAll('canvas')).toHaveLength(1);
    });

    it('uses the data formatter context and a distinct node per item', () => {
        enable();
        chart = createChart();
        const factory = jest.fn(() => document.createElement('button'));
        render(factory);
        expect(factory).toHaveBeenCalledWith(expect.objectContaining({name: 'B', value: 60, dataIndex: 1}));
        const items = leaves();
        expect(items).toHaveLength(2);
        expect(items[0].style.html).not.toBe(items[1].style.html);
        expect(items[0].getBoundingRect()).toMatchObject({width: 70, height: 22});
    });

    it('accepts null per item and switches back to richText on merge', () => {
        enable();
        chart = createChart();
        const factory = jest.fn((p: {value: number}) => p.value === 20 ? null : document.createElement('span'));
        render(factory);
        expect(leaves()).toHaveLength(1);
        factory.mockClear();
        render(factory, 'richText');
        expect(leaves()).toHaveLength(0);
        expect(factory).not.toHaveBeenCalled();
    });

    it('does not reparent user content or parse a returned string as markup', () => {
        enable();
        chart = createChart();
        const owner = document.createElement('section');
        const node = owner.appendChild(document.createElement('div'));
        render((p: {dataIndex: number}) => p.dataIndex ? '<b>value</b>' : node);
        expect(leaves()).toHaveLength(0);
        expect(node.parentElement).toBe(owner);
    });

    it('skips HTML factories for SVG and SSR even when the API exists', () => {
        enable();
        chart = init(null, null, {renderer: 'svg', ssr: true, width: 540, height: 360});
        const factory = jest.fn();
        render(factory);
        expect(chart.renderToSVGString()).toContain('plain-60');
        expect(factory).not.toHaveBeenCalled();
    });

    it('preserves an explicit zero timeout and delegates null to the renderer default', () => {
        chart = createChart();
        const ready = jest.spyOn(chart.getZr(), 'whenHTMLTextReady').mockResolvedValue(true);
        chart.whenHTMLTextReady(0);
        chart.whenHTMLTextReady(null);
        expect(ready.mock.calls).toEqual([[0], [undefined]]);
        ready.mockRestore();
    });

    it('resolves readiness after disposal without accessing the disposed renderer', async () => {
        chart = createChart();
        chart.dispose();
        expect(await chart.whenHTMLTextReady()).toBe(false);
    });
});
