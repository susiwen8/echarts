"use strict";
function calendarOption(ctx) {
    const { step, width, zh, tag } = ctx;
    const compact = width < 510;
    const left = compact ? 43 : 74;
    const right = compact ? 8 : 28;
    const start = Date.UTC(2024, step * 3, 1);
    const end = Date.UTC(2024, step * 3 + 3, 1);
    const days = (end - start) / 86400000;
    // Each of these quarters starts on Monday. Use the same logical slot across updates.
    const diameter = Math.min(37, (width - left - right) / Math.ceil(days / 7) - 4);
    const monthly = [0, 0, 0];
    const rides = Array.from({ length: days }, (_, i) => {
        const date = new Date(start + i * 86400000);
        const weekend = i % 7 >= 5;
        const distance = (weekend ? 19 : 4) + ((i * 23 + i * i * 3 + step * 13) % 22);
        monthly[date.getUTCMonth() % 3] += distance;
        return {
            id: 'ride-' + i,
            value: [date.toISOString().slice(0, 10), distance]
        };
    });
    const total = monthly.reduce((a, b) => a + b);
    const unit = zh ? ' 公里' : ' km';
    return {
        calendar: {
            left, right, top: 77, bottom: 73, cellSize: ['auto', 'auto'],
            range: [rides[0].value[0], rides[days - 1].value[0]],
            itemStyle: { color: '#f6f7fc', borderColor: '#fff', borderWidth: 3 },
            splitLine: { lineStyle: { color: '#e1e4f2', width: 1 } },
            yearLabel: {
                position: 'bottom', margin: 17, fontSize: 14, color: '#292c58',
                formatter: p => p.start + ' · ' + total.toLocaleString('en-US') + unit,
                renderMode: ctx.mode,
                htmlFormatter: (p, previous) => tag(p.text, 'cx-cal-year', previous)
            },
            monthLabel: {
                align: 'center', margin: 12, renderMode: ctx.mode,
                nameMap: zh ? ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月']
                    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
                htmlFormatter(p, previous) {
                    const node = tag(p.text, 'cx-cal-month', previous);
                    const sum = document.createElement('span');
                    sum.textContent = monthly[(p.M - 1) % 3] + unit;
                    node.append(sum);
                    return node;
                }
            },
            dayLabel: {
                firstDay: 1, margin: compact ? 4 : 12, renderMode: ctx.mode,
                nameMap: zh ? ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
                    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                htmlFormatter(p, previous) {
                    const node = tag(p.text, 'cx-cal-day', previous);
                    node.dataset.weekend = String(p.day === 0 || p.day === 6);
                    return node;
                }
            }
        },
        tooltip: {
            trigger: 'item', confine: true, renderMode: 'richText',
            formatter: p => {
                const item = Array.isArray(p) ? p[0] : p;
                return item.value[0] + ' · ' + item.value[1] + unit;
            }
        },
        series: [{
                id: 'rides', type: 'custom', coordinateSystem: 'calendar', data: rides, z: 4,
                encode: { time: 0, tooltip: 1 },
                renderItem(params, api) {
                    const [cx, cy] = api.coord([api.value(0)]);
                    const distance = Number(api.value(1));
                    const r = Math.max(2, diameter * Math.sqrt(distance / 40) / 2);
                    return {
                        type: 'group', children: [
                            { type: 'circle', shape: { cx, cy, r }, transition: ['shape'],
                                style: { fill: params.dataIndex % 7 >= 5 ? '#188470' : '#5145cd' } },
                            { type: 'text', silent: true, style: {
                                    x: cx, y: cy, text: r >= 11 ? String(distance) : '', fill: '#fff',
                                    font: '600 11px system-ui', align: 'center', verticalAlign: 'middle'
                                } }
                        ]
                    };
                }
            }]
    };
}

"use strict";
function matrixOption(ctx) {
    const { step, width, zh, tag } = ctx;
    const compact = width < 560;
    const inset = compact ? 5 : 22;
    const gutter = compact ? 62 : 113;
    const barWidth = Math.min(108, (width - 2 * inset - gutter) / 5 * 0.74);
    const days = zh ? ['周一', '周二', '周三', '周四', '周五'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const rooms = zh ? ['橡树', '云杉', '红枫', '白桦', '青松'] : ['Oak', 'Cedar', 'Maple', 'Birch', 'Pine'];
    const slots = rooms.flatMap((room, row) => days.map((day, col) => {
        const booked = 12 + (row * 17 + col * 31 + step * (24 + row * 11 + col * 3)) % 85;
        return { id: room + '-' + day, value: [col, row, booked] };
    }));
    const border = { borderColor: '#e7e9f3', borderWidth: 1 };
    const header = { ...border, color: '#f5f6fc' };
    return {
        matrix: {
            top: 15, bottom: 15, left: inset, right: inset,
            x: {
                data: days, levelSize: 62, itemStyle: header,
                label: { renderMode: ctx.mode, htmlFormatter: (p, prev) => tag(p.text, 'cx-mat-day', prev) }
            },
            y: {
                data: rooms, levelSize: gutter, itemStyle: header,
                label: {
                    renderMode: ctx.mode,
                    htmlFormatter: (p, prev) => tag(p.text, compact ? 'cx-mat-room small' : 'cx-mat-room', prev)
                }
            },
            corner: {
                data: [{ coord: [-1, -1], value: zh ? '会议室' : 'Room' }],
                itemStyle: { ...border, color: '#e9e6ff' },
                label: { renderMode: ctx.mode, htmlFormatter: (p, prev) => tag(p.text, 'cx-mat-corner', prev) }
            },
            body: {
                data: slots.map(({ value: [x, y, booked] }) => ({
                    coord: [x, y], value: booked + '%',
                    itemStyle: { color: booked >= 75 ? '#eefaf6' : '#fff' }
                })),
                itemStyle: border,
                label: {
                    renderMode: ctx.mode, color: '#343956', fontWeight: 600,
                    htmlFormatter(p, previous) {
                        const node = tag(p.text, 'cx-mat-cell', previous);
                        node.dataset.high = String(parseInt(p.text, 10) >= 75);
                        return node;
                    }
                }
            }
        },
        // The matrix owns all text. Only the bar geometry changes during each transition.
        series: [{
                id: 'booked', type: 'custom', coordinateSystem: 'matrix', silent: true, z: 4, data: slots,
                renderItem(params, api) {
                    const [x, y] = api.coord([api.value(0), api.value(1)]);
                    const booked = Number(api.value(2));
                    const shape = { x: x - barWidth / 2, y: y + 17, height: 5, r: 2.5 };
                    return {
                        type: 'group',
                        children: [
                            { type: 'rect', shape: { ...shape, width: barWidth }, style: { fill: '#e8eaf4' } },
                            {
                                type: 'rect', shape: { ...shape, width: barWidth * booked / 100 },
                                style: { fill: booked >= 75 ? '#188470' : '#5145cd' },
                                transition: ['shape'], enterFrom: { shape: { width: 0 } }
                            }
                        ]
                    };
                }
            }]
    };
}

"use strict";
// Six fictional districts. Each GeoJSON feature defines its own label anchor.
function geoOption(ctx) {
    const api = window.echarts;
    const names = ctx.zh ? ['西丘', '北园', '半岛', '南湾', '老城', '东港']
        : ['West Hill', 'Gardens', 'The Point', 'Bayview', 'Old Town', 'East Port'];
    const values = [[64, 42, 87, 32, 78, 48], [35, 81, 46, 72, 56, 93], [82, 54, 32, 49, 94, 66]][ctx.step];
    const anchors = [[16, 43], [45, 47], [76, 43], [18, 17], [47, 15], [74, 15]];
    const outlines = [
        [[0, 38], [6, 47], [5, 51], [18, 59], [29, 56], [34, 44], [28, 38], [30, 33], [18, 34], [7, 30], [1, 32]],
        [[29, 56], [38, 61], [47, 60], [52, 64], [60, 58], [58, 50], [63, 42], [57, 35], [49, 36], [39, 32], [30, 33], [28, 38], [34, 44]],
        [[60, 58], [73, 55], [80, 57], [89, 50], [93, 44], [89, 40], [94, 36], [82, 30], [70, 31], [57, 35], [63, 42], [58, 50]],
        [[7, 27], [18, 31], [30, 30], [34, 24], [28, 16], [32, 7], [19, 4], [13, 8], [6, 7], [3, 16]],
        [[30, 30], [39, 29], [49, 33], [57, 32], [61, 24], [57, 18], [62, 10], [57, 3], [44, 0], [32, 7], [28, 16], [34, 24]],
        [[57, 32], [70, 28], [82, 27], [90, 21], [87, 15], [91, 12], [83, 6], [76, 8], [65, 4], [62, 10], [57, 18], [61, 24]]
    ];
    const map = 'demo-harbour';
    if (!api.getMap(map)) {
        api.registerMap(map, { type: 'FeatureCollection', features: outlines.map((ring, i) => ({
                type: 'Feature', properties: { name: names[i], cp: anchors[i] },
                geometry: { type: 'Polygon', coordinates: [[...ring, ring[0]]] }
            })) });
    }
    const compact = ctx.width < 500;
    const label = {
        show: true, renderMode: ctx.mode, fontSize: compact ? 10 : 13, lineHeight: 16,
        formatter: ({ name }) => name + '\n' + values[names.indexOf(name)] + '%',
        htmlFormatter({ name, status }, previous) {
            const node = ctx.tag(name, 'cx-geo-label', previous);
            node.dataset.state = status;
            node.dataset.compact = String(compact);
            const value = document.createElement('strong');
            value.textContent = values[names.indexOf(name)] + '%';
            node.append(value);
            return node;
        }
    };
    const width = Math.min(790, ctx.width * .96);
    return {
        geo: {
            map, selectedMode: 'single', left: 'center', top: 'middle', width,
            height: Math.min(445, width * 1.02), label,
            itemStyle: { borderColor: '#ffffff', borderWidth: 3 },
            regions: names.map((name, i) => ({ name, itemStyle: {
                    areaColor: ['#efedff', '#dfdcff', '#cac5f9', '#aba6f0'][Math.floor(values[i] / 25)]
                } })),
            emphasis: { label, itemStyle: { areaColor: '#c0eee5' } },
            select: { label, itemStyle: { areaColor: '#84d8c7' } }
        },
        series: [{
                id: 'occupied', type: 'scatter', coordinateSystem: 'geo', silent: true,
                symbol: 'roundRect', symbolOffset: [0, compact ? 22 : 31],
                itemStyle: { color: '#5145cd', opacity: .95 },
                data: anchors.map((point, i) => ({
                    name: names[i], value: [...point, values[i]], symbolSize: [values[i] * (compact ? .62 : 1.04), 6]
                }))
            }]
    };
}

"use strict";
// Scroll the native legend or use either selector to change the visible lines.
function legendOption(ctx) {
    const routes = ctx.zh ? ['湖滨', '花园', '机场', '码头', '博物馆', '北门', '运河', '大学', '西山', '体育馆']
        : ['Lake', 'Park', 'Airport', 'Pier', 'Museum', 'North', 'Canal', 'Campus', 'Hills', 'Arena'];
    const values = [[84, 61, 49, 35, 76, 38, 56, 67, 28, 49],
        [42, 78, 58, 64, 94, 29, 68, 30, 82, 71], [77, 41, 83, 57, 35, 65, 50, 79, 38, 89]][ctx.step];
    const colors = ['#5145cd', '#9589ed', '#0b8276', '#55b9a4', '#2378b4',
        '#83b4e4', '#c9673c', '#f2b35e', '#ad5483', '#dc8db6'];
    const narrow = ctx.width < 530;
    // Reserve fixed slots for the counter and selectors and show only complete items.
    const slot = narrow ? 79 : 120;
    const controls = narrow ? 174 : 184;
    const count = Math.min(5, Math.max(1, Math.floor((ctx.width - 18 - controls) / slot)));
    const tag = ({ text }, previous) => ctx.tag(text, 'cx-legend-action', previous);
    return {
        color: colors,
        legend: {
            id: 'routes', type: 'scroll', orient: 'horizontal', top: 13, animationDurationUpdate: 0, left: 'center',
            width: controls + count * slot, itemWidth: 9, itemHeight: 9, icon: 'circle',
            itemGap: narrow ? 7 : 18, pageButtonGap: narrow ? 4 : 15, pageIconSize: narrow ? 10 : 14,
            selectorButtonGap: 4, selectorItemGap: 5,
            selector: [{ type: 'all', title: ctx.zh ? '全选' : 'All' }, { type: 'inverse', title: ctx.zh ? '反选' : 'Invert' }],
            selectorLabel: { renderMode: ctx.mode, htmlFormatter: tag },
            emphasis: { selectorLabel: { htmlFormatter: ({ text }, prev) => ctx.tag(text, 'cx-legend-action hover', prev) } },
            pageTextStyle: { renderMode: ctx.mode, htmlFormatter: ({ text }, prev) => ctx.tag(text, 'cx-legend-page', prev) },
            renderMode: ctx.mode,
            htmlFormatter({ name, selected }, prev) {
                const item = ctx.tag(name, 'cx-legend-route', prev);
                item.dataset.muted = String(!selected);
                item.style.width = narrow ? '58px' : '88px';
                if (!narrow) {
                    const number = document.createElement('b');
                    number.textContent = String(values[routes.indexOf(name)]);
                    item.append(number);
                }
                return item;
            }
        },
        tooltip: { trigger: 'item', formatter: '{b} · {c}k ({d}%)' },
        series: [{
                id: 'riders', type: 'pie', center: ['50%', '55%'],
                radius: narrow ? ['28%', '50%'] : ['39%', '71%'], padAngle: 1.4, minShowLabelAngle: 8,
                itemStyle: { borderRadius: 5 }, labelLine: { length: narrow ? 7 : 14, length2: narrow ? 5 : 12 },
                label: { formatter: '{b}\n{c}k', color: '#38425b', fontSize: narrow ? 11 : 13,
                    lineHeight: 17, edgeDistance: 5, bleedMargin: 2, distanceToLabelLine: 4 },
                data: routes.map((name, i) => ({ name, value: values[i] }))
            }]
    };
}

"use strict";
function angleAxisOption(ctx) {
    const directions = ctx.zh
        ? ['北', '东北', '东', '东南', '南', '西南', '西', '西北']
        : ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    // Each observation period totals 100%. Keep the radial scale fixed across periods.
    const shares = [
        [16, 28, 19, 9, 6, 4, 7, 11],
        [6, 9, 13, 18, 27, 15, 8, 4],
        [11, 7, 4, 5, 9, 14, 29, 21]
    ][ctx.step];
    const peak = shares.indexOf(Math.max(...shares));
    const small = ctx.width < 520;
    const radius = Math.min(184, ctx.width / 2 - (small ? 57 : 98));
    return {
        polar: { radius: [radius * 0.24, radius] },
        // Leave half a sector before north so the first bar faces straight up.
        angleAxis: {
            type: 'category', data: directions, startAngle: 112.5, clockwise: true, boundaryGap: true,
            axisTick: { show: false }, axisLine: { show: false },
            splitLine: { show: true, lineStyle: { color: '#dce2ef' } },
            axisLabel: {
                interval: 0, margin: small ? 7 : 12, color: '#28395b', fontWeight: 'bold',
                formatter: (name, index) => name + (small ? '\n' : ' ') + shares[index] + '%',
                renderMode: ctx.mode,
                htmlFormatter({ index }, previous) {
                    const tag = ctx.tag(directions[index], 'cx-angle-label', previous);
                    tag.dataset.peak = String(index === peak);
                    tag.dataset.small = String(small);
                    const value = document.createElement('strong');
                    value.textContent = shares[index] + '%';
                    tag.append(value);
                    return tag;
                }
            }
        },
        radiusAxis: {
            min: 0, max: 30, interval: 10, axisTick: { show: false }, axisLine: { show: false },
            axisLabel: { show: false }, splitLine: { lineStyle: { color: '#dce2ef' } },
            splitArea: { show: true, areaStyle: { color: ['#f0f3fc', '#f8f9fe'] } }
        },
        title: {
            text: directions[peak], left: 'center', top: 'middle', padding: 0,
            textStyle: { fontSize: small ? 14 : 21, fontWeight: 'bold', color: '#147565' }
        },
        series: [{
                id: 'wind', type: 'bar', coordinateSystem: 'polar', barWidth: '84%',
                data: shares.map((value, i) => ({
                    value, name: directions[i],
                    itemStyle: { color: i === peak ? '#188470' : value >= 14 ? '#5145cd' : '#9898e7' }
                }))
            }]
    };
}

"use strict";
function gaugeOption(ctx) {
    const charge = [25, 68, 92][ctx.step];
    const radius = Math.min(169, ctx.width / 2 - 66);
    const narrow = radius < 140;
    const stroke = narrow ? 13 : 18;
    return {
        series: [{
                type: 'gauge', id: 'battery', radius, center: ['50%', '49%'],
                startAngle: 214, endAngle: -34, min: 0, max: 100, splitNumber: 5,
                data: [{ name: ctx.zh ? '电池电量' : 'Battery level', value: charge }],
                axisLine: { roundCap: true, lineStyle: { width: stroke, color: [[1, '#e8ecf6']] } },
                progress: { show: true, roundCap: true, width: stroke, itemStyle: { color: '#188470' } },
                splitLine: { distance: 6, length: 9, lineStyle: { width: 2, color: '#697392' } },
                axisTick: { distance: 6, length: 4, splitNumber: 4, lineStyle: { color: '#adb6cc' } },
                axisLabel: {
                    // Move the HTML graduations just outside the arc, clear of the moving needle.
                    distance: -65, color: '#38415b', fontWeight: 'bold', renderMode: ctx.mode,
                    htmlFormatter({ value, text }, previous) {
                        const tag = ctx.tag(text, 'cx-gauge-tick', previous);
                        tag.dataset.reached = String(value <= charge);
                        return tag;
                    }
                },
                pointer: { length: '62%', width: 7, itemStyle: { color: '#5145cd' } },
                anchor: { show: true, showAbove: true, size: 17,
                    itemStyle: { color: '#fff', borderColor: '#5145cd', borderWidth: 5 } },
                title: {
                    offsetCenter: [0, '92%'], fontSize: 14, renderMode: ctx.mode,
                    htmlFormatter({ text }, previous) {
                        const tag = ctx.tag(text, 'cx-gauge-title', previous);
                        const battery = document.createElement('span');
                        battery.style.setProperty('--charge', charge + '%');
                        tag.prepend(battery);
                        return tag;
                    }
                },
                detail: {
                    offsetCenter: [0, '52%'], formatter: '{value}%', width: 'auto', valueAnimation: true, padding: 0,
                    color: '#242850', fontSize: narrow ? 30 : 44, renderMode: ctx.mode,
                    htmlFormatter({ text }, previous) {
                        const tag = ctx.tag(text, 'cx-gauge-detail', previous);
                        tag.dataset.narrow = String(narrow);
                        return tag;
                    }
                }
            }]
    };
}

"use strict";
(() => {
    const zh = document.documentElement.lang === 'zh-CN';
    const byId = (id) => document.getElementById(id);
    const host = byId('chart');
    const save = byId('save');
    const api = window.echarts;
    const chart = api.init(host, null, { renderer: 'canvas', devicePixelRatio: 2 });
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const examples = {
        calendar: {
            option: calendarOption, title: zh ? '骑行日历' : 'Cycling calendar',
            hint: zh ? '圆越大，骑行距离越长。悬停查看每日里程，绿色代表周末。'
                : 'Larger circles mean longer rides. Hover for distance. Green marks the weekend.',
            steps: zh ? ['2024 年 1–3 月', '2024 年 4–6 月', '2024 年 7–9 月'] : ['Jan – Mar 2024', 'Apr – Jun 2024', 'Jul – Sep 2024'],
            action: zh ? '下一季度' : 'Next quarter', labels: 'yearLabel · monthLabel · dayLabel'
        },
        matrix: {
            option: matrixOption, title: zh ? '会议室预订' : 'Room bookings',
            hint: zh ? '每格显示会议室预订时长占比。预订达到 75% 的时段用绿色标出。'
                : 'Compare booked hours as a share of available time. Green marks days at or above 75%.',
            steps: zh ? ['第 1 周', '第 2 周', '第 3 周'] : ['Week 1', 'Week 2', 'Week 3'],
            action: zh ? '下一周' : 'Next week', labels: 'x · y · body · corner'
        },
        geo: {
            option: geoOption, title: zh ? '街区停车占用率' : 'Parking by district',
            hint: zh ? '悬停或点选虚构街区。下方短条表示已用车位占比，切换时段查看变化。'
                : 'Hover or select a district on this fictional map. Each bar shows the share of occupied spaces.',
            steps: ['08:00', '13:00', '19:00'], action: zh ? '下一时段' : 'Next reading',
            labels: 'geo.label · emphasis · select'
        },
        legend: {
            option: legendOption, title: zh ? '线路客流量' : 'Ridership by route',
            hint: zh ? '点击图例隐藏线路，翻页查看更多。试试全选、反选和切换月份。'
                : 'Select a route to hide it. Page through the legend, invert the selection or change the month.',
            steps: zh ? ['一月 · 千人次', '二月 · 千人次', '三月 · 千人次']
                : ['January · thousands', 'February · thousands', 'March · thousands'],
            action: zh ? '下一月' : 'Next month', labels: 'legend · selectorLabel · pageTextStyle'
        },
        angleAxis: {
            option: angleAxisOption, title: zh ? '风向玫瑰图' : 'Wind rose',
            hint: zh ? '方位标签显示各方向的来风占比，切换时段观察主导风向变化。'
                : 'Each label gives the share of winds from that direction. Switch readings to see the prevailing wind shift.',
            steps: ['06:00', '12:00', '18:00'], action: zh ? '下一时段' : 'Next reading', labels: 'angleAxis.axisLabel'
        },
        gauge: {
            option: gaugeOption, title: zh ? '电动自行车电量' : 'E-bike battery',
            hint: zh ? '切换充电进度，观察指针、高亮刻度和电量读数的变化。'
                : 'Advance the charging session to update the needle, highlighted ticks and battery readout.',
            steps: ['08:00', '09:00', '10:00'], action: zh ? '下一时段' : 'Next reading',
            labels: 'gauge.axisLabel · title · detail'
        }
    };
    let scene;
    let mode = 'html';
    let step = 0;
    let revision = 0;
    function tag(text, className, previous) {
        const node = previous || document.createElement('span');
        node.className = className;
        node.textContent = text;
        return node;
    }
    async function render(reset = false) {
        const job = ++revision;
        const example = examples[scene];
        const caption = example.steps[step];
        byId('metric').textContent = caption;
        byId('notice').textContent = '';
        save.disabled = true;
        host.setAttribute('aria-busy', 'true');
        try {
            const description = example.title + ' · ' + caption + (zh ? ' · 模拟数据' : ' · Sample data');
            chart.setOption({
                ...example.option({ mode, width: chart.getWidth(), zh, tag, step }),
                aria: { enabled: true, label: { description } }, backgroundColor: '#fff',
                animation: !reduced.matches, animationDuration: 0, animationDurationUpdate: 650, animationEasingUpdate: 'cubicOut'
            }, { notMerge: reset });
            while (job === revision && !chart.getZr().animation.isFinished())
                await new Promise(requestAnimationFrame);
            if (job !== revision)
                return;
            if (!await chart.whenHTMLTextReady(5000))
                throw Error(zh ? '标签绘制超时' : 'Labels timed out');
            if (job !== revision)
                return;
            const live = !!host.querySelector('canvas [drawable]');
            const status = byId('status');
            status.dataset.mode = live ? 'html' : 'text';
            status.textContent = live ? 'HTML-in-Canvas' : mode === 'html'
                ? (zh ? '浏览器已回退为普通文字' : 'Text fallback') : (zh ? '普通文字' : 'Plain text');
            save.disabled = false;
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
        const key = location.hash.slice(1);
        const next = Object.hasOwn(examples, key) ? key : 'calendar';
        if (next === scene)
            return;
        scene = next;
        step = 0;
        document.body.dataset.scene = scene;
        const example = examples[scene];
        byId('headline').textContent = example.title;
        document.title = example.title + ' · ECharts · HTMLText';
        byId('hint').textContent = example.hint;
        byId('update').textContent = example.action;
        byId('summary').textContent = example.labels;
        document.querySelectorAll('.lab-tabs a').forEach(a => {
            if (a.hash === '#' + scene)
                a.setAttribute('aria-current', 'page');
            else
                a.removeAttribute('aria-current');
        });
        chart.resize({ silent: true });
        void render(true);
    }
    byId('update').onclick = () => {
        step = (step + 1) % examples[scene].steps.length;
        void render();
    };
    const modes = document.querySelectorAll('.modes button');
    for (const button of modes)
        button.onclick = () => {
            mode = button.id === 'native' ? 'html' : 'richText';
            modes.forEach(b => b.setAttribute('aria-pressed', String(button === b)));
            void render();
        };
    save.onclick = () => {
        const link = document.createElement('a');
        link.href = chart.getDataURL({ type: 'png', backgroundColor: '#fff', pixelRatio: 2 });
        link.download = 'echarts-' + scene + '-' + (step + 1) + '.png';
        link.click();
    };
    window.addEventListener('hashchange', switchScene);
    window.addEventListener('resize', () => {
        chart.resize({ silent: true });
        void render();
    });
    switchScene();
})();
