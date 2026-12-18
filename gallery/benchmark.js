"use strict";
(() => {
    const { echarts } = window;
    const { badge, trend, progress, ranking, sparkline, avatar, table, kpi, markdown, math } = templatesHTML;
    const templates = {
        badge: (p) => badge('ID ' + (p.dataIndex + 1)),
        trend: (p) => trend(Math.round(p.y - 50)),
        progress: (p) => progress(Math.round(p.y)),
        ranking: (p) => ranking(p.dataIndex + 1, 'Channel'),
        sparkline: (p) => sparkline([12, 25, 20, 42, 38, Math.round(p.y)]),
        avatar: (p) => avatar('User ' + (p.dataIndex + 1)),
        table: (p) => table([['X', p.x.toFixed(1)], ['Y', p.y.toFixed(1)]]),
        kpi: (p) => kpi('Score', Math.round(p.y), { delta: Math.round(p.y - 50) }),
        markdown: (p) => markdown('**Group** *' + (p.dataIndex % 10 + 1) + '*'),
        math: (p) => math('x_{' + (p.dataIndex + 1) + '} = ' + p.x.toFixed(1))
    };
    let name = 'trend';
    const el = (id) => document.getElementById(id);
    const count = el('count');
    const large = el('large');
    const lod = el('lod');
    const rows = el('rows');
    const chart = echarts.init(el('chart'), null, { renderer: 'canvas' });
    let view;
    let running = false;
    let revision = 0;
    const buttons = new Map();
    const ms = (n) => n.toFixed(2) + ' ms';
    const frame = () => new Promise(resolve => requestAnimationFrame(() => resolve()));
    for (const key of Object.keys(templates)) {
        const button = document.createElement('button');
        button.append(templates[key]({ x: 36.7, y: 72, dataIndex: 2 }), key);
        button.onclick = () => { name = key; void render(); };
        buttons.set(key, button);
        el('gallery').append(button);
    }
    function display(stats) {
        const readings = el('readings');
        readings.replaceChildren();
        for (const [caption, value] of [
            ['Visible points', stats.visible], ['Labels shown', stats.rendered + stats.reused],
            ['Drawn', stats.rendered], ['Reused', stats.reused],
            ['Label time', ms(stats.elapsedMs)], ['Nodes', stats.nodes]
        ]) {
            const label = document.createElement('span');
            const number = document.createElement('b');
            number.textContent = String(value);
            label.append(String(caption), number);
            readings.append(label);
        }
        if (!running)
            el('notice').textContent = stats.mode === 'native'
                ? 'HTML-in-Canvas is unavailable. You can still view the scatter plot and template previews.'
                : stats.failed ? stats.failed + ' labels failed to render' : stats.compact ? 'Showing simplified labels' : '';
    }
    async function render() {
        const job = ++revision;
        view?.dispose();
        view = undefined;
        for (const [key, button] of buttons)
            button.setAttribute('aria-pressed', String(key === name));
        let seed = 1234;
        const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
        const data = Array.from({ length: Number(count.value) }, () => [random() * 100, random() * 100]);
        chart.setOption({
            animation: false, grid: { left: 42, top: 36, right: 28, bottom: 78 },
            xAxis: { type: 'value', min: 0, max: 100 }, yAxis: { type: 'value', min: 0, max: 100 },
            dataZoom: [{ type: 'slider', xAxisIndex: 0, height: 22, bottom: 12, showDataShadow: false }],
            series: [{ type: 'scatter', large: large.checked, largeThreshold: 2000, progressive: 0, symbolSize: 5, itemStyle: { color: '#7165ee', opacity: .45 }, data }]
        }, true);
        // Pick a grid cell wide enough for the current template.
        const rule = {
            width: name === 'trend' || name === 'badge' ? 78 : 144,
            height: name === 'table' ? 58 : name === 'avatar' ? 28 : name === 'trend' || name === 'badge' ? 24 : 32,
            maxLabels: 60,
            render: templates[name], compact: lod.checked ? (p) => badge(Math.round(p.y)) : undefined
        };
        view = createViewportLabels(chart, rule, data, display);
        const stats = await view.whenReady().catch(error => { if (job === revision)
            throw error; });
        if (job === revision && stats)
            display(stats);
        return stats;
    }
    // Benchmark options
    async function run() {
        if (running)
            return;
        running = true;
        const controls = document.querySelectorAll('main button:not(#toggleSource):not(#sourcePanel button), select, input');
        controls.forEach(item => item.disabled = true);
        el('chart').style.pointerEvents = 'none';
        rows.replaceChildren();
        try {
            el('config').textContent = name + (lod.checked ? ' · Simplify dense labels' : ' · Full templates')
                + (large.checked ? ' · Large threshold 2,000' : ' · Standard scatter');
            for (const size of Array.from(count.options, o => o.value)) {
                count.value = size;
                el('notice').textContent = 'Testing ' + size + ' points…';
                const cold = await render();
                if (!cold || cold.mode !== 'html' || cold.failed)
                    throw Error('Initial render failed');
                const hot = await view.refresh();
                if (hot.failed || !hot.selected)
                    throw Error('No labels to measure');
                let peak = hot.nodes;
                await frame();
                const start = performance.now();
                const steps = 24;
                for (let i = 1; i <= steps; i++) {
                    const offset = 35 * i / steps;
                    chart.dispatchAction({ type: 'dataZoom', start: offset, end: offset + 58 });
                    const result = await view.whenReady();
                    if (result.failed || result.mode !== 'html')
                        throw Error('Zoom render failed');
                    peak = Math.max(peak, result.nodes);
                    await frame();
                }
                const fps = steps * 1000 / (performance.now() - start);
                display(view.getStats());
                const row = rows.insertRow();
                for (const text of [size, String(cold.selected), ms(cold.elapsedMs), ms(hot.elapsedMs),
                    (100 * hot.reused / hot.selected).toFixed(1) + '%', fps.toFixed(1) + ' fps', String(peak)]) {
                    row.insertCell().textContent = text;
                }
            }
            el('notice').textContent = 'All five sizes complete';
        }
        catch (error) {
            el('notice').textContent = String(error);
        }
        finally {
            running = false;
            controls.forEach(item => item.disabled = false);
            el('chart').style.pointerEvents = '';
        }
    }
    window.addEventListener('resize', () => { chart.resize(); void view?.refresh(); });
    count.onchange = large.onchange = lod.onchange = () => { void render(); };
    el('repeat').onclick = async () => {
        const job = revision;
        const current = view;
        if (!current)
            return;
        // A repeat requested during a template change should measure the warm cache.
        await current.whenReady().catch(() => null);
        if (job !== revision || running)
            return;
        const stats = await current.refresh().catch(() => null);
        if (job === revision && stats)
            display(stats);
    };
    el('run').onclick = run;
    if (!viewportSupported) {
        el('run').disabled = true;
        el('repeat').disabled = true;
    }
    void render();
})();
