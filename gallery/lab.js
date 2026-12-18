"use strict";
// ECharts series and components own their labels. No absolutely positioned DOM overlay.
(() => {
    const byId = (id) => document.getElementById(id);
    const el = (tag, cls, text = '') => {
        const node = document.createElement(tag);
        node.className = cls;
        node.textContent = text;
        return node;
    };
    const api = window.echarts;
    const host = byId('chart');
    const save = byId('save');
    const actions = byId('actions');
    const summary = byId('summary');
    const fallback = byId('fallback');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    function label(htmlFormatter) {
        return { show: true, renderMode: 'html', htmlFormatter, htmlKey: (p) => p.name };
    }
    async function ready() {
        if (!await chart.whenHTMLTextReady(5000))
            throw Error('HTMLText paint timeout');
        return !!host.querySelector('canvas [drawable]');
    }
    const chart = api.init(host, null, { renderer: 'canvas', devicePixelRatio: 2 });
    const palette = ['#5247dc', '#008572', '#cb6629', '#9961d9'];
    const splitLine = { lineStyle: { color: '#e6eaf3', type: 'dashed' } };
    const scenes = ['edit', 'market', 'org', 'morph', 'components'];
    let scene = '';
    let revision = 0;
    let timer = 0;
    let playing = !reduced.matches;
    let shape = 'bar';
    const narrow = () => chart.getWidth() < 600;
    function action(text, run, id, parent = actions) {
        const button = el('button', '', text);
        button.id = id;
        button.onclick = run;
        parent.append(button);
        return button;
    }
    function heading(title, hint) {
        byId('headline').textContent = title;
        byId('hint').textContent = hint;
        host.setAttribute('aria-label', title);
    }
    // An edit commits on Enter or change. Keep the active input and selection.
    const initial = [64, 87, 48, 72];
    const values = initial.slice();
    const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
    function editor(i, previous) {
        const input = previous instanceof HTMLInputElement ? previous : el('input', 'lab-input');
        if (!previous)
            input.type = 'number';
        input.min = '0';
        input.max = '100';
        input.step = '1';
        input.setAttribute('aria-label', quarters[i] + ' · target');
        if (input.value !== String(values[i]))
            input.value = String(values[i]);
        const commit = () => {
            if (input.value === '' || !input.validity.valid) {
                input.value = String(values[i]);
                byId('notice').textContent = 'Enter a whole number from 0 to 100.';
                return;
            }
            if (input.valueAsNumber === values[i])
                return;
            values[i] = input.valueAsNumber;
            byId('notice').textContent = quarters[i] + ' → ' + values[i];
            void render();
        };
        input.onchange = commit;
        input.onkeydown = event => {
            if (event.key === 'Enter') {
                event.preventDefault();
                commit();
            }
            if (event.key === 'Escape')
                input.value = String(values[i]);
        };
        return input;
    }
    const editLabel = (p, old) => editor(p.dataIndex, old);
    function editOption() {
        byId('metric').textContent = 'Quarterly targets';
        summary.textContent = 'Total ' + values.reduce((a, b) => a + b, 0);
        return {
            grid: { top: 68, bottom: 44, left: 42, right: 12, outerBoundsMode: 'none' },
            xAxis: { type: 'category', data: quarters, axisTick: { show: false } },
            yAxis: { type: 'value', min: 0, max: 100, interval: 25, splitLine },
            series: [{ id: 'goals', type: 'bar', barWidth: '48%', barMaxWidth: 88,
                    data: values.map((value, i) => ({ id: quarters[i], name: quarters[i], value,
                        itemStyle: { color: palette[i], borderRadius: [8, 8, 0, 0] } })),
                    label: { ...label(editLabel), position: 'top', distance: 10, formatter: '{c}' } }]
        };
    }
    // Deterministic ticks let both implementations replay the same price path.
    const price = (t) => +(124 + 2.4 * Math.sin(t / 4) + 0.8 * Math.cos(t * 1.7)
        + 1.1 * Math.sin(t / 9)).toFixed(2);
    let tick = 32;
    const quote = (_, previous) => {
        const card = previous || el('div', 'lab-quote');
        const delta = price(tick) - price(tick - 1);
        card.dataset.trend = delta >= 0 ? 'up' : 'down';
        card.replaceChildren(el('strong', '', '$' + price(tick).toFixed(2)), el('span', '', (delta >= 0 ? '▲ +' : '▼ ') + delta.toFixed(2)));
        return card;
    };
    function marketOption() {
        const data = Array.from({ length: 32 }, (_, i) => [i, price(tick - 31 + i)]);
        const color = price(tick) >= price(tick - 1) ? '#008572' : '#c33756';
        byId('metric').textContent = 'NOVA  ·  $' + price(tick).toFixed(2);
        byId('play').textContent = playing ? 'Pause' : 'Play';
        summary.textContent = 'Sample data · ' + (tick - 31) + '–' + tick;
        return {
            grid: { left: 44, right: narrow() ? 91 : 120, top: 34, bottom: 42, outerBoundsMode: 'none' },
            xAxis: { type: 'value', min: 0, max: 31, interval: narrow() ? 15 : 5,
                axisLabel: { showMaxLabel: false, formatter: (x) => 'T−' + (31 - x) } },
            yAxis: { type: 'value', min: 119, max: 129, interval: 2, splitLine },
            series: [
                { id: 'prices', type: 'line', data, showSymbol: false, lineStyle: { width: 3, color },
                    areaStyle: { color: new api.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: color + '42' }, { offset: 1, color: color + '03' }]) } },
                { id: 'latest', type: 'scatter', symbolSize: 10,
                    data: [{ name: 'NOVA', id: 'last', value: data[31] }], itemStyle: { color, opacity: 1 },
                    label: { ...label(quote), position: 'right', distance: 6, formatter: () => '$' + price(tick).toFixed(2) } }
            ]
        };
    }
    // Fixed employee IDs survive branch collapse and expansion.
    const staff = [
        ['Mia', 'Director'], ['Leo', 'Engineering'], ['Ada', 'Design'],
        ['Ray', 'Web'], ['Eva', 'Server'], ['Sam', 'Brand'], ['Ivy', 'Product']
    ];
    const open = new Set([0, 1, 2]);
    function toggle(i) {
        if (open.has(i))
            open.delete(i);
        else
            open.add(i);
        void render();
    }
    const person = ({ name }, old) => {
        const i = staff.findIndex(pair => pair[0] === name);
        const card = old || el(i < 3 ? 'button' : 'div', 'lab-person');
        const info = el('span', '');
        info.append(el('strong', '', name), el('small', '', staff[i][1]));
        const avatar = el('b', '', name[0]);
        avatar.style.background = palette[i % 4];
        card.replaceChildren(avatar, info);
        if (i < 3) {
            card.setAttribute('aria-expanded', String(open.has(i)));
            card.append(el('i', '', open.has(i) ? '−' : '+'));
            card.onclick = () => toggle(i);
        }
        return card;
    };
    function orgOption() {
        const coords = [[50, 87], [25, 53], [75, 53], [12.5, 17], [37.5, 17], [62.5, 17], [87.5, 17]];
        const nodes = staff.map(([name], i) => ({ name, value: coords[i], id: name, i }))
            .filter(({ i }) => !i || (open.has(0) && (i < 3 || open.has(i < 5 ? 1 : 2))));
        const lines = nodes.slice(1).map(({ i, value: [x, y] }) => {
            const [px, py] = coords[Math.floor((i - 1) / 2)];
            const mid = (y + py) / 2;
            return { coords: [[px, py], [px, mid], [x, mid], [x, y]] };
        });
        byId('metric').textContent = 'Product team';
        summary.textContent = 'Visible members ' + nodes.length + ' / 7';
        return { ...plane(), series: [
                { id: 'links', type: 'lines', coordinateSystem: 'cartesian2d', polyline: true,
                    silent: true, data: lines, lineStyle: { width: 2, color: '#b2b9d6', opacity: 1 } },
                { ...anchors(), data: nodes, label: { ...label(person), position: 'inside', color: '#17213e',
                        formatter: ({ name }) => name + '\n' + staff.find(s => s[0] === name)[1] } }
            ] };
    }
    function plane() {
        const axis = { type: 'value', min: 0, max: 100, show: false };
        return { grid: { top: 0, bottom: 0, left: 0, right: 0, outerBoundsMode: 'none' },
            xAxis: { ...axis }, yAxis: { ...axis } };
    }
    function anchors() {
        return { id: 'labels', type: 'scatter', symbolSize: 1, z: 10, clip: false,
            itemStyle: { color: 'transparent', opacity: 1 }, emphasis: { disabled: true } };
    }
    const shapes = ['bar', 'pie', 'scatter'];
    const shares = [32, 26, 18, 24];
    const names = ['A', 'B', 'C', 'D'];
    let selected = 0;
    const badge = ({ dataIndex: i }, old) => {
        const node = old || el('button', 'lab-pill', names[i] + ' ' + shares[i] + '%');
        node.style.setProperty('--tone', palette[i]);
        node.setAttribute('aria-pressed', String(selected === i));
        node.onclick = () => { selected = i; void render(); };
        node.onkeydown = event => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')
                return;
            event.preventDefault();
            const direction = event.key === 'ArrowLeft' ? -1 : 1;
            shape = shapes[(shapes.indexOf(shape) + direction + shapes.length) % shapes.length];
            void render();
        };
        return node;
    };
    function morphOption() {
        const w = chart.getWidth(), h = chart.getHeight();
        const radius = Math.min(w, h) * .42;
        const xy = shares.map((v, i) => [12.5 + 25 * i, v * 2.5]);
        const points = [[16, 28], [39, 72], [62, 40], [84, 62]];
        const seriesData = shares.map((v, i) => ({
            id: names[i], name: names[i], itemStyle: { color: palette[i], opacity: 1 },
            value: shape === 'pie' ? v : shape === 'bar' ? xy[i] : points[i]
        }));
        byId('metric').textContent = 'Channel mix';
        summary.textContent = 'Selected ' + names[selected] + ' · ' + shares[selected] + '%';
        actions.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.id === shape)));
        const geometry = shape === 'pie' ? { radius: [radius * .44, radius], center: ['50%', '50%'],
            avoidLabelOverlap: false, labelLine: { show: false } }
            : shape === 'bar' ? { barWidth: Math.min(100, w * .15) }
                : { symbolSize: (_, p) => Math.min(w * .23, shares[p.dataIndex] * 3.9) };
        return { ...plane(), series: [
                { id: 'distribution', type: shape, universalTransition: true, data: seriesData, ...geometry,
                    label: { ...label(badge), position: shape === 'bar' ? 'top' : 'inside', color: '#17213e',
                        formatter: (p) => p.name + ' ' + shares[p.dataIndex] + '%' } }
            ] };
    }
    // Each season updates one bar series. ECharts owns the zoom window, filters and pointer.
    const seasons = ['Spring', 'Summer', 'Autumn', 'Winter'];
    const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0') + ':00');
    let season = 0;
    function seasonTitle(index) {
        season = index;
        byId('metric').textContent = 'Hourly rentals · ' + seasons[index];
    }
    chart.on('timelinechanged', event => {
        if (scene === 'components')
            seasonTitle(event.currentIndex);
    });
    chart.on('restore', () => { if (scene === 'components')
        seasonTitle(0); });
    function tagStyle(kind) {
        return {
            renderMode: 'html',
            htmlFormatter({ text }, previous) {
                const tag = previous || el('span', 'lab-tag lab-' + kind);
                tag.textContent = text;
                return tag;
            }
        };
    }
    function componentOption() {
        seasonTitle(0);
        summary.textContent = 'Bike sharing · Sample data';
        const demand = [20, 13, 8, 11, 18, 71, 208, 565, 815, 532, 304, 374,
            490, 392, 355, 409, 604, 893, 745, 503, 387, 276, 145, 58];
        return {
            timeline: {
                axisType: 'category', data: seasons, bottom: 11, height: 57, left: 38, right: 38,
                controlStyle: { show: false }, checkpointStyle: { color: palette[0], animation: !reduced.matches },
                label: { interval: 0, position: 'bottom', renderMode: 'html',
                    htmlFormatter({ text, dataIndex, currentIndex }, previous) {
                        const tag = previous || el('span', 'lab-tag lab-season');
                        tag.dataset.active = String(dataIndex === currentIndex);
                        tag.textContent = text;
                        return tag;
                    } }
            },
            visualMap: {
                type: 'piecewise', dimension: 1, orient: 'horizontal', left: 12, top: 14,
                itemGap: 10, itemWidth: 10, itemHeight: 10, itemSymbol: 'circle', textGap: 4,
                pieces: [
                    { lt: 300, label: '<300', color: '#929de5' },
                    { gte: 300, lt: 600, label: '300–599', color: palette[0] },
                    { gte: 600, label: '600+', color: palette[1] }
                ],
                outOfRange: { color: '#e6eaf3' }, textStyle: tagStyle('band')
            },
            toolbox: { top: 13, right: 22, itemSize: 18, textStyle: tagStyle('tool'),
                feature: { restore: { title: 'Reset' } } },
            grid: { left: 48, right: 28, top: 78, bottom: 180, outerBoundsMode: 'none' },
            xAxis: { type: 'category', data: hours, axisTick: { show: false },
                axisPointer: { show: true, type: 'shadow', snap: true,
                    label: { ...tagStyle('pointer'), show: true, margin: 28, padding: 0,
                        color: '#3730a3', backgroundColor: 'transparent' } } },
            yAxis: { type: 'value', min: 0, max: 1200, interval: 300,
                splitLine: { lineStyle: { color: '#e6eaf3', type: 'dashed' } } },
            dataZoom: { type: 'slider', xAxisIndex: 0, startValue: 5, endValue: 22, minValueSpan: 3,
                left: 66, right: 66, bottom: 99, height: 24, handleLabel: { show: true },
                textStyle: tagStyle('hour') },
            series: [{ id: 'rides', type: 'bar', barMaxWidth: 54, itemStyle: { borderRadius: [6, 6, 0, 0] } }],
            options: [1, 1.24, .89, .62].map(factor => ({
                series: [{ id: 'rides', type: 'bar', data: demand.map(v => Math.round(v * factor)) }]
            }))
        };
    }
    function schedule() {
        clearTimeout(timer);
        if (scene === 'market' && playing && !document.hidden) {
            timer = window.setTimeout(() => { tick++; void render(); }, 1250);
        }
    }
    function plainControls() {
        if (scene === 'edit') {
            quarters.forEach((name, i) => {
                const field = el('label', '', name);
                field.append(editor(i));
                fallback.append(field);
            });
        }
        else if (scene === 'org') {
            staff.slice(0, 3).forEach(([name], i) => {
                action(name, () => toggle(i), 'team-' + i, fallback);
            });
        }
        else if (scene === 'morph') {
            names.forEach((name, i) => {
                action(name, () => { selected = i; void render(); }, 'pick-' + name, fallback);
            });
        }
    }
    function syncFallback(live) {
        fallback.hidden = live || scene === 'market' || scene === 'components';
        if (fallback.hidden) {
            fallback.replaceChildren();
            return;
        }
        if (!fallback.childElementCount)
            plainControls();
        if (scene === 'edit') {
            fallback.querySelectorAll('input').forEach((node, i) => editor(i, node));
        }
        else if (scene === 'org') {
            fallback.querySelectorAll('button').forEach((node, i) => {
                node.hidden = i > 0 && !open.has(0);
                node.setAttribute('aria-expanded', String(open.has(i)));
                node.textContent = staff[i][0] + (open.has(i) ? ' −' : ' +');
            });
        }
        else {
            fallback.querySelectorAll('button').forEach((node, i) => node.setAttribute('aria-pressed', String(selected === i)));
        }
    }
    async function render(reset = false) {
        clearTimeout(timer);
        const job = ++revision;
        save.disabled = true;
        host.setAttribute('aria-busy', 'true');
        const next = scene === 'edit' ? editOption() : scene === 'market' ? marketOption()
            : scene === 'org' ? orgOption() : scene === 'components' ? componentOption() : morphOption();
        const duration = scene === 'market' ? 350 : scene === 'morph' ? 850 : 450;
        try {
            chart.setOption({ ...next, backgroundColor: '#fff', aria: { enabled: true,
                    label: { description: byId('headline').textContent + ' · ' + summary.textContent } },
                animation: !reduced.matches, animationDuration: 0,
                animationDurationUpdate: duration, animationEasingUpdate: 'cubicInOut'
            }, { notMerge: reset });
            while (job === revision && !chart.getZr().animation.isFinished()) {
                await new Promise(requestAnimationFrame);
            }
            if (job !== revision)
                return;
            const live = await ready();
            if (job !== revision)
                return;
            syncFallback(live);
            byId('status').textContent = live ? 'HTML-in-Canvas' : 'Plain text';
            save.disabled = false;
            schedule();
        }
        catch (error) {
            if (job === revision)
                byId('notice').textContent = String(error);
        }
        finally {
            if (job === revision)
                host.setAttribute('aria-busy', 'false');
        }
    }
    function switchScene() {
        const hash = location.hash.slice(1);
        scene = scenes.includes(hash) ? hash : 'edit';
        document.body.dataset.scene = scene;
        document.querySelectorAll('.lab-tabs a').forEach(a => {
            if (a.hash === '#' + scene)
                a.setAttribute('aria-current', 'page');
            else
                a.removeAttribute('aria-current');
        });
        actions.replaceChildren();
        fallback.replaceChildren();
        fallback.hidden = true;
        byId('notice').textContent = '';
        if (scene === 'edit') {
            heading('Editable bars', 'Edit a value above a bar. Press Enter to apply or Esc to undo.');
            action('Reset', () => { values.splice(0, 4, ...initial); void render(); }, 'reset');
        }
        else if (scene === 'market') {
            heading('Market replay', 'The latest 32 simulated quotes for a fictional stock. Pause to step through ticks.');
            action('Pause', () => {
                playing = !playing;
                byId('play').textContent = playing ? 'Pause' : 'Play';
                schedule();
            }, 'play');
            action('Next tick', () => { playing = false; tick++; void render(); }, 'step');
        }
        else if (scene === 'org') {
            heading('Org chart', 'Select a manager to expand or collapse their team. Try Tab and Enter.');
            action('Expand all', () => { open.add(0).add(1).add(2); void render(); }, 'expand');
            action('Collapse', () => { open.clear(); void render(); }, 'collapse');
        }
        else if (scene === 'components') {
            heading('Linked components', 'Change seasons, drag the slider or filter by color. Hover over a bar or the reset icon to see its label.');
            action('Next season', () => {
                chart.dispatchAction({ type: 'timelineChange', currentIndex: (season + 1) % seasons.length });
            }, 'next-season');
        }
        else {
            heading('Chart morph', 'Select a label and switch charts. With a label focused, try the left and right arrow keys.');
            shapes.forEach((kind, i) => {
                action(['Bar', 'Donut', 'Scatter'][i], () => {
                    if (shape !== kind) {
                        shape = kind;
                        void render();
                    }
                }, kind);
            });
        }
        chart.resize({ silent: true });
        void render(true);
    }
    save.onclick = () => {
        const a = el('a', '');
        a.href = chart.getDataURL({ type: 'png', backgroundColor: '#fff', pixelRatio: 2 });
        a.download = 'echarts-' + scene + '.png';
        a.click();
    };
    window.addEventListener('hashchange', switchScene);
    window.addEventListener('resize', () => {
        chart.resize({ silent: true });
        if (scene !== 'components')
            void render();
    });
    document.addEventListener('visibilitychange', schedule);
    window.addEventListener('pagehide', () => { clearTimeout(timer); revision++; });
    window.addEventListener('pageshow', event => { if (event.persisted && scene !== 'components')
        void render(); });
    switchScene();
})();
