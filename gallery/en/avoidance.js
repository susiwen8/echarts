"use strict";
// Use a fixed seed so that changing the count keeps the existing stations.
const avoidance = (() => {
    const directions = {
        all: ['current', 'bottom', 'right', 'left', 'top'], vertical: ['current', 'bottom', 'top'],
        horizontal: ['current', 'right', 'left'], original: ['current']
    };
    const field = (id) => document.getElementById(id);
    const checked = (id) => document.getElementById(id).checked;
    const hubs = [[19, 66], [48, 72], [79, 69], [26, 30], [57, 29], [80, 34]];
    let seed = 127;
    function random() {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
    }
    function color(flow) {
        return flow > 740 ? '#bb492a' : flow > 430 ? '#5147c5' : '#107673';
    }
    const stations = Array.from({ length: 1000 }, (_, i) => {
        const [cx, cy] = hubs[i % hubs.length];
        const flow = 100 + Math.floor(random() * 900);
        const x = cx + (random() + random() - 1) * 18, y = cy + (random() + random() - 1) * 23;
        const name = String.fromCharCode(65 + Math.floor(i / 100)) + String(i % 100).padStart(2, '0');
        return { name, value: [x, y, flow], symbolSize: 5 + flow / 120, itemStyle: { color: color(flow) } };
    });
    const traffic = (p) => Number(p.value[2]);
    function stationTile(p) {
        const tile = document.createElement('div');
        tile.className = 'station-tile';
        const count = document.createElement('b');
        count.textContent = String(traffic(p));
        count.style.color = color(traffic(p));
        tile.append(p.name, count);
        return tile;
    }
    const full = () => [{ start: 0, end: 100 }, { start: 0, end: 100 }];
    let ranges = full();
    // Collision avoidance options
    function option(html) {
        const priority = field('stationPriority').value;
        const count = Number(field('stationCount').value);
        const zoom = { type: 'inside', minSpan: 10, filterMode: 'filter', throttle: 55 };
        const axis = { type: 'value', min: 0, max: 100, show: false };
        return {
            animation: false, backgroundColor: '#f7f9fe',
            grid: { left: 16, right: 16, top: 20, bottom: 20 }, xAxis: axis, yAxis: { ...axis },
            dataZoom: [{ ...zoom, xAxisIndex: 0, ...ranges[0] }, { ...zoom, yAxisIndex: 0, ...ranges[1] }],
            tooltip: { trigger: 'item', renderMode: 'richText', confine: true, formatter: 'Station {b} · {@[2]} passengers/hour' },
            // Native setup
            series: [{ type: 'scatter', data: stations.slice(0, count), emphasis: { scale: false },
                    label: { show: true, position: 'top', distance: 4, formatter: '{b}  {@[2]}', color: '#24365b',
                        renderMode: html ? 'html' : 'richText', htmlFormatter: stationTile,
                        htmlLayout: {
                            avoidOverlap: checked('avoidEnabled'), diagnostics: true,
                            candidates: directions[field('stationDirection').value],
                            gap: Number(field('stationGap').value), maxShift: 16,
                            priority: (p) => priority === 'high' ? traffic(p) : priority === 'low' ? -traffic(p) : 0
                        }
                    }
                }]
        };
    }
    let guides;
    let latest;
    function clear(chart) {
        if (guides)
            chart.getZr().remove(guides);
        guides = undefined;
        latest = undefined;
    }
    // Use CSS pixels from the layout engine. Guides share the label canvas and ignore pointer events.
    function display(chart, result) {
        clear(chart);
        latest = result;
        const layout = result.layout, trace = layout?.diagnostics;
        const active = result.mode === 'html' || result.reason === 'empty';
        const boxes = !!trace && checked('stationBoxes');
        const paths = !!trace && checked('stationPaths') && checked('avoidEnabled');
        $('stationVisible').textContent = active ? String(result.rendered + result.reused - (layout?.hidden ?? 0)) : '—';
        $('stationMoved').textContent = active ? String(layout?.moved ?? 0) : '—';
        $('stationHidden').textContent = active ? String(layout?.hidden ?? 0) : '—';
        $('stationTime').textContent = trace && checked('avoidEnabled') ? trace.elapsedMs.toFixed(2) + ' ms' : '—';
        $('guideKey').textContent = [boxes ? 'Purple boxes show visible labels. Dashed red boxes mark the original bounds of hidden labels.' : '',
            paths ? 'Orange dots mark starting positions. Arrows point to the new positions.' : ''].filter(Boolean).join(' · ');
        if (!trace || (!boxes && !paths))
            return;
        const g = charts.graphic;
        guides = new g.Group({ name: 'avoidance-guides', silent: true });
        const common = { silent: true, z: 100 };
        const orange = '#cf610c';
        for (const { original, placed } of trace.placements) {
            if (boxes)
                guides.add(new g.Rect({ ...common, shape: { ...(placed ?? original) },
                    style: { fill: 'none', stroke: placed ? '#6454ce' : '#d94b60', lineDash: placed ? undefined : [3, 3], opacity: placed ? .9 : .55 } }));
            if (!paths || !placed || (original.x === placed.x && original.y === placed.y))
                continue;
            const x1 = original.x + original.width / 2, y1 = original.y + original.height / 2;
            const x2 = placed.x + placed.width / 2, y2 = placed.y + placed.height / 2;
            const angle = Math.atan2(y2 - y1, x2 - x1), dx = Math.cos(angle), dy = Math.sin(angle);
            guides.add(new g.Circle({ ...common, shape: { cx: x1, cy: y1, r: 2.5 }, style: { fill: orange } }));
            guides.add(new g.Line({ ...common, shape: { x1, y1, x2, y2 }, style: { stroke: orange, lineWidth: 1.5 } }));
            guides.add(new g.Polygon({ ...common, shape: { points: [[x2, y2], [x2 - 6 * dx + 3 * dy, y2 - 6 * dy - 3 * dx],
                        [x2 - 6 * dx - 3 * dy, y2 - 6 * dy + 3 * dx]] }, style: { fill: orange } }));
        }
        chart.getZr().add(guides);
    }
    function sync(show, html) {
        $('avoidControls').hidden = $('avoidReport').hidden = !show;
        if (!show)
            return;
        $('gapValue').textContent = field('stationGap').value + ' px';
        field('avoidEnabled').disabled = field('stationBoxes').disabled = !html;
        for (const id of ['stationGap', 'stationDirection', 'stationPriority', 'stationPaths']) {
            field(id).disabled = !html || !checked('avoidEnabled');
        }
    }
    function bind(chart, refresh) {
        const controls = $('avoidControls');
        controls.oninput = event => {
            const id = event.target.id;
            if (id === 'stationBoxes' || id === 'stationPaths') {
                if (latest)
                    display(chart, latest);
            }
            else
                refresh(false);
        };
        chart.on('datazoom', () => {
            if (controls.hidden)
                return;
            const zoom = chart.getOption().dataZoom;
            ranges = zoom.map(({ start, end }) => ({ start, end }));
            refresh(true);
        });
        function zoomTo(next) {
            chart.dispatchAction({ type: 'dataZoom', batch: next.map((r, dataZoomIndex) => ({ ...r, dataZoomIndex })) });
        }
        button('stationZoomIn').onclick = () => zoomTo(ranges.map(({ start, end }) => {
            const half = Math.max(5, (end - start) * .35), center = (start + end) / 2;
            return { start: center - half, end: center + half };
        }));
        button('stationReset').onclick = () => zoomTo(full());
    }
    return { option, bind, sync, display, clear };
})();
