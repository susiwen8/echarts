"use strict";
const viewportSupported = 'content' in HTMLCanvasElement.prototype &&
    'drawElementImage' in CanvasRenderingContext2D.prototype;
// Sample at most one point per cell. Keep the text element while its point
// remains selected, even as the dataZoom filter changes internal indices.
function createViewportLabels(chart, rule, data, display) {
    const { graphic } = window.echarts;
    const group = new graphic.Group({ silent: true });
    const active = new Map();
    const zr = chart.getZr();
    zr.add(group);
    let generation = 0, compact = false;
    let stats;
    let pending;
    async function paint(job) {
        const start = performance.now();
        const columns = Math.max(1, Math.floor((chart.getWidth() - 70) / rule.width));
        const rows = Math.max(1, Math.floor((chart.getHeight() - 114) / rule.height));
        const bins = new Map();
        let visible = 0, reused = 0;
        for (let i = 0; i < data.length; i++) {
            const [x, y] = chart.convertToPixel({ seriesIndex: 0 }, data[i]);
            if (!Number.isFinite(x + y) || !chart.containPixel({ gridIndex: 0 }, [x, y]))
                continue;
            visible++;
            const col = Math.min(columns - 1, Math.floor((x - 42) * columns / (chart.getWidth() - 70)));
            const row = Math.min(rows - 1, Math.floor((y - 36) * rows / (chart.getHeight() - 114)));
            const key = col + columns * row;
            if (viewportSupported && !bins.has(key) && bins.size < rule.maxLabels)
                bins.set(key, { x, y, i });
        }
        const small = !!rule.compact && visible > rule.maxLabels * 4;
        const keep = new Set(Array.from(bins.values(), b => b.i));
        for (const [i, node] of active) {
            if (small !== compact || !keep.has(i)) {
                group.remove(node);
                active.delete(i);
            }
        }
        compact = small;
        for (const { i, x, y } of bins.values()) {
            const old = active.get(i);
            if (old) {
                old.attr({ x, y });
                reused++;
                continue;
            }
            const element = (small ? rule.compact : rule.render)({ dataIndex: i, x: data[i][0], y: data[i][1] });
            const node = new graphic.Text({ x, y, z: 7, silent: true, style: {
                    text: String(i + 1), html: element, align: 'center', verticalAlign: 'bottom'
                } });
            active.set(i, node);
            group.add(node);
        }
        zr.refreshImmediately();
        const ready = !bins.size || await chart.whenHTMLTextReady(10000);
        const nodes = chart.getDom().querySelectorAll('canvas [drawable]').length;
        const result = { mode: viewportSupported ? 'html' : 'native', visible, selected: bins.size,
            reused, rendered: bins.size - reused, compact, elapsedMs: performance.now() - start, nodes,
            failed: ready ? Math.max(0, bins.size - nodes) : bins.size };
        if (job === generation) {
            stats = result;
            display(result);
        }
        return result;
    }
    const refresh = () => pending = paint(++generation);
    const onZoom = () => { void refresh(); };
    chart.on('datazoom', onZoom);
    refresh();
    return { refresh, whenReady: () => pending, getStats: () => stats, dispose() {
            generation++;
            chart.off('datazoom', onZoom);
            zr.remove(group);
            active.clear();
        } };
}
