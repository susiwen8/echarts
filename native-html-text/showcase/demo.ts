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
// The fork bundle exposes the ECharts API as a global.
declare const echarts: typeof import('../../src/echarts.all');
declare const sourceFiles: Record<string, string>;
const $ = (id: string) => document.getElementById(id)!;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = '', cls = '') => {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
};
const supported =
    'content' in HTMLCanvasElement.prototype &&
    typeof (CanvasRenderingContext2D.prototype as any).drawElementImage === 'function';
const host = $('chart');
const chart = echarts.init(host, null, {renderer: 'canvas', devicePixelRatio: 2});
const ink = '#182f46',
    green = '#08796e',
    muted = '#607187';
const hiddenAxis = {show: false, type: 'value' as const};
const units = (v: number) => v.toLocaleString('en-US');
const gridLines = {lineStyle: {color: '#e9eef1', type: 'dashed' as const}};
const examples = {
    dashboard: [
        'Weekly store performance',
        'Choose a metric or a date range inside the chart. Use the legend to toggle the comparison.'
    ],
    typography: [
        'Airport departures',
        'Switch text direction and compare the placement of numbers, parentheses and mixed writing systems.'
    ],
    accessible: [
        'Bike trips by district',
        'Tab through the bars. Use Enter to select a district, or use the browser’s Find command to locate a district.'
    ]
};
type Scene = keyof typeof examples;
let current: Scene = 'dashboard',
    revision = 0,
    tick = 0;
let metric = 0,
    days = 14,
    direction = 'auto',
    selected = 1;
let comparison = true;
const compact = () => chart.getWidth() < 640;
const pad = () => (compact() ? 12 : 26);
// Stable formatters let ZRender keep the focused control across setOption.
type Factory = (previous?: HTMLElement) => HTMLElement;
function createWidget(id: string, factory: Factory) {
    return {
        factory,
        format(_: unknown, previous?: HTMLElement) {
            return widgets.get(id)!.factory(previous);
        }
    };
}
const widgets = new Map<string, ReturnType<typeof createWidget>>();
function widget(
    id: string,
    left: number,
    top: number,
    width: number,
    height: number,
    text: string,
    factory: Factory
) {
    const entry = widgets.get(id) || createWidget(id, factory);
    entry.factory = factory;
    widgets.set(id, entry);
    return {
        type: 'html' as const,
        id,
        left,
        top,
        z: 8,
        style: {text, width, height, fill: ink, font: '13px sans-serif'},
        htmlFormatter: entry.format
    };
}
function selector(
    name: string,
    choices: string[],
    index: number,
    change: (index: number) => void,
    previous?: HTMLElement
) {
    if (previous) {
        const select = previous.querySelector('select')!;
        select.selectedIndex = index;
        select.onchange = () => change(select.selectedIndex);
        return previous;
    }
    const label = el('label', '', 'switch');
    const select = el('select');
    select.setAttribute('aria-label', name);
    for (const v of choices) select.add(new Option(v, v));
    select.selectedIndex = index;
    select.onchange = () => change(select.selectedIndex);
    label.append(select);
    return label;
}

// Dashboard
function dashboard() {
    const w = chart.getWidth(),
        p = pad(),
        small = compact(),
        gap = small ? 6 : 12;
    const tile = Math.floor((w - 2 * p - 2 * gap) / 3);
    const values = [
        [38, 49, 43, 58, 52, 71, 64, 73, 56, 72, 83, 68, 81, 94],
        [52, 38, 67, 59, 69, 53, 72, 62, 75, 70, 86, 93, 80, 84],
        [54, 63, 56, 65, 74, 69, 79, 83, 62, 72, 61, 81, 77, 91]
    ].map((row, i) => row.slice(-days).map((v, j) => (v + (tick ? ((j * 7) % 13) - 5 : 0)) * [128, 3, 1][i]));
    const names = ['Revenue', 'Orders', 'Customers'];
    const fmt = (n: number, i: number) => (i === 0 ? '$' : '') + units(n);
    const cards = names.map((name, i) => {
        const amount = fmt(
            values[i].reduce((a, b) => a + b, 0),
            i
        );
        return widget(
            'metric' + i,
            p + i * (tile + gap),
            14,
            tile,
            small ? 72 : 92,
            name + '\n' + amount,
            (previous) => {
                const button = previous || el('button', name, 'metric');
                button.setAttribute('aria-pressed', String(metric === i));
                if (!previous) button.append(el('strong'));
                button.querySelector('strong')!.textContent = amount;
                button.onclick = () => {
                    metric = i;
                    void render(false, true);
                };
                return button;
            }
        );
    });
    const line = values[metric];
    return {
        graphic: {
            elements: [
                ...cards,
                widget('date', p, small ? 99 : 123, 116, 36, days + ' days', (previous) =>
                    selector(
                        'Date range',
                        ['Last 7 days', 'Last 14 days'],
                        days === 7 ? 0 : 1,
                        (index) => {
                            days = index ? 14 : 7;
                            void render(false, true);
                        },
                        previous
                    )
                )
            ]
        },
        grid: {top: small ? 162 : 184, bottom: 42, left: small ? 55 : 80, right: p + 8},
        legend: {
            right: p - 6,
            top: small ? 101 : 126,
            data: ['Previous'],
            selected: {Previous: comparison},
            renderMode: 'html',
            itemWidth: 20,
            itemHeight: 9,
            htmlFormatter: (v: {name: string; selected: boolean}) => {
                const tag = el('span', v.name, 'series-key');
                tag.dataset.off = String(!v.selected);
                return tag;
            }
        },
        tooltip: {trigger: 'axis', renderMode: 'richText', confine: true},
        xAxis: {
            type: 'category',
            boundaryGap: false,
            axisLine: {show: false},
            axisTick: {show: false},
            axisLabel: {color: muted, margin: 14, interval: small ? (days === 14 ? 3 : 1) : 0},
            data: line.map((_, i) => 'May ' + (15 - days + i))
        },
        yAxis: {
            type: 'value',
            splitNumber: 4,
            splitLine: gridLines,
            axisLabel: {color: muted, formatter: (v: number) => (metric === 0 ? '$' + v / 1000 + 'k' : String(v))}
        },
        series: [
            {
                type: 'line',
                id: 'previous',
                name: 'Previous',
                data: line.map((v, i) => Math.round(v * (0.8 + 0.11 * Math.cos(i)))),
                color: '#8599b3',
                smooth: 0.25,
                showSymbol: false,
                lineStyle: {type: 'dashed', width: 2}
            },
            {
                type: 'line',
                id: 'current',
                name: names[metric],
                data: line,
                color: green,
                smooth: 0.25,
                symbol: 'circle',
                symbolSize: 7,
                lineStyle: {width: 3},
                itemStyle: {borderColor: '#fff', borderWidth: 1.5},
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        {offset: 0, color: '#70d3ba'},
                        {offset: 1, color: '#f7fcfb'}
                    ])
                }
            }
        ]
    };
}

// Typography
function typography() {
    const rows = [
        ['ar', 'القاهرة (CAI)', 'رحلات دولية', 86],
        ['he', 'תל אביב (TLV)', 'טיסות יוצאות', 73],
        ['zh', '上海浦东', '国际航班出发大厅', 65],
        ['ja', '東京羽田', '国内線の出発案内', 54],
        ['ko', '인천국제공항', '국제선 출발 안내', 47],
        ['en', 'Lisbon (LIS)', 'Departures', 39]
    ] as const;
    const p = pad(),
        small = compact(),
        w = chart.getWidth();
    const modes = ['auto', 'ltr', 'rtl'];
    return {
        graphic: {
            elements: [
                widget('direction', p, 12, 160, 36, 'Direction: ' + direction, (previous) =>
                    selector(
                        'Writing direction',
                        ['Auto direction', 'Left to right', 'Right to left'],
                        modes.indexOf(direction),
                        (i) => {
                            direction = modes[i];
                            void render();
                        },
                        previous
                    )
                )
            ]
        },
        grid: {top: 58, bottom: 18, left: small ? 112 : 195, right: small ? 8 : 32},
        xAxis: {...hiddenAxis, max: 100},
        yAxis: {
            type: 'category',
            inverse: true,
            data: rows.map((r) => r[1]),
            axisLine: {show: false},
            axisTick: {show: false},
            axisLabel: {
                interval: 0,
                margin: small ? 9 : 18,
                renderMode: 'html',
                htmlFormatter: (v: {index: number; text: string}) => {
                    const city = el('div', v.text, 'city');
                    city.lang = rows[v.index][0];
                    city.dir = direction;
                    city.style.unicodeBidi = 'isolate';
                    city.append(
                        el('small', city.lang.toUpperCase() + ' · ' + (v.index + 1).toString().padStart(2, '0'))
                    );
                    return city;
                }
            }
        },
        series: [
            {
                type: 'bar',
                data: rows.map((r, i) => r[3] + (tick ? (i % 2 ? 7 : -4) : 0)),
                barWidth: small ? 32 : 41,
                itemStyle: {color: '#d5eee9', borderRadius: [0, 8, 8, 0]},
                silent: true,
                label: {
                    show: true,
                    position: 'insideLeft',
                    distance: 5,
                    renderMode: 'html',
                    formatter: '{c}',
                    color: ink,
                    htmlFormatter: (v: {dataIndex: number; value: number}) => {
                        const row = rows[v.dataIndex],
                            card = el('div', '', 'ticket');
                        card.style.width = (small ? Math.max(98, Math.min(134, w - 135)) : 170) + 'px';
                        card.lang = row[0];
                        card.dir = direction;
                        card.append(el('span', row[2]), el('strong', String(v.value)));
                        return card;
                    }
                }
            }
        ]
    };
}

// Keyboard access
const districts = ['Alder', 'Willow', 'Cedar', 'Maple', 'Pine'];
type District = {name: string; dataIndex: number; value: number};
function districtButton(p: District, previous?: HTMLElement) {
    const button = previous || el('button', '', 'station');
    button.replaceChildren(el('span', p.name), el('strong', units(p.value)));
    button.dataset.index = String(p.dataIndex);
    button.setAttribute('aria-label', p.name + ', ' + units(p.value) + ' trips');
    button.setAttribute('aria-pressed', String(selected === p.dataIndex));
    button.onclick = () => {
        selected = p.dataIndex;
        void render();
    };
    button.onkeydown = (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const next = (p.dataIndex + (e.key === 'ArrowRight' ? 1 : -1) + districts.length) % districts.length;
            host.querySelector<HTMLElement>('canvas button[data-index="' + next + '"]')?.focus();
        }
    };
    return button;
}
function accessible() {
    const w = chart.getWidth(),
        small = compact(),
        p = pad();
    const counts = tick ? [175, 294, 218, 326, 241] : [208, 256, 190, 310, 223];
    const total = counts.reduce((a, b) => a + b, 0);
    const summary =
        units(counts[selected]) + ' trips · ' + Math.round((100 * counts[selected]) / total) + '% of all trips';
    return {
        graphic: {
            elements: [
                widget('summary', p, 14, w - 2 * p, 48, districts[selected] + ' · ' + summary, () => {
                    const note = el('div', '', 'explain');
                    note.append(el('strong', districts[selected]), el('span', summary));
                    return note;
                })
            ]
        },
        grid: {left: p, right: p, top: 128, bottom: 32},
        xAxis: {
            type: 'category',
            data: districts,
            axisLabel: {show: !supported},
            axisTick: {show: false},
            axisLine: {lineStyle: {color: '#dae4ee'}}
        },
        yAxis: {type: 'value', max: 360, splitNumber: 4, splitLine: gridLines, axisLabel: {show: false}},
        series: [
            {
                type: 'bar',
                barWidth: small ? '56%' : '45%',
                id: 'trips',
                data: counts.map((value, i) => ({
                    id: districts[i],
                    name: districts[i],
                    value,
                    itemStyle: {color: i === selected ? green : '#a9d9d0', borderRadius: [8, 8, 0, 0]}
                })),
                label: {
                    show: true,
                    position: 'top',
                    distance: 9,
                    width: Math.min(122, Math.floor((w - 2 * p) / 5) - 4),
                    height: small ? 51 : 58,
                    renderMode: 'html',
                    formatter: '{c}',
                    htmlFormatter: districtButton,
                    htmlKey: (p: District) => p.name
                }
            }
        ]
    };
}

// Host and export
let css = false;
function showCode() {
    const text = sourceFiles['demo.ts'];
    const markers = ['// Dashboard', '// Typography', '// Keyboard access'];
    const index = Object.keys(examples).indexOf(current);
    $('code').textContent = css ? sourceFiles['style.css'] : text;
    $('file').textContent = css ? 'style.css' : 'demo.ts · ' + examples[current][0];
    $('styles').textContent = css ? 'TypeScript' : 'CSS';
    $('copy').textContent = 'Copy';
    const pre = $('code').parentElement!;
    const lines = text.slice(0, text.indexOf(markers[index])).split('\n').length - 1;
    pre.scrollTop = css ? 0 : lines * parseFloat(getComputedStyle(pre).lineHeight);
}
async function render(reset = false, edit = false) {
    const job = ++revision;
    const save = $('save') as HTMLButtonElement;
    save.disabled = true;
    const [title, hint] = examples[current];
    $('title').textContent = title;
    $('hint').textContent = hint;
    $('refresh').textContent = tick ? 'Reset data' : 'Update data';
    host.style.height = (current === 'typography' ? 490 : compact() ? 390 : 430) + 'px';
    if (chart.getWidth() !== host.clientWidth || chart.getHeight() !== host.clientHeight) chart.resize();
    const option = {dashboard, typography, accessible}[current]();
    chart.setOption(
        {
            ...option,
            animation: edit && !matchMedia('(prefers-reduced-motion: reduce)').matches,
            animationDuration: 0,
            animationDurationUpdate: 580,
            animationEasingUpdate: 'cubicInOut',
            aria: {enabled: true, label: {description: title}}
        },
        {notMerge: reset}
    );
    while (edit && job === revision && !chart.getZr().animation.isFinished()) {
        await new Promise(requestAnimationFrame);
    }
    if (job !== revision) return;
    const ready = await chart.whenHTMLTextReady(5000);
    if (job !== revision) return;
    const count = host.querySelectorAll('canvas [drawable]').length;
    $('mode').dataset.native = String(!!count);
    $('mode').textContent = count ? 'Live HTML · Canvas 2D' : 'Canvas text fallback';
    $('status').textContent =
        current === 'accessible'
            ? districts[selected] +
              ' selected · ' +
              (tick ? [175, 294, 218, 326, 241] : [208, 256, 190, 310, 223])[selected] +
              ' trips'
            : current === 'dashboard'
              ? ['Revenue', 'Orders', 'Customers'][metric] + ' · Last ' + days + ' days'
              : 'Direction: ' + direction.toUpperCase() + ' · 6 languages';
    $('notice').textContent = !ready
        ? 'The chart did not finish painting. Try again.'
        : !count
          ? 'Native controls require HTML-in-Canvas. This browser is showing the text fallback.'
          : '';
    save.disabled = !ready;
}
function navigate() {
    const hash = location.hash.slice(1);
    current = Object.prototype.hasOwnProperty.call(examples, hash) ? (hash as Scene) : 'dashboard';
    document.querySelectorAll('nav a').forEach((a) => {
        if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
    });
    tick = 0;
    css = false;
    showCode();
    void render(true);
}
chart.on('legendselectchanged', (e) => {
    comparison = (e as {selected: Record<string, boolean>}).selected.Previous;
});
$('save').onclick = async () => {
    const before = revision;
    if ((await chart.whenHTMLTextReady()) && revision === before) {
        const a = el('a');
        a.href = chart.getDataURL({type: 'png', pixelRatio: 2, backgroundColor: '#fff'});
        a.download = 'echarts-' + current + '.png';
        a.click();
    }
};
$('refresh').onclick = () => {
    tick = 1 - tick;
    void render(false, true);
};
$('styles').onclick = () => {
    css = !css;
    showCode();
};
$('copy').onclick = async () => {
    try {
        await navigator.clipboard.writeText(sourceFiles[css ? 'style.css' : 'demo.ts']);
        $('copy').textContent = 'Copied';
    } catch {
        getSelection()?.selectAllChildren($('code'));
        $('copy').textContent = 'Select & copy';
    }
};
$('source').addEventListener('toggle', showCode);
window.addEventListener('hashchange', navigate);
new ResizeObserver(() => {
    if (host.clientWidth !== chart.getWidth()) void render();
}).observe(host);
navigate();
