"use strict";
// 三个示例共用 HTML-in-Canvas，所有卡片都进入图表画布。
const scenes = (() => {
    const info = {
        avoidance: ['自动避让', '站点客流与标签避让', '每小时客流量', '滚轮缩放、拖动平移。关闭避让可对比原始位置，开启轨迹可查看移动方向。耗时仅统计布局计算。'],
        people: ['人物关系网络', '三国人物关系网络', '魏、蜀、吴 · 9 位人物', '连线徽章自动避让人物名片。点击人物高亮直接关系，再点一次还原。人物关系取自三国故事，按不同历史时期的联系简化展示。'],
        stocks: ['股票行情 Treemap', '美股板块行情', '面积代表市值 · 红涨绿跌', '区块按模拟市值分配面积，板块涨跌幅按市值加权。悬停或轻触个股查看报价，更新数据可切换行情。'],
        kpi: ['综合 KPI 看板', '综合 KPI 数据看板', '电商经营 · 近 7 天', '四项指标与上一周比较。移动到趋势线上查看逐日销售额，更新数据可切换至相邻一周。']
    };
    const backgrounds = { avoidance: '#f7f9fe', people: '#faf8f1', stocks: '#101b2b', kpi: '#f3f6fc' };
    const font = 'system-ui, "PingFang SC", sans-serif';
    function el(tag, content = '', cls = '') {
        const element = document.createElement(tag);
        element.className = cls;
        element.textContent = content;
        return element;
    }
    function svgNode(tag, attrs) {
        const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
        for (const [k, v] of Object.entries(attrs))
            node.setAttribute(k, String(v));
        if (tag === 'svg') {
            node.style.width = attrs.width + 'px';
            node.style.height = attrs.height + 'px';
            node.setAttribute('fill', 'none');
        }
        return node;
    }
    function text(x, y, content, size, fill, weight = 500, align = 'left') {
        return { type: 'text', silent: true, x, y, style: { text: content, fill, font: weight + ' ' + size + 'px ' + font,
                align, verticalAlign: 'middle' } };
    }
    function signed(n) { return (n > 0 ? '+' : '') + n.toFixed(2) + '%'; }
    function sparkline(values, color, width, height) {
        const low = Math.min(...values), range = Math.max(...values) - low || 1;
        const path = values.map((v, i) => (i ? 'L' : 'M') + (2 + i * (width - 5) / (values.length - 1)).toFixed(1) + ' '
            + (height - 3 - (v - low) / range * (height - 6)).toFixed(1)).join(' ');
        const svg = svgNode('svg', { width, height, viewBox: '0 0 ' + width + ' ' + height });
        svg.append(svgNode('path', { d: path + ' L' + (width - 3) + ' ' + height + ' H2Z', fill: color, opacity: .14 }), svgNode('path', { d: path, fill: 'none', stroke: color, 'stroke-width': 1.8, 'stroke-linejoin': 'round' }), svgNode('circle', { cx: width - 3, cy: height - 3 - (values[values.length - 1] - low) / range * (height - 6), r: 2.5, fill: color }));
        return svg;
    }
    // 原生接入
    function nativeCard(frame, render) {
        return { show: true, htmlFormatter: render,
            renderMode: frame.html ? 'html' : 'richText' };
    }
    const kingdoms = [
        { name: '魏', ink: '#315b9f', paper: '#e0ebfe' },
        { name: '蜀', ink: '#ad4131', paper: '#fae4d5' },
        { name: '吴', ink: '#097465', paper: '#d5eee5' }
    ];
    // 名字、身份、阵营、横纵坐标、冠帽、胡须
    const cast = [
        ['郭嘉', '谋士', 0, 0, 0, 0, 1], ['曹操', '魏王', 0, .5, 0, 1, 2], ['夏侯惇', '大将', 0, 1, 0, 2, 1],
        ['刘备', '蜀汉昭烈帝', 1, .18, .48, 1, 1], ['孙权', '吴大帝', 2, .82, .48, 1, 2],
        ['关羽', '前将军', 1, 0, 1, 3, 2], ['诸葛亮', '丞相', 1, .335, 1, 0, 1],
        ['周瑜', '大都督', 2, .665, 1, 2, 0], ['鲁肃', '谋士', 2, 1, 1, 0, 2]
    ];
    const ties = [[0, 1, '献策'], [1, 2, '宗亲'], [1, 3, '争雄'], [1, 4, '赤壁交战'],
        [3, 4, '孙刘联盟'], [3, 5, '结义'], [3, 6, '三顾茅庐'], [4, 7, '统兵'], [4, 8, '辅佐'], [6, 7, '共破曹军']];
    // 使用 SVG 基本图形绘制人物小像，不加载外部图片。
    function portrait(index) {
        const [, , team, , , hat, beard] = cast[index];
        const { ink, paper } = kingdoms[team];
        const svg = svgNode('svg', { viewBox: '0 0 64 64', width: 56, height: 56 });
        const dark = '#272439', gold = '#efb953', skin = index === 5 ? '#d67c57' : index === 2 ? '#df9c6c' : '#ffcf9e';
        const path = (d, fill) => svg.append(svgNode('path', { d, fill }));
        const dot = (cx, cy, r, fill) => svg.append(svgNode('circle', { cx, cy, r, fill }));
        dot(32, 32, 32, paper);
        path('M2 65Q5 49 27 48H37Q59 49 62 65', ink);
        path('M18 50L32 62L46 50L39 47H25Z', '#fff2c9');
        path('M12 49Q14 32 15 23Q16 9 32 10Q50 9 50 27L54 49L45 54H19Z', dark);
        dot(16, 35, 4, skin);
        dot(48, 35, 4, skin);
        path('M17 25Q32 13 47 25L46 40Q45 51 32 53Q18 51 18 39Z', skin);
        if (hat === 0) {
            path('M14 30L17 7L30 3L47 7L50 26Q36 19 14 30', ink);
            path('M18 8L25 23L23 9L33 24L29 7L42 23L35 6', '#ffffff66');
            path('M13 25Q32 15 51 24L51 29Q35 21 13 31Z', dark);
        }
        else if (hat === 1) {
            path('M21 19L22 7L42 7L44 19L51 22V28Q32 21 13 28V22Z', dark);
            path('M24 8H40L39 16H25ZM8 13H56V15H8ZM14 22Q32 16 50 22V25Q32 19 14 25Z', gold);
            dot(32, 22, 3, ink);
        }
        else if (hat === 2) {
            path('M30 12Q31 0 48 2L40 6L46 8L33 15Z', '#c9433b');
            path('M11 29Q12 10 32 9Q52 10 53 29L47 37L45 25H19L17 37Z', ink);
            path('M29 10L32 6L35 10V23L50 21L32 30L14 21L29 23Z', gold);
        }
        else {
            path('M13 27Q10 11 24 9L42 5L51 27L30 22Z', '#176c60');
            path('M14 22L41 10L28 19L48 17L27 24Z', '#5eac91');
        }
        path('M20 29L29 31V33L20 31ZM35 31L44 29V31L35 33Z', dark);
        dot(25, 35, 1.65, dark);
        dot(39, 35, 1.65, dark);
        if (index === 2)
            path('M17 27L43 35L45 33L18 25ZM20 33H30Q30 42 25 41Q20 41 20 33Z', dark);
        if (beard) {
            path('M19 45Q25 38 32 41Q39 38 45 45L32 43Z', dark);
            path(beard === 2 ? 'M18 38Q24 50 32 46Q41 50 46 38Q46 54 32 62Q19 55 18 38' : 'M26 46Q32 48 38 46L32 57Z', dark);
        }
        else
            path('M28 43Q32 45 36 43Q32 49 28 43', '#a74b40');
        return svg;
    }
    function characterTile(p) {
        const i = p.dataIndex, [name, role, team] = cast[i], { ink, paper, name: badge } = kingdoms[team];
        const row = p.data;
        const card = el('div', '', 'cast-card' + (row.small ? ' small' : '') + (row.chosen ? ' chosen' : ''));
        card.style.setProperty('--ink', ink);
        card.style.setProperty('--paper', paper);
        const copy = el('div');
        copy.append(el('strong', name), el('span', role));
        card.append(portrait(i), copy, el('b', badge));
        return card;
    }
    function relationTile(p) {
        const { relation, lineStyle, selected } = p.data;
        const badge = el('div', relation, 'relation-badge' + (selected ? ' active' : ''));
        badge.style.setProperty('--relation', lineStyle.color);
        return badge;
    }
    // 人物关系网络配置
    function people(frame) {
        const { width, height, small, focus } = frame;
        const side = small ? Math.round(width * .12) : Math.min(90, width * .115);
        const top = small ? 86 : 72, bottom = small ? 79 : 64;
        const narrowLink = !frame.html && width < 830;
        const showAlliance = narrowLink && (focus < 0 || focus === 6 || focus === 7);
        const active = new Set([focus]);
        for (const [a, b] of ties)
            if (a === focus || b === focus) {
                active.add(a);
                active.add(b);
            }
        const links = ties.map(([source, target, relation]) => {
            const selected = focus === source || focus === target;
            const color = cast[source][2] === cast[target][2] ? kingdoms[cast[source][2]].ink : '#956830';
            return { source, target, relation, selected, lineStyle: { color, width: selected ? 3 : 1.7,
                    opacity: focus < 0 ? .76 : selected ? 1 : .12, type: cast[source][2] === cast[target][2] ? 'solid' : 'dashed' },
                label: { formatter: relation, show: (focus < 0 || selected) && (!narrowLink || source !== 6), color } };
        });
        const rich = frame.html;
        return { backgroundColor: backgrounds.people, graphic: [
                ...(showAlliance ? [text(width / 2, height - 16, '诸葛亮与周瑜 · 共破曹军', 11, '#956830', 600, 'center')] : []),
                ...kingdoms.map((k, i) => text((small ? 12 : 23) + i * (small ? 52 : 72), 23, '●  ' + k.name + '国', 12, k.ink, 650)),
                text(width - (small ? 12 : 24), 23, focus < 0 ? '9 人  ·  10 组关系' : cast[focus][0] + '  ·  ' + (active.size - 1) + ' 位关联人物', 12, '#79664d', 600, 'right')
            ], series: [{
                    type: 'graph', layout: 'none', left: side, right: side, top, bottom, symbol: 'roundRect',
                    symbolSize: small ? [63, 94] : [148, 72], cursor: 'pointer',
                    data: cast.map(([name, role, team, x, y], i) => ({
                        name, role, small, chosen: focus === i, x: x * (width - 2 * side), y: y * (height - top - bottom),
                        itemStyle: { color: rich ? 'transparent' : kingdoms[team].ink },
                        label: { opacity: focus < 0 || active.has(i) ? 1 : .32 }
                    })), links,
                    edgeLabel: { ...nativeCard(frame, relationTile),
                        htmlLayout: { avoidOverlap: true, gap: 4, candidates: ['current', 'bottom', 'top', 'left', 'right'], maxShift: 55 },
                        htmlPriority: p => p.data.selected ? 2 : 1,
                        fontSize: small ? 10 : 12, fontWeight: 600, backgroundColor: backgrounds.people,
                        padding: [3, 5], borderRadius: 5 },
                    emphasis: { focus: 'adjacency', scale: false }, blur: { label: { opacity: .35 } },
                    label: { ...nativeCard(frame, characterTile),
                        position: 'inside', color: '#fff', lineHeight: 18, fontWeight: 600,
                        formatter: p => p.name + '\n' + cast[p.dataIndex][1] }
                }] };
    }
    const sectors = [
        ['半导体', [
                ['NVDA', '英伟达', 3200, 142.1, 4.32, -2.41], ['TSM', '台积电', 1640, 219.6, 2.18, .56],
                ['AVGO', '博通', 1320, 211, -1.92, 1.88], ['AMD', '超威半导体', 850, 139.2, 1.24, -3.07]
            ]],
        ['软件服务', [
                ['MSFT', '微软', 2810, 445.7, -1.62, 3.12], ['ORCL', '甲骨文', 1260, 183.2, .65, -.29],
                ['CRM', '赛富时', 920, 288, -3.19, 2.62], ['NOW', 'ServiceNow', 740, 109.8, -.45, 1.08]
            ]],
        ['可选消费', [
                ['AMZN', '亚马逊', 2300, 216.2, 2.69, 1.62], ['TSLA', '特斯拉', 1490, 254.8, -3.68, 4.29],
                ['HD', '家得宝', 960, 386.6, -.78, -1.46], ['MCD', '麦当劳', 740, 306.1, 1.52, -.47]
            ]],
        ['金融支付', [
                ['JPM', '摩根大通', 1390, 249.6, 1.11, -1.75], ['V', '维萨', 1230, 315.4, -2.42, .85],
                ['MA', '万事达', 1100, 517.5, .36, -2.86], ['BAC', '美国银行', 870, 46.5, 3.53, -.71]
            ]]
    ];
    const scale = ['#05715f', '#126054', '#214942', '#394459', '#713947', '#a13647', '#ce3846'];
    function stockTile(p) {
        const { company, price, pct, trend } = p.data;
        const w = Math.floor(p.availableWidth || 0), h = Math.floor(p.availableHeight || 0);
        if (p.labelRole === 'upperLabel') {
            const title = el('div', p.name, 'stock-sector');
            if (w >= 106)
                title.append(el('b', signed(pct), pct > 0 ? 'gain' : 'loss'));
            return title;
        }
        const big = w >= 130 && h >= 91, medium = w >= 83 && h >= 54;
        const box = el('div', '', 'stock-tile');
        box.style.fontSize = (big ? 21 : medium ? 15 : w < 48 ? 9 : 11) + 'px';
        box.append(el('strong', p.name));
        if (h >= 30 && w >= 37)
            box.append(el('b', signed(pct)));
        if (big || (medium && h >= 68))
            box.append(el('span', (big ? company + '  ' : '') + price));
        if (big && h >= 112)
            box.append(sparkline(trend, '#fff', Math.min(w - 20, 135), 24));
        return box;
    }
    // 股票行情 Treemap配置
    function stocks(frame) {
        const { width, small, batch } = frame;
        const data = sectors.map(([name, rows]) => {
            const children = rows.map(([name, company, cap, base, first, next], i) => {
                const start = batch ? base * (1 + first / 100) : base, pct = batch ? next : first;
                const end = start * (1 + pct / 100), price = '$' + end.toFixed(2);
                const trend = Array.from({ length: 19 }, (_, j) => start + (end - start) * j / 18
                    + (j === 0 || j === 18 ? 0 : start * .005 * Math.sin(j * 2.1 + i) * Math.cos(j * .45 + base)));
                const color = scale[3 + Math.sign(pct) * Math.min(3, Math.ceil(Math.abs(pct) / 1.1))];
                return { name, company, price, pct, trend, value: Math.round(cap * end / base), itemStyle: { color } };
            });
            const value = children.reduce((s, d) => s + d.value, 0);
            const pct = children.reduce((s, d) => s + d.pct * d.value, 0) / value;
            return { name, value, pct, children };
        });
        const all = data.flatMap(d => d.children), up = all.filter(d => d.pct > 0).length;
        const label = nativeCard(frame, stockTile);
        const step = small ? 11 : 21, x = width - 7 * step - (small ? 39 : 58);
        return { backgroundColor: backgrounds.stocks, graphic: [
                text(small ? 10 : 18, 22, '上涨 ' + up + '   下跌 ' + (all.length - up), small ? 11 : 13, '#eff5ff', 600),
                text(x - 6, 22, '−3%', 11, '#8ae3c9', 600, 'right'), text(x + 7 * step + 4, 22, '+3%', 11, '#ff99a2', 600),
                ...scale.map((fill, i) => ({ type: 'rect', silent: true, shape: { x: x + i * step, y: 17, width: step - 1, height: 10, r: 2 }, style: { fill } }))
            ], tooltip: { renderMode: 'richText', confine: true, formatter: (p) => {
                    const d = (Array.isArray(p) ? p[0] : p).data;
                    if (!d || d.pct == null)
                        return '';
                    return d.company ? d.name + '  ' + d.company + '\n' + d.price + '   ' + signed(d.pct) + '\n模拟市值  ' + d.value + ' 十亿美元'
                        : d.name + '  ' + signed(d.pct);
                } }, series: [{
                    type: 'treemap', animation: !reducedMotion.matches, animationDurationUpdate: 620,
                    animationEasing: 'cubicInOut', data, top: 40, bottom: small ? 6 : 12, left: small ? 5 : 12, right: small ? 5 : 12,
                    nodeClick: false, roam: false, visibleMin: 0, breadcrumb: { show: false },
                    levels: [{ upperLabel: { show: false }, itemStyle: { borderWidth: 0, gapWidth: 4, borderColor: backgrounds.stocks } },
                        { itemStyle: { borderWidth: 3, gapWidth: 3, borderColor: '#1a293e' } }],
                    upperLabel: { ...label, height: 28, color: '#f0f5ff', fontWeight: 600, position: 'insideLeft',
                        formatter: p => p.name + '   ' + signed(p.data.pct) },
                    label: { ...label, position: 'inside', color: '#fff', fontSize: small ? 10 : 14, fontWeight: 600,
                        formatter: p => p.name + '\n' + signed(p.data.pct) }
                }] };
    }
    function metricTile(p) {
        const d = p.data, card = el('div', '', 'metric-card');
        card.style.width = d.size + 'px';
        const head = el('div', d.name);
        head.append(el('b', signed(d.delta), d.delta >= 0 ? 'positive' : 'negative'));
        card.append(head, el('strong', d.display), sparkline(d.values, d.color, d.size - 28, 31));
        return card;
    }
    // 综合 KPI 看板配置
    function kpi(frame) {
        const { width, height, small, batch } = frame;
        // 每日销售额（万元）、订单数、访客量（千人）。
        const weeks = [
            { sales: [12, 16, 14, 18, 17, 21, 18], orders: [460, 580, 560, 650, 590, 720, 640], visits: [14, 16, 15, 18, 17, 19, 17] },
            { sales: [16, 19, 16, 22, 19, 26, 24], orders: [590, 710, 660, 820, 740, 960, 840], visits: [16, 19, 18, 22, 20, 25, 23] },
            { sales: [17, 16, 21, 18, 26, 24, 31], orders: [610, 630, 730, 710, 890, 870, 1010], visits: [18, 20, 22, 21, 27, 25, 32] }
        ];
        const prev = weeks[batch], now = weeks[batch + 1];
        const sum = (v) => v.reduce((s, n) => s + n, 0);
        const columns = small ? 2 : 4, gap = small ? 9 : 15, cardH = 115;
        const size = Math.floor((width - gap * (columns + 1)) / columns);
        const total = sum(now.orders), colors = ['#534de2', '#139e96', '#e49132', '#cc5296'];
        function metric(name, display, values, ratio, i) {
            return { name, display, values, delta: (ratio - 1) * 100, color: colors[i], size,
                value: [gap + size / 2 + (i % columns) * (size + gap), gap + cardH / 2 + Math.floor(i / columns) * (cardH + gap)] };
        }
        const visits = sum(now.visits), sales = sum(now.sales);
        const compactNumber = new Intl.NumberFormat(document.documentElement.lang, {
            notation: 'compact', maximumFractionDigits: 2
        });
        const cards = [
            metric('销售额', '¥' + compactNumber.format(sales * 10000), now.sales, sales / sum(prev.sales), 0),
            metric('订单数', total.toLocaleString('en-US'), now.orders, total / sum(prev.orders), 1),
            metric('访客量', compactNumber.format(visits * 1000), now.visits, visits / sum(prev.visits), 2),
            metric('转化率', (total / visits / 10).toFixed(2) + '%', now.orders.map((v, i) => v / now.visits[i]), (total / visits) / (sum(prev.orders) / sum(prev.visits)), 3)
        ];
        const y = gap + (gap + cardH) * 4 / columns, full = width - gap * 2;
        const plotW = small ? full : Math.floor(full * .62), plotH = small ? 251 : height - y - gap;
        const pieX = small ? gap : gap * 2 + plotW, pieY = small ? y + plotH + gap : y;
        const pieW = width - pieX - gap, pieH = height - pieY - gap;
        const compact = small || pieH < 280;
        const cx = pieX + pieW * (compact ? .26 : .5), cy = pieY + (compact ? pieH / 2 + 16 : 115);
        const radius = compact ? Math.min(72, pieW * .212) : 65;
        const shares = batch ? [38, 29, 21, 12] : [43, 25, 18, 14];
        const counts = shares.map(pct => Math.round(total * pct / 100));
        counts[3] += total - sum(counts);
        const channels = ['自然搜索', '付费广告', '社交推荐', '直接访问'].map((name, i) => ({
            name, value: counts[i], itemStyle: { color: colors[i], borderRadius: 4 }
        }));
        const ink = '#202c4a', muted = '#63718d';
        function panel(x, y, width, height, title) {
            return [{ type: 'rect', z: -2, silent: true, shape: { x, y, width, height, r: 12 }, style: { fill: '#fff' } },
                text(x + 15, y + 24, title, 14, ink, 650)];
        }
        return { backgroundColor: backgrounds.kpi, graphic: [
                ...panel(gap, y, plotW, plotH, '销售趋势 · 万元'),
                text(gap + plotW - 118, y + 24, '●  本周', 12, colors[0], 600), text(gap + plotW - 61, y + 24, '●  上周', 12, muted),
                ...panel(pieX, pieY, pieW, pieH, '订单渠道占比'),
                text(cx, cy - 7, cards[1].display, 18, ink, 700, 'center'), text(cx, cy + 12, '总订单', 11, muted, 500, 'center'),
                ...channels.flatMap(({ name }, i) => {
                    const left = pieX + (compact ? pieW * .53 : 20);
                    const row = compact ? cy + (i - 1.5) * 31 : pieY + 199 + i * (pieH - 210) / 4;
                    return [text(left, row, '●', 13, colors[i]), text(left + 17, row, name, 12, muted),
                        text(width - gap - 16, row, shares[i] + '%', 13, ink, 650, 'right')];
                })
            ],
            grid: [{ left: 0, top: 0, width, height }, { left: gap + 40, top: y + 60, width: plotW - 61, height: plotH - 98 }],
            xAxis: [{ type: 'value', show: false, min: 0, max: width }, { type: 'category', gridIndex: 1, boundaryGap: false,
                    data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'], axisLabel: { color: muted, fontSize: 11, interval: 0 },
                    axisLine: { show: false }, axisTick: { show: false } }],
            yAxis: [{ type: 'value', inverse: true, show: false, min: 0, max: height }, { type: 'value', gridIndex: 1,
                    axisLabel: { color: muted, fontSize: 11 }, splitLine: { lineStyle: { color: '#edf0f7' } } }],
            tooltip: { trigger: 'axis', renderMode: 'richText', confine: true },
            series: [{
                    type: 'scatter', silent: true, data: cards, symbolSize: 1, itemStyle: { color: 'transparent', opacity: 1 },
                    label: { ...nativeCard(frame, metricTile), position: 'inside', color: ink, fontSize: 13, lineHeight: 24, fontWeight: 600,
                        ...(!frame.html && { width: size - 8, height: cardH, backgroundColor: '#fff', borderRadius: 12 }),
                        formatter: p => { const d = cards[p.dataIndex]; return [d.name, d.display, signed(d.delta)].join('\n'); } }
                }, {
                    type: 'line', name: '上周', data: prev.sales, xAxisIndex: 1, yAxisIndex: 1, smooth: .3, showSymbol: false,
                    lineStyle: { type: 'dashed' }, color: '#a8b4ce'
                }, {
                    type: 'line', name: '本周', data: now.sales, xAxisIndex: 1, yAxisIndex: 1, smooth: .3, symbol: 'circle',
                    symbolSize: 7, lineStyle: { width: 3 }, color: colors[0], areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
                            colorStops: [{ offset: 0, color: '#c8c6ff' }, { offset: 1, color: '#f9faff' }] } }
                }, {
                    type: 'pie', center: [cx, cy], radius: [radius * .72, radius], data: channels, padAngle: 2, label: { show: false },
                    tooltip: { trigger: 'item', formatter: '{b}  {c} 单' }, emphasis: { scaleSize: 3 }
                }] };
    }
    const narrow = (width) => width < 690;
    function option(id, chart, html, batch, focus) {
        if (id === 'avoidance')
            return avoidance.option(html);
        const width = chart.getWidth(), height = chart.getHeight();
        const scene = { people, stocks, kpi }[id]({ width, height, small: narrow(width), html, batch, focus });
        return scene;
    }
    return { info, backgrounds, option, narrow };
})();
