"use strict";
// Adapted from echarts-html-label under MIT. See LICENSE-MIT.txt.
const identity = [1, 0, 0, 1, 0, 0];
const defaults = ['current', 'top', 'bottom', 'right', 'left'];
// Work in CSS pixels. A rotated/scaled label occupies its enclosing screen rectangle.
function bounds(el, m) {
    const r = el.getBoundingRect?.();
    if (!r)
        return;
    const w = r.width, h = r.height;
    const width = Math.abs(m[0] * w) + Math.abs(m[2] * h);
    const height = Math.abs(m[1] * w) + Math.abs(m[3] * h);
    const cx = r.x + w / 2, cy = r.y + h / 2;
    const x = m[0] * cx + m[2] * cy + m[4] - width / 2;
    const y = m[1] * cx + m[3] * cy + m[5] - height / 2;
    if (width > 0 && height > 0 && Number.isFinite(x + y + width + height))
        return { x, y, width, height };
}
function localDelta(m, dx, dy) {
    const det = m[0] * m[3] - m[1] * m[2];
    if (!Number.isFinite(det) || Math.abs(det) < 1e-10)
        return;
    return [(m[3] * dx - m[2] * dy) / det, (m[0] * dy - m[1] * dx) / det];
}
function candidate(pos, box, anchor, gap) {
    const { width, height } = box;
    const x = anchor.x + (anchor.width - width) / 2, y = anchor.y + (anchor.height - height) / 2;
    switch (pos) {
        case 'top': return { x, y: anchor.y - height - gap, width, height };
        case 'bottom': return { x, y: anchor.y + anchor.height + gap, width, height };
        case 'left': return { x: anchor.x - width - gap, y, width, height };
        case 'right': return { x: anchor.x + anchor.width + gap, y, width, height };
        default: return box;
    }
}
// Variable-size cards can span many cells. Index the padded rectangles, then
// test exact distances so two gaps combine by max, not addition.
function occupancy(width, height) {
    const step = 64, cols = Math.ceil(width / step) + 1;
    const cells = new Map();
    function visit(rect, gap, insert) {
        const x = rect.x, y = rect.y, right = x + rect.width, bottom = y + rect.height;
        if (!insert && (x < 0 || y < 0 || right > width || bottom > height))
            return 'outside';
        const endX = Math.floor(Math.min(width, right + gap) / step);
        const endY = Math.floor(Math.min(height, bottom + gap) / step);
        for (let j = Math.max(0, Math.floor((y - gap) / step)); j <= endY; j++) {
            for (let i = Math.max(0, Math.floor((x - gap) / step)); i <= endX; i++) {
                const key = j * cols + i, cell = cells.get(key);
                if (insert) {
                    if (cell)
                        cell.push({ rect, gap });
                    else
                        cells.set(key, [{ rect, gap }]);
                }
                else if (cell)
                    for (const other of cell) {
                        const b = other.rect, g = Math.max(gap, other.gap);
                        if (right + g > b.x && bottom + g > b.y && x < b.x + b.width + g && y < b.y + b.height + g)
                            return { rect: b, gap: g };
                    }
            }
        }
        return undefined;
    }
    return visit;
}
function hide(el, undo) {
    const old = el.ignore;
    el.ignore = true;
    el.markRedraw?.();
    undo.push(() => { el.ignore = old; el.markRedraw?.(); });
}
// Prefer the native offset so ZRender also moves hit testing and state labels.
// Standalone component text has no host. Its decorated style is already reversible.
function move(entry, delta, dx, dy, undo) {
    const { text, host } = entry;
    if (host?.setTextConfig) {
        const offset = host.textConfig?.offset;
        host.setTextConfig({ offset: [(offset?.[0] ?? 0) + delta[0], (offset?.[1] ?? 0) + delta[1]] });
        undo.push(() => host.setTextConfig?.({ offset }));
    }
    else {
        const shift = (dx, dy) => {
            const active = text.currentStates?.slice();
            if (active?.length)
                text.clearStates(true);
            try {
                const style = text.style;
                text.useStyle({ ...style, x: (style.x ?? 0) + dx, y: (style.y ?? 0) + dy });
            }
            finally {
                if (active?.length)
                    text.useStates(active, true);
            }
        };
        shift(delta[0], delta[1]);
        undo.push(() => shift(-delta[0], -delta[1]));
    }
    const line = host?.getTextGuideLine?.(), points = line?.shape?.points;
    if (!line?.setShape || !points || points.length < 2)
        return;
    const d = localDelta(line.getComputedTransform?.() ?? identity, dx, dy);
    if (!d)
        return;
    // Keep the attachment on the slice and translate the elbow and endpoint.
    line.setShape('points', points.map((p, i) => i ? [p[0] + d[0], p[1] + d[1]] : p));
    undo.push(() => line.setShape?.('points', points));
}
function placeLabels(entries, zr, undo) {
    const stats = { moved: 0, hidden: 0 };
    const trace = entries.some(e => e.options?.diagnostics);
    const start = trace ? performance.now() : 0;
    if (trace)
        stats.diagnostics = { elapsedMs: 0, placements: [] };
    const width = zr.getWidth?.(), height = zr.getHeight?.();
    if (!width || !height)
        return stats;
    const occupied = occupancy(width, height);
    const moving = [];
    for (const entry of entries) {
        const { text, options } = entry;
        if (text.ignore || text.invisible)
            continue;
        const matrix = text.getComputedTransform?.() ?? identity;
        const box = bounds(text, matrix);
        if (!box)
            continue;
        if (!options?.avoidOverlap) {
            occupied(box, 0, true);
            if (options?.diagnostics)
                stats.diagnostics.placements.push({ componentIndex: entry.componentIndex, dataIndex: entry.dataIndex, original: box, placed: box });
        }
        else
            moving.push({ entry, options, box, matrix });
    }
    moving.sort((a, b) => b.entry.priority - a.entry.priority);
    for (const { entry, options, box, matrix } of moving) {
        const { host, text } = entry;
        const gap = Number.isFinite(options.gap) ? Math.max(0, options.gap) : 4;
        // For point labels, try the sides of the symbol. For guides and edges,
        // keep the original attachment as the reference instead of the whole path.
        const anchor = entry.point && host && !host.getTextGuideLine?.()
            ? bounds(host, host.getComputedTransform?.() ?? identity) ?? box : box;
        const maxShift = Number.isFinite(options.maxShift) ? Math.max(0, options.maxShift) : 0;
        let placed = false;
        for (const pos of options.candidates ?? defaults) {
            const rect = candidate(pos, box, anchor, gap);
            const startX = rect.x, startY = rect.y;
            let collision = occupied(rect, gap, false);
            // Walk past blockers, never scan pixel by pixel.
            while (maxShift && pos !== 'current' && collision && collision !== 'outside') {
                const b = collision.rect, g = collision.gap;
                if (pos === 'top')
                    rect.y = b.y - g - rect.height;
                else if (pos === 'bottom')
                    rect.y = b.y + b.height + g;
                else if (pos === 'left')
                    rect.x = b.x - g - rect.width;
                else if (pos === 'right')
                    rect.x = b.x + b.width + g;
                else
                    break;
                if (Math.abs(rect.x - startX) + Math.abs(rect.y - startY) > maxShift)
                    break;
                const next = occupied(rect, gap, false);
                if (next && next !== 'outside' && next.rect === b)
                    break;
                collision = next;
            }
            if (collision)
                continue;
            const dx = rect.x - box.x, dy = rect.y - box.y;
            if (dx || dy) {
                const config = host?.textConfig;
                const basis = config?.origin != null && config.rotation != null
                    ? (config.local && host?.getComputedTransform?.()) || identity : matrix;
                const delta = localDelta(basis, dx, dy);
                if (!delta)
                    continue;
                move(entry, delta, dx, dy, undo);
                stats.moved++;
            }
            occupied(rect, gap, true);
            if (options?.diagnostics)
                stats.diagnostics.placements.push({ componentIndex: entry.componentIndex, dataIndex: entry.dataIndex, original: box, placed: rect });
            placed = true;
            break;
        }
        if (!placed) {
            if (options?.diagnostics)
                stats.diagnostics.placements.push({ componentIndex: entry.componentIndex, dataIndex: entry.dataIndex, original: box, placed: options.overflow === 'keep' ? box : null });
            if (options.overflow === 'keep')
                occupied(box, gap, true);
            else {
                hide(text, undo);
                const line = host?.getTextGuideLine?.();
                if (line)
                    hide(line, undo);
                stats.hidden++;
            }
        }
    }
    if (stats.diagnostics)
        stats.diagnostics.elapsedMs = performance.now() - start;
    return stats;
}
