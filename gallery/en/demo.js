"use strict";
// Native fork build, no runtime extension.
const charts = window.echarts;
const $ = (id) => document.getElementById(id);
const button = (id) => document.querySelector('#' + id);
const chart = charts.init($('chart'), null, { renderer: 'canvas', devicePixelRatio: 3 });
const supported = 'content' in HTMLCanvasElement.prototype &&
    typeof CanvasRenderingContext2D.prototype.drawElementImage === 'function';
const examples = {
    bar: ['Bar', 'New users by channel', 'Users', 'Hover over or click a bar to see label states. Editing the first item preserves the other four label nodes.'],
    pie: ['Donut', 'Acquisition channels', 'Share', 'Labels show each channel and its share of new users. ECharts positions the labels and leader lines.'],
    interactive: ['Interactive', 'Channel details', 'Visits × conversion rate', 'Select a point for details. Drag the slider to see the ticks and labels change.'],
    components: ['Combined', 'Progress by channel', 'Users', 'HTML renders the title, legend, x-axis labels and both annotations. Select the legend to toggle the line.'],
    scatter: ['Scatter', 'Channel performance', 'Visits × conversion rate', 'Larger bubbles represent more new users. Labels for larger audiences get priority. Overlapping labels try alternate positions around the bubble.']
};
const channels = ['Search', 'Feed', 'Referrals', 'Social', 'Direct'];
const colors = ['#5955ed', '#08a797', '#9360e8', '#ee9240', '#4286ec'];
const visits = [16500, 9500, 13000, 6000, 20000];
const batches = [
    [[834, 12], [658, -6], [920, 18], [474, 7], [552, -4]],
    [[654, -8], [844, 21], [777, -3], [592, 15], [935, 22]]
];
let batch = 0;
let changeFirst = false;
let html = supported;
let revision = 0;
let compact = chart.getWidth() < 720;
function tile(type, item) {
    const root = document.createElement('div');
    root.className = 'tile ' + type;
    root.style.setProperty('--color', item.color);
    function append(parent, tag, text) {
        const el = document.createElement(tag);
        el.textContent = String(text);
        parent.append(el);
        return el;
    }
    if (type === 'bar') {
        const row = append(root, 'div', '');
        row.className = 'row';
        append(row, 'b', item.users);
        const chip = append(row, 'em', item.change);
        if (item.down)
            chip.className = 'negative';
        append(root, 'i', '').style.setProperty('--progress', item.users / 10 + '%');
    }
    else {
        append(root, 'span', item.name);
        append(root, 'b', item.percent ?? '');
    }
    return root;
}
function nativeLabel(type, item, index) {
    const bar = type === 'bar';
    let position;
    if (type !== 'pie')
        position = bar && compact ? 'right' : 'top';
    // Stagger nearby bubbles on narrow charts.
    if (!(html && supported) && compact && type === 'scatter' && (index === 4 || index === (batch ? 3 : 1))) {
        position = 'bottom';
    }
    return {
        show: true, position,
        distance: 9, backgroundColor: '#f2f4fa', borderRadius: 7, padding: [5, 8],
        formatter: bar
            ? '{value|' + item.users + '}  {change|' + item.change + '}'
            : item.name + '\n{value|' + item.percent + '}',
        color: '#42506c', lineHeight: 18,
        rich: {
            value: { fontSize: bar ? 17 : 14, color: bar ? '#17213e' : item.color, fontWeight: 700 },
            change: { fontSize: 12, color: item.down ? '#be4050' : '#007858' }
        }
    };
}
function makeChannels(type) {
    const rows = batches[batch].slice();
    if (type === 'bar' && changeFirst)
        rows[0] = [712, 6];
    const total = rows.reduce((sum, [users]) => sum + users, 0);
    return rows.map(([users, delta], i) => {
        const color = colors[i];
        const rate = 100 * users / visits[i];
        return {
            name: channels[i], color, users, down: delta < 0,
            change: (delta > 0 ? '+' : '') + delta + '%',
            visits: visits[i], rate,
            percent: (type === 'pie' ? 100 * users / total : rate).toFixed(1) + '%',
        };
    });
}
function row(item) {
    return [item.name, item.users, item.change, item.color];
}
// Keep each state's factory stable across setOption calls. The dataset row
// contains all four inputs used by tile, including the color and direction.
function barState(state) {
    const htmlFormatter = ({ data }) => {
        const [name, users, change, color] = data;
        const el = tile('bar', { name, users, change, color, down: change.startsWith('-') });
        el.classList.add(state);
        return el;
    };
    return {
        show: true, renderMode: 'html', htmlFormatter,
        htmlKey: (p) => p.name,
        htmlVersion: (p) => JSON.stringify(p.data)
    };
}
const barLabels = {
    normal: barState('normal'), emphasis: barState('emphasis'),
    select: barState('select'), blur: barState('blur')
};
// Interactive options
function interactiveOption(items) {
    return {
        backgroundColor: '#fff',
        grid: { top: 64, bottom: 80, left: compact ? 42 : 72, right: compact ? 28 : 62, outerBoundsMode: 'none' },
        xAxis: {
            type: 'value', min: 3000, max: 24000, splitNumber: compact ? 4 : 7,
            axisLabel: { formatter: (n) => n / 1000 + 'k', margin: 12, hideOverlap: true },
            splitLine: { lineStyle: { color: '#edf0f7' } }
        },
        yAxis: {
            type: 'value', min: 0, max: 10, interval: 2,
            axisLabel: { formatter: '{value}%', color: '#66748d' },
            splitLine: { lineStyle: { type: 'dashed', color: '#e2e7f3' } }
        },
        dataZoom: [{
                type: 'slider', xAxisIndex: 0, filterMode: 'filter', bottom: 8, height: 20,
                brushSelect: false, showDetail: false, minValueSpan: 3000, fillerColor: '#5955ed1c'
            }],
        series: [{
                type: 'scatter', symbolSize: compact ? 12 : 18,
                labelLayout: { hideOverlap: true },
                label: { show: true, position: 'top', distance: 7, formatter: '{b}', color: '#394967' },
                data: items.map(item => ({
                    name: item.name, value: [item.visits, item.rate, item.users],
                    itemStyle: { color: item.color, opacity: 1, borderColor: '#fff', borderWidth: 2 }
                }))
            }]
    };
}
const channelTile = ({ name, dataIndex }) => {
    const card = document.createElement('span');
    card.className = 'channel-tile';
    card.style.setProperty('--channel', colors[dataIndex]);
    card.textContent = name;
    return card;
};
chart.on('click', 'series.scatter', params => {
    if (currentChart() !== 'interactive')
        return;
    const [visits, rate, users] = params.value;
    $('detail').textContent = params.name + ' · Visits ' + visits.toLocaleString('en-US') + ', new users '
        + users + ', conversion ' + rate.toFixed(2) + '%';
});
// Combined options
function componentOption(items) {
    const peak = items.reduce((a, b) => a.users > b.users ? a : b);
    const total = items.reduce((n, item) => n + item.users, 0);
    return {
        backgroundColor: '#fff',
        title: {
            text: total.toLocaleString('en-US') + ' users', subtext: 'All channels',
            left: compact ? 10 : 26, top: 2, itemGap: 3,
            textStyle: { color: '#242b4b', fontSize: 22 }
        },
        legend: { data: ['New users'], top: 14, right: compact ? 8 : 26, icon: 'circle', itemWidth: 10 },
        grid: { left: compact ? 46 : 64, right: compact ? 15 : 44, top: 94, bottom: 60, outerBoundsMode: 'none' },
        xAxis: {
            type: 'category', data: channels, axisTick: { show: false },
            axisLabel: { interval: 0, margin: 12, fontSize: compact ? 10 : 13 },
            axisLine: { lineStyle: { color: '#8189a0' } }
        },
        yAxis: {
            type: 'value', min: 0, max: 1200, interval: 300, axisLabel: { color: '#69738d' },
            splitLine: { lineStyle: { color: '#e4e8f2', type: 'dashed' } }
        },
        tooltip: { trigger: 'axis' },
        series: [{
                type: 'line', name: 'New users', data: items.map(item => item.users),
                symbol: 'circle', symbolSize: 9, smooth: .24, lineStyle: { width: 3 },
                itemStyle: { color: '#5955ed' },
                areaStyle: { color: new charts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: '#5955ed44' }, { offset: 1, color: '#5955ed04' }
                    ]) },
                markPoint: {
                    symbol: 'circle', symbolSize: 14, itemStyle: { color: '#5955ed' },
                    label: { position: 'top', distance: 7, formatter: 'Peak {c}' },
                    data: [{ name: 'Peak', coord: [peak.name, peak.users], value: peak.users }]
                },
                markLine: {
                    symbol: 'none', lineStyle: { color: '#049477', type: 'dashed', width: 1.5 },
                    label: { position: 'insideStartBottom', formatter: 'Target 700', color: '#00775d' },
                    data: [{ name: 'Target', yAxis: 700 }]
                }
            }]
    };
}
const componentRenderer = ({ target, name, value, dataIndex }) => {
    const el = document.createElement('div');
    el.className = 'component-label ' + target;
    el.textContent = target === 'markPoint' || target === 'markLine' ? name + ' ' + value : name;
    if (target === 'xAxis')
        el.style.setProperty('--color', colors[dataIndex]);
    return el;
};
function makeOption(type, items) {
    if (type === 'interactive')
        return interactiveOption(items);
    if (type === 'components')
        return componentOption(items);
    const data = items.map((item, index) => ({
        name: item.name,
        value: item.users,
        label: nativeLabel(type, item, index),
        itemStyle: { color: item.color }
    }));
    const option = { backgroundColor: '#fff' };
    const valueAxis = {
        type: 'value', axisLabel: { color: '#6c7690', margin: 12 },
        splitLine: { lineStyle: { color: '#e4e8f2', type: 'dashed' } }
    };
    if (type === 'bar') {
        // Bar options
        const categories = {
            type: 'category', data: channels, inverse: compact,
            axisTick: { show: false }, axisLine: { show: false },
            axisLabel: { margin: 12, color: '#45516b', fontSize: 13 }
        };
        const amounts = { ...valueAxis, max: 1000, interval: compact ? 500 : 250 };
        option.grid = {
            outerBoundsMode: 'none', left: compact ? 82 : 76, right: compact ? 130 : 22,
            top: compact ? 12 : 64, bottom: 46
        };
        option.xAxis = compact ? amounts : categories;
        option.yAxis = compact ? categories : amounts;
        option.dataset = {
            dimensions: ['channel', 'users', 'change', 'color'], sourceHeader: false, source: items.map(row)
        };
        option.series = [{
                type: 'bar', barWidth: '42%', barMaxWidth: compact ? 26 : 76,
                encode: { itemName: 'channel', x: compact ? 'users' : 'channel', y: compact ? 'channel' : 'users' },
                selectedMode: 'single', emphasis: { focus: 'self' },
                label: {
                    ...nativeLabel(type, items[0], 0),
                    formatter: params => {
                        const [, users, change] = params.value;
                        return '{value|' + users + '}  {' + (change.startsWith('-') ? 'down' : 'up') + '|' + change + '}';
                    },
                    rich: {
                        value: { fontSize: 17, color: '#17213e', fontWeight: 700 },
                        up: { fontSize: 12, color: '#007858' }, down: { fontSize: 12, color: '#be4050' }
                    }
                },
                itemStyle: {
                    borderRadius: compact ? [0, 7, 7, 0] : [9, 9, 0, 0],
                    color: params => {
                        const color = colors[params.dataIndex];
                        return new charts.graphic.LinearGradient(0, 0, compact ? 1 : 0, compact ? 0 : 1, [
                            { offset: 0, color: compact ? color + '99' : color },
                            { offset: 1, color: compact ? color : color + '99' }
                        ]);
                    }
                }
            }];
    }
    else if (type === 'pie') {
        // Donut options
        const radius = Math.max(42, Math.min(chart.getHeight() * .39, chart.getWidth() / 2 - 100));
        const total = items.reduce((sum, item) => sum + item.users, 0);
        option.series = [{
                type: 'pie', animationTypeUpdate: 'transition', animationDurationUpdate: 620, data, radius: [radius * .66, radius],
                label: { position: 'outside' },
                itemStyle: { borderWidth: 3, borderColor: '#fff', borderRadius: 6 },
                labelLine: { length: compact ? 9 : 22, length2: compact ? 6 : 24 }
            }];
        option.title = {
            left: 'center', top: 'middle', text: total.toLocaleString('en-US'),
            textStyle: { fontSize: radius < 92 ? 16 : 28, color: '#181f39' }
        };
    }
    else {
        // Scatter options
        option.grid = { outerBoundsMode: 'none', left: 48, right: 32, top: compact ? 68 : 88, bottom: 46 };
        option.xAxis = { ...valueAxis, min: 5000, max: 21000, interval: compact ? 4000 : 2000,
            axisLabel: { ...valueAxis.axisLabel, formatter: (v) => v / 1000 + 'k' } };
        option.yAxis = { ...valueAxis, max: 10, interval: 2,
            axisLabel: { ...valueAxis.axisLabel, formatter: '{value}%' } };
        option.series = [{
                type: 'scatter',
                data: data.map((point, i) => ({ ...point, value: [items[i].visits, items[i].rate] })),
                symbolSize: (_, { dataIndex }) => Math.sqrt(items[dataIndex].users) * (compact ? .95 : 1.65),
                itemStyle: { opacity: .87 }
            }];
    }
    return option;
}
// Declarative series labels
const seriesExamples = (() => {
    const colors = ['#6255d9', '#0da388', '#e88243', '#3287d5', '#ba68b0', '#537393'];
    function node(tag, text = '', cls = '') {
        const e = document.createElement(tag);
        e.className = cls;
        e.textContent = text;
        return e;
    }
    function tag(name, value = '', cls = '') {
        const card = node('div', name, 'ehl-tag ' + cls);
        if (value !== '')
            card.append(node('strong', String(value)));
        return card;
    }
    function person(p) {
        const card = node('div', '', 'ehl-person');
        const initial = node('i', p.name[0]);
        initial.style.background = colors[p.dataIndex % colors.length];
        const name = node('span', p.name);
        name.append(node('em', ['Product', 'Design', 'Client', 'Server', 'Data', 'QA'][p.dataIndex]));
        card.append(initial, name);
        return card;
    }
    function day(p) {
        const [date, km] = p.value;
        const card = node('div', '', 'ehl-day');
        const ring = node('i');
        ring.style.background = 'conic-gradient(#098b76 ' + Math.min(km * 10, 100) + '%, #d6e5e5 0)';
        ring.append(node('b', date.slice(-2)));
        card.append(ring, km ? km + ' km' : 'Rest');
        return card;
    }
    function render(p) {
        const v = p.value;
        switch (p.seriesType) {
            case 'radar': return tag(p.indicatorName ?? '', p.dimensionValue);
            case 'gauge': return p.labelRole === 'title' ? tag(p.name) : tag('', v + '%', 'reading');
            case 'treemap':
                if ((p.availableWidth ?? 0) < 55 || (p.availableHeight ?? 0) < 22)
                    return null;
                return tag(p.name, (p.availableWidth ?? 0) > 105 ? v : '', 'compact');
            case 'heatmap': return tag('', v[2], 'compact');
            case 'effectScatter': return tag(p.name, v[1] + '%');
            case 'chord': return tag(p.name);
            case 'lines': return tag(p.name, v + ' min');
            case 'sankey': return tag(p.name, Number(v).toLocaleString('en-US'));
            default: return tag(p.name, v);
        }
    }
    function flowLabel(p) {
        const share = Number(p.value) / 20000 * 100;
        return node('div', share.toLocaleString('en-US') + '%', 'flow-badge');
    }
    const defaults = { show: true, htmlFormatter: render };
    const group = (name, children) => ({
        name, value: children.reduce((sum, [, v]) => sum + v, 0),
        children: children.map(([name, value]) => ({ name, value }))
    });
    const districts = ['Lake', 'Tech', 'Arts', 'Market'];
    charts.registerMap('campus', { type: 'FeatureCollection', features: districts.map((name, i) => {
            const x = i % 2, y = Math.floor(i / 2);
            return { type: 'Feature', properties: { name }, geometry: { type: 'Polygon',
                    coordinates: [[[x, y], [x, y + 1], [x + 1, y + 1], [x + 1, y], [x, y]]] } };
        }) });
    function option(id) {
        const label = html && supported ? { ...defaults, renderMode: 'html' } : { show: true, renderMode: 'richText' };
        const narrow = chart.getWidth() < 620;
        const space = { left: 65, right: 65, top: 48, bottom: 48 };
        switch (id) {
            // Graph options
            case 'graph': return { series: [{
                        type: 'graph', layout: 'none', ...space, roam: true, symbolSize: 10,
                        data: ['Lan', 'Xia', 'Yang', 'Xu', 'Yan', 'Hui'].map((name, i) => {
                            const [x, y] = [[1, 0], [0, 1], [2, 1], [1, 2], [0, 3], [2, 3]][i];
                            return { name, x, y };
                        }),
                        links: [[0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 4], [3, 5], [1, 4], [2, 5]]
                            .map(([source, target]) => ({ source, target })),
                        lineStyle: { color: '#afbad9', width: 2, opacity: 0.85 },
                        emphasis: { focus: 'adjacency' },
                        label: { ...label, position: html && supported ? 'inside' : 'bottom', color: '#202444', htmlFormatter: person }
                    }] };
            // Calendar options
            case 'calendar': return {
                calendar: { left: 14, right: 14, top: 44, bottom: 20, orient: 'vertical',
                    range: ['2026-06-01', '2026-06-28'], cellSize: ['auto', 'auto'],
                    monthLabel: { show: false }, yearLabel: { show: false }, splitLine: { show: false },
                    itemStyle: { borderWidth: 2, borderColor: '#fff' },
                    dayLabel: { firstDay: 1, nameMap: 'en', margin: 16 } },
                visualMap: { show: false, min: 0, max: 12, inRange: { color: ['#f4f6fa', '#bfeede'] } },
                series: [{ type: 'heatmap', coordinateSystem: 'calendar',
                        data: [6, 8, 0, 4, 7, 0, 12, 3, 5, 0, 9, 4, 6, 10, 0, 6, 3, 7, 0, 8, 11, 5, 4, 0, 6, 3, 8, 10]
                            .map((km, i) => ['2026-06-' + String(i + 1).padStart(2, '0'), km]),
                        label: { ...label, formatter: '{@[1]}', htmlFormatter: day } }]
            };
            // Sankey options
            case 'sankey': return { series: [{ type: 'sankey', left: 14, right: 14, top: 35, bottom: 35,
                        nodeWidth: 12, nodeGap: 28, layoutIterations: 0,
                        data: ['Pay', 'Other', 'Income', 'Rent', 'Spending', 'Savings'].map((name, i) => ({ name,
                            value: [18000, 2000, 20000, 6500, 5500, 8000][i], label: { position: i > 2 ? 'left' : 'right' } })),
                        links: [{ source: 'Pay', target: 'Income', value: 18000 }, { source: 'Other', target: 'Income', value: 2000 },
                            { source: 'Income', target: 'Rent', value: 6500 }, { source: 'Income', target: 'Spending', value: 5500 },
                            { source: 'Income', target: 'Savings', value: 8000 }],
                        edgeLabel: { ...label, htmlFormatter: flowLabel, formatter: '{c}',
                            htmlLayout: { avoidOverlap: true, gap: 4, maxShift: 26, priority: (p) => Number(p.value) } },
                        lineStyle: { color: 'gradient', opacity: 0.28 }, label, emphasis: { focus: 'adjacency' } }] };
            // Tree options
            case 'tree': return { series: [{ type: 'tree', ...space, orient: 'TB', symbolSize: 10,
                        data: [{ name: 'R&D', value: 24, children: [group('Apps', [['Mobile', 6], ['Web', 4]]),
                                    group('Platform', [['Server', 9], ['QA', 5]])] }], label: { ...label, position: 'top' } }] };
            // Treemap options
            case 'treemap': return { series: [{ type: 'treemap', top: 12, left: 14, right: 14, bottom: 40,
                        data: [group('Software', [['Plans', 72], ['Licenses', 40]]), group('Services', [['Setup', 34], ['Support', 24]])],
                        levels: [{ upperLabel: { show: false } }, { itemStyle: { borderWidth: 4, gapWidth: 4 } }],
                        upperLabel: { ...label, height: 32 }, label: { ...label, position: 'inside' } }] };
            // Map options
            case 'map': return { series: [{ type: 'map', map: 'campus', roam: true,
                        data: districts.map((name, i) => ({ name, value: [1320, 862, 905, 1105][i],
                            itemStyle: { areaColor: ['#ccdfff', '#dcd5ff', '#b0e6de', '#faddac'][i] } })),
                        label, itemStyle: { borderColor: 'white', borderWidth: 3 } }] };
            // Heatmap options
            case 'heatmap': return { grid: { left: 52, right: 18, top: 30, bottom: 36 },
                xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
                yAxis: { type: 'category', data: ['AM', 'PM', 'Evening', 'Night'] },
                visualMap: { show: false, min: 1, max: 20, inRange: { color: ['#edf2ff', '#4b51b8'] } },
                series: [{ type: 'heatmap', data: Array.from({ length: 28 }, (_, i) => [i % 7, Math.floor(i / 7), 1 + (i * 7 % 20)]),
                        itemStyle: { borderColor: '#fff', borderWidth: 3 }, label }] };
            // Radar options
            case 'radar': return { radar: { radius: narrow ? '50%' : '67%', axisName: { show: !html || !supported },
                    indicator: ['Speed', 'Uptime', 'UX', 'Safety', 'Features', 'Design'].map(name => ({ name, max: 100 })) },
                series: [{ type: 'radar', areaStyle: { opacity: 0.18 }, symbolSize: 7,
                        data: [{ name: 'Product rating', value: [96, 84, 82, 92, 76, 89] }], label: { ...label, position: 'top' } }] };
            // Gauge options
            case 'gauge': return { series: [{ type: 'gauge', radius: '79%', progress: { show: true, width: 14 },
                        axisLine: { lineStyle: { width: 14 } }, pointer: { show: false }, data: [{ name: 'Progress', value: 76 }],
                        title: { ...label, offsetCenter: [0, '-16%'] }, detail: { ...label, formatter: '{value}%', offsetCenter: [0, '18%'] } }] };
            // Funnel options
            case 'funnel': return { series: [{ type: 'funnel', max: 4000, minSize: '25%', gap: 5,
                        data: ['Visits', 'Views', 'Cart', 'Checkout', 'Paid'].map((name, i) => ({ name, value: [4000, 3100, 1800, 1200, 950][i] })),
                        label: { ...label, position: 'inside' } }] };
            // Sunburst options
            case 'sunburst': return { series: [{ type: 'sunburst', radius: ['14%', '90%'],
                        data: [group('Living', [['Food', 600], ['Travel', 400]]), group('Leisure', [['Sports', 500], ['Trips', 500]])],
                        label: { ...label, rotate: 0 } }] };
            // Chord options
            case 'chord': return { series: [{ type: 'chord', radius: ['48%', '58%'],
                        data: ['Design', 'Dev', 'QA', 'Ops'].map(name => ({ name })),
                        links: [{ source: 'Design', target: 'Dev', value: 14 }, { source: 'Dev', target: 'QA', value: 11 },
                            { source: 'QA', target: 'Ops', value: 8 }, { source: 'Ops', target: 'Design', value: 12 }],
                        label: { ...label, rotate: 0 } }] };
            // Lines options
            case 'lines': return { grid: space, xAxis: { min: 0, max: 10, show: false }, yAxis: { min: 0, max: 10, show: false },
                series: [{ type: 'lines', coordinateSystem: 'cartesian2d', symbol: ['circle', 'arrow'], symbolSize: 12,
                        lineStyle: { width: 3, opacity: 1 }, data: [
                            { name: 'North', coords: [[0, 5], [9, 9]], value: 28 }, { name: 'Central', coords: [[0, 5], [10, 5]], value: 19 },
                            { name: 'South', coords: [[0, 5], [8, 1]], value: 23 }
                        ], label: { ...label, position: 'middle' } }] };
            // Ripple options
            case 'effectScatter': return { grid: space, xAxis: { min: 0, max: 10 }, yAxis: { min: 0, max: 100 },
                series: [{ type: 'effectScatter', symbolSize: 16, data: [{ name: 'East', value: [2, 60] },
                            { name: 'North', value: [5, 29] }, { name: 'West', value: [8, 77] }], label: { ...label, position: 'top' } }] };
            // Pictorial options
            case 'pictorialBar': return { grid: { ...space, right: 100 }, xAxis: { max: 100 }, yAxis: { type: 'category', data: ['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'] },
                series: [{ type: 'pictorialBar', symbol: 'roundRect', symbolSize: [12, 26], symbolRepeat: true,
                        data: [48, 80, 57, 72], label: { ...label, position: 'right' } }] };
        }
    }
    return { option, colors };
})();
const seriesInfo = {
    graph: ['Graph', 'Product team network', 'People and roles'],
    calendar: ['Calendar', 'Four weeks of running', 'Daily distance · 10 km goal'],
    sankey: ['Sankey', 'Monthly household budget', 'CNY'],
    tree: ['Tree', 'Engineering teams', 'Headcount'],
    treemap: ['Treemap', 'Revenue breakdown', 'CNY × 10,000'],
    map: ['Map', 'Campus foot traffic', 'Illustrative zones · Visits'],
    heatmap: ['Heatmap', 'Weekly traffic', 'Daily visits · Thousands'],
    radar: ['Radar', 'Product experience', 'Scores out of 100'],
    gauge: ['Gauge', 'Monthly goal', 'Progress'],
    funnel: ['Funnel', 'Purchase funnel', 'Unique visitors'],
    sunburst: ['Sunburst', 'Household spending', 'CNY'],
    chord: ['Chord', 'Cross-team requests', 'Request flows'],
    lines: ['Lines', 'Delivery routes', 'Travel time · Minutes'],
    effectScatter: ['Ripple', 'Live monitoring', 'Station load'],
    pictorialBar: ['Pictorial', 'Desk occupancy', 'Occupied desks'],
};
function isScene(id) {
    return Object.prototype.hasOwnProperty.call(scenes.info, id);
}
const catalog = { ...examples, ...seriesInfo, ...scenes.info };
const groups = [
    ['Featured', ['people', 'stocks', 'kpi', 'avoidance']],
    ['Popular', ['bar', 'pie', 'scatter', 'funnel', 'radar', 'gauge']],
    ['Networks & hierarchies', ['graph', 'tree', 'sankey', 'treemap', 'chord', 'sunburst']],
    ['Spatial & distribution', ['map', 'lines', 'heatmap', 'calendar']],
    ['More examples', ['effectScatter', 'components', 'interactive', 'pictorialBar']]
];
function isSeries(id) {
    return Object.prototype.hasOwnProperty.call(seriesInfo, id);
}
for (const [name, ids] of groups) {
    const heading = document.createElement('span');
    heading.textContent = name;
    $('examples').append(heading);
    for (const id of ids) {
        const link = document.createElement('a');
        link.href = '#' + id;
        link.textContent = catalog[id][0];
        if (isScene(id))
            link.dataset.scene = 'true';
        if (isSeries(id))
            link.dataset.series = 'true';
        $('examples').append(link);
    }
}
function currentChart() {
    const id = location.hash.slice(1);
    return Object.prototype.hasOwnProperty.call(catalog, id) ? id : 'bar';
}
let focusedPerson = -1;
const sceneBatch = { people: 0, stocks: 0, kpi: 0, avoidance: 0 };
chart.on('click', 'series.graph', p => {
    if (currentChart() === 'people' && p.dataType === 'node') {
        focusedPerson = focusedPerson === p.dataIndex ? -1 : p.dataIndex;
        void update();
    }
});
// Native series formatters retain ordinary formatter text for fallback.
function nativeOption(type, items) {
    const option = makeOption(type, items);
    if (!html || !supported)
        return option;
    const series = option.series[0];
    const mode = { renderMode: 'html' };
    if (type === 'components') {
        for (const target of ['title', 'subtext']) {
            const style = target === 'title' ? 'textStyle' : 'subtextStyle';
            option.title[style] = { ...option.title[style], ...mode,
                htmlFormatter: ({ text }) => componentRenderer({ target, name: text, dataIndex: 0 }) };
        }
        for (const target of ['markPoint', 'markLine']) {
            Object.assign(series[target].label, mode, {
                htmlFormatter: (p) => componentRenderer({ ...p, target })
            });
        }
        option.tooltip = { ...option.tooltip, renderMode: 'htmlCanvas', confine: true,
            htmlFormatter: (params, previous) => {
                const node = previous ?? document.createElement('strong');
                node.className = 'component-label';
                node.textContent = params.map(p => p.name + ' · ' + p.value).join(' / ');
                return node;
            } };
        option.legend = { ...option.legend, ...mode, htmlFormatter: (p) => componentRenderer({ ...p, target: 'legend' }) };
        option.xAxis.axisLabel = { ...option.xAxis.axisLabel, ...mode,
            htmlFormatter: (p) => componentRenderer({ target: 'xAxis', name: p.text, dataIndex: p.index }) };
        return option;
    }
    if (type === 'interactive') {
        Object.assign(option.xAxis.axisLabel, mode, { htmlFormatter: (p) => {
                const badge = document.createElement('span');
                badge.className = 'tick-badge';
                badge.textContent = p.text;
                return badge;
            } });
    }
    if (type === 'bar') {
        series.label = { ...series.label, ...barLabels.normal };
        for (const state of ['emphasis', 'select', 'blur']) {
            series[state] = { ...series[state], label: barLabels[state] };
        }
        return option;
    }
    series.label = { ...series.label, ...mode, show: true, htmlFormatter: (p) => type === 'interactive' ? channelTile(p) : tile(type, items[p.dataIndex]) };
    if (type === 'scatter') {
        series.label.htmlLayout = { avoidOverlap: true, gap: 7, maxShift: 18, priority: (p) => items[p.dataIndex].users };
    }
    return option;
}
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function transitions(type) {
    return {
        animation: !reducedMotion.matches && !isSeries(type) && type !== 'people' && type !== 'avoidance',
        animationDuration: 0,
        animationDurationUpdate: 620,
        animationEasingUpdate: 'cubicInOut'
    };
}
async function renderExample(type, kind) {
    const option = isScene(type) ? scenes.option(type, chart, html && supported, sceneBatch[type], focusedPerson)
        : isSeries(type) ? { ...seriesExamples.option(type), color: seriesExamples.colors }
            : nativeOption(type, makeChannels(type));
    chart.setOption({ ...option, ...transitions(type) }, { notMerge: kind === 'reset' });
    return settleNative(chart, revision, kind === 'data' || kind === 'patch');
}
avoidance.bind(chart, zoom => void update(zoom ? 'zoom' : 'reset'));
async function update(kind = 'reset') {
    const job = ++revision;
    const type = currentChart();
    const [, title, unit] = catalog[type];
    const series = isSeries(type);
    $('title').textContent = title;
    $('unit').textContent = unit + (type === 'people' ? '' : ' · Sample data');
    $('note').textContent = type === 'sankey' ? 'Link labels show each flow as a share of total income. Larger amounts get priority when space is tight.'
        : isScene(type) ? scenes.info[type][3] : series
            ? 'Labels come from the series options. Render again to check node reuse.'
            : examples[type][3];
    for (const link of $('examples').querySelectorAll('a')) {
        if (link.hash === '#' + type)
            link.setAttribute('aria-current', 'page');
        else
            link.removeAttribute('aria-current');
    }
    $('detail').hidden = type !== 'interactive';
    $('detail').textContent = 'Select a point to inspect the channel';
    $('chart').setAttribute('role', 'img');
    $('chart').setAttribute('aria-label', title);
    button('change').hidden = series || type === 'people' || type === 'avoidance';
    avoidance.clear(chart);
    avoidance.sync(type === 'avoidance', html && supported);
    const container = $('chart');
    if (isScene(type))
        container.dataset.scene = type;
    else
        delete container.dataset.scene;
    container.toggleAttribute('data-narrow', scenes.narrow(container.clientWidth));
    if (chart.getHeight() !== container.clientHeight || chart.getWidth() !== container.clientWidth) {
        chart.resize({ silent: true });
        compact = container.clientWidth < 720;
    }
    button('patch').hidden = type !== 'bar';
    button('patch').disabled = true;
    button('save').disabled = true;
    $('status').dataset.mode = 'pending';
    $('status').textContent = 'Rendering…';
    $('stats').textContent = '';
    try {
        const result = kind === 'zoom' && type === 'avoidance' ? await settleNative(chart, job) : await renderExample(type, kind);
        if (job !== revision || result.mode === 'cancelled')
            return;
        const empty = type === 'avoidance' && html && supported && result.reason === 'empty';
        const active = result.mode === 'html' || empty;
        if (type === 'avoidance') {
            avoidance.sync(true, active);
            avoidance.display(chart, result);
        }
        button('cssMode').setAttribute('aria-pressed', String(active));
        button('richMode').setAttribute('aria-pressed', String(!active));
        $('status').dataset.mode = active ? 'html' : result.mode;
        $('status').textContent = active ? 'HTML-in-Canvas' : 'Native labels';
        if (active && result.layout && type !== 'avoidance') {
            $('note').textContent += ' Moved ' + result.layout.moved + ', hidden ' + result.layout.hidden + '.';
        }
        $('stats').textContent = active
            ? 'Drawn ' + result.rendered + ' · Reused ' + result.reused
            : '';
        $('notice').textContent = !supported
            ? 'This browser does not support HTML-in-Canvas. Native ECharts labels are shown.'
            : html && !active ? 'HTML rendering failed (' + result.reason + '). Using native labels.'
                : '';
        button('patch').disabled = type !== 'bar';
        button('save').disabled = false;
    }
    catch (error) {
        if (job !== revision)
            return;
        $('status').textContent = 'Render failed';
        $('notice').textContent = error instanceof Error ? error.message : String(error);
        console.error(error);
    }
}
button('cssMode').disabled = !supported;
button('cssMode').onclick = () => { html = true; update(); };
button('richMode').onclick = () => {
    html = false;
    update();
};
button('again').onclick = () => update(currentChart() === 'bar' ? 'repeat' : 'reset');
button('patch').onclick = () => { changeFirst = !changeFirst; update('patch'); };
button('change').onclick = () => {
    const type = currentChart();
    if (isScene(type))
        sceneBatch[type] = 1 - sceneBatch[type];
    else {
        batch = 1 - batch;
        changeFirst = false;
    }
    update('data');
};
button('save').onclick = async () => {
    const job = revision;
    if (!await chart.whenHTMLTextReady(10000))
        return;
    if (job !== revision)
        return;
    const link = document.createElement('a');
    link.download = 'echarts-' + currentChart() + '-' + (html ? 'html' : 'rich') + '-3x.png';
    const id = currentChart();
    const backgroundColor = isScene(id) ? scenes.backgrounds[id] : '#fff';
    link.href = chart.getDataURL({ type: 'png', pixelRatio: 3, backgroundColor });
    link.click();
};
window.addEventListener('hashchange', () => update());
new ResizeObserver(() => {
    const width = $('chart').clientWidth;
    if (width === chart.getWidth() && $('chart').clientHeight === chart.getHeight())
        return;
    update();
}).observe($('chart'));
Object.assign(window, { initialRender: update() });
