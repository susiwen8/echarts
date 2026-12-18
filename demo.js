const sourceFiles = {"demo.ts":"/*\n * Licensed to the Apache Software Foundation (ASF) under one\n * or more contributor license agreements.  See the NOTICE file\n * distributed with this work for additional information\n * regarding copyright ownership.  The ASF licenses this file\n * to you under the Apache License, Version 2.0 (the\n * \"License\"); you may not use this file except in compliance\n * with the License.  You may obtain a copy of the License at\n *\n *   http://www.apache.org/licenses/LICENSE-2.0\n *\n * Unless required by applicable law or agreed to in writing,\n * software distributed under the License is distributed on an\n * \"AS IS\" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY\n * KIND, either express or implied.  See the License for the\n * specific language governing permissions and limitations\n * under the License.\n */\n// The fork bundle exposes the ECharts API as a global.\ndeclare const echarts: typeof import('../../src/echarts.all');\ndeclare const sourceFiles: Record<string, string>;\nconst $ = (id: string) => document.getElementById(id)!;\nconst el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = '', cls = '') => {\n    const node = document.createElement(tag);\n    node.className = cls;\n    node.textContent = text;\n    return node;\n};\nconst supported =\n    'content' in HTMLCanvasElement.prototype &&\n    typeof (CanvasRenderingContext2D.prototype as any).drawElementImage === 'function';\nconst host = $('chart');\nconst chart = echarts.init(host, null, {renderer: 'canvas', devicePixelRatio: 2});\nconst ink = '#182f46',\n    green = '#08796e',\n    muted = '#607187';\nconst hiddenAxis = {show: false, type: 'value' as const};\nconst units = (v: number) => v.toLocaleString('en-US');\nconst gridLines = {lineStyle: {color: '#e9eef1', type: 'dashed' as const}};\nconst examples = {\n    dashboard: [\n        'Weekly store performance',\n        'Choose a metric or a date range inside the chart. Use the legend to toggle the comparison.'\n    ],\n    typography: [\n        'Airport departures',\n        'Switch text direction and compare the placement of numbers, parentheses and mixed writing systems.'\n    ],\n    accessible: [\n        'Bike trips by district',\n        'Tab through the bars. Use Enter to select a district, or use the browser’s Find command to locate a district.'\n    ]\n};\ntype Scene = keyof typeof examples;\nlet current: Scene = 'dashboard',\n    revision = 0,\n    tick = 0;\nlet metric = 0,\n    days = 14,\n    direction = 'auto',\n    selected = 1;\nlet comparison = true;\nconst compact = () => chart.getWidth() < 640;\nconst pad = () => (compact() ? 12 : 26);\n// Stable formatters let ZRender keep the focused control across setOption.\ntype Factory = (previous?: HTMLElement) => HTMLElement;\nfunction createWidget(id: string, factory: Factory) {\n    return {\n        factory,\n        format(_: unknown, previous?: HTMLElement) {\n            return widgets.get(id)!.factory(previous);\n        }\n    };\n}\nconst widgets = new Map<string, ReturnType<typeof createWidget>>();\nfunction widget(\n    id: string,\n    left: number,\n    top: number,\n    width: number,\n    height: number,\n    text: string,\n    factory: Factory\n) {\n    const entry = widgets.get(id) || createWidget(id, factory);\n    entry.factory = factory;\n    widgets.set(id, entry);\n    return {\n        type: 'html' as const,\n        id,\n        left,\n        top,\n        z: 8,\n        style: {text, width, height, fill: ink, font: '13px sans-serif'},\n        htmlFormatter: entry.format\n    };\n}\nfunction selector(\n    name: string,\n    choices: string[],\n    index: number,\n    change: (index: number) => void,\n    previous?: HTMLElement\n) {\n    if (previous) {\n        const select = previous.querySelector('select')!;\n        select.selectedIndex = index;\n        select.onchange = () => change(select.selectedIndex);\n        return previous;\n    }\n    const label = el('label', '', 'switch');\n    const select = el('select');\n    select.setAttribute('aria-label', name);\n    for (const v of choices) select.add(new Option(v, v));\n    select.selectedIndex = index;\n    select.onchange = () => change(select.selectedIndex);\n    label.append(select);\n    return label;\n}\n\n// Dashboard\nfunction dashboard() {\n    const w = chart.getWidth(),\n        p = pad(),\n        small = compact(),\n        gap = small ? 6 : 12;\n    const tile = Math.floor((w - 2 * p - 2 * gap) / 3);\n    const values = [\n        [38, 49, 43, 58, 52, 71, 64, 73, 56, 72, 83, 68, 81, 94],\n        [52, 38, 67, 59, 69, 53, 72, 62, 75, 70, 86, 93, 80, 84],\n        [54, 63, 56, 65, 74, 69, 79, 83, 62, 72, 61, 81, 77, 91]\n    ].map((row, i) => row.slice(-days).map((v, j) => (v + (tick ? ((j * 7) % 13) - 5 : 0)) * [128, 3, 1][i]));\n    const names = ['Revenue', 'Orders', 'Customers'];\n    const fmt = (n: number, i: number) => (i === 0 ? '$' : '') + units(n);\n    const cards = names.map((name, i) => {\n        const amount = fmt(\n            values[i].reduce((a, b) => a + b, 0),\n            i\n        );\n        return widget(\n            'metric' + i,\n            p + i * (tile + gap),\n            14,\n            tile,\n            small ? 72 : 92,\n            name + '\\n' + amount,\n            (previous) => {\n                const button = previous || el('button', name, 'metric');\n                button.setAttribute('aria-pressed', String(metric === i));\n                if (!previous) button.append(el('strong'));\n                button.querySelector('strong')!.textContent = amount;\n                button.onclick = () => {\n                    metric = i;\n                    void render(false, true);\n                };\n                return button;\n            }\n        );\n    });\n    const line = values[metric];\n    return {\n        graphic: {\n            elements: [\n                ...cards,\n                widget('date', p, small ? 99 : 123, 116, 36, days + ' days', (previous) =>\n                    selector(\n                        'Date range',\n                        ['Last 7 days', 'Last 14 days'],\n                        days === 7 ? 0 : 1,\n                        (index) => {\n                            days = index ? 14 : 7;\n                            void render(false, true);\n                        },\n                        previous\n                    )\n                )\n            ]\n        },\n        grid: {top: small ? 162 : 184, bottom: 42, left: small ? 55 : 80, right: p + 8},\n        legend: {\n            right: p - 6,\n            top: small ? 101 : 126,\n            data: ['Previous'],\n            selected: {Previous: comparison},\n            renderMode: 'html',\n            itemWidth: 20,\n            itemHeight: 9,\n            htmlFormatter: (v: {name: string; selected: boolean}) => {\n                const tag = el('span', v.name, 'series-key');\n                tag.dataset.off = String(!v.selected);\n                return tag;\n            }\n        },\n        tooltip: {trigger: 'axis', renderMode: 'richText', confine: true},\n        xAxis: {\n            type: 'category',\n            boundaryGap: false,\n            axisLine: {show: false},\n            axisTick: {show: false},\n            axisLabel: {color: muted, margin: 14, interval: small ? (days === 14 ? 3 : 1) : 0},\n            data: line.map((_, i) => 'May ' + (15 - days + i))\n        },\n        yAxis: {\n            type: 'value',\n            splitNumber: 4,\n            splitLine: gridLines,\n            axisLabel: {color: muted, formatter: (v: number) => (metric === 0 ? '$' + v / 1000 + 'k' : String(v))}\n        },\n        series: [\n            {\n                type: 'line',\n                id: 'previous',\n                name: 'Previous',\n                data: line.map((v, i) => Math.round(v * (0.8 + 0.11 * Math.cos(i)))),\n                color: '#8599b3',\n                smooth: 0.25,\n                showSymbol: false,\n                lineStyle: {type: 'dashed', width: 2}\n            },\n            {\n                type: 'line',\n                id: 'current',\n                name: names[metric],\n                data: line,\n                color: green,\n                smooth: 0.25,\n                symbol: 'circle',\n                symbolSize: 7,\n                lineStyle: {width: 3},\n                itemStyle: {borderColor: '#fff', borderWidth: 1.5},\n                areaStyle: {\n                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [\n                        {offset: 0, color: '#70d3ba'},\n                        {offset: 1, color: '#f7fcfb'}\n                    ])\n                }\n            }\n        ]\n    };\n}\n\n// Typography\nfunction typography() {\n    const rows = [\n        ['ar', 'القاهرة (CAI)', 'رحلات دولية', 86],\n        ['he', 'תל אביב (TLV)', 'טיסות יוצאות', 73],\n        ['zh', '上海浦东', '国际航班出发大厅', 65],\n        ['ja', '東京羽田', '国内線の出発案内', 54],\n        ['ko', '인천국제공항', '국제선 출발 안내', 47],\n        ['en', 'Lisbon (LIS)', 'Departures', 39]\n    ] as const;\n    const p = pad(),\n        small = compact(),\n        w = chart.getWidth();\n    const modes = ['auto', 'ltr', 'rtl'];\n    return {\n        graphic: {\n            elements: [\n                widget('direction', p, 12, 160, 36, 'Direction: ' + direction, (previous) =>\n                    selector(\n                        'Writing direction',\n                        ['Auto direction', 'Left to right', 'Right to left'],\n                        modes.indexOf(direction),\n                        (i) => {\n                            direction = modes[i];\n                            void render();\n                        },\n                        previous\n                    )\n                )\n            ]\n        },\n        grid: {top: 58, bottom: 18, left: small ? 112 : 195, right: small ? 8 : 32},\n        xAxis: {...hiddenAxis, max: 100},\n        yAxis: {\n            type: 'category',\n            inverse: true,\n            data: rows.map((r) => r[1]),\n            axisLine: {show: false},\n            axisTick: {show: false},\n            axisLabel: {\n                interval: 0,\n                margin: small ? 9 : 18,\n                renderMode: 'html',\n                htmlFormatter: (v: {index: number; text: string}) => {\n                    const city = el('div', v.text, 'city');\n                    city.lang = rows[v.index][0];\n                    city.dir = direction;\n                    city.style.unicodeBidi = 'isolate';\n                    city.append(\n                        el('small', city.lang.toUpperCase() + ' · ' + (v.index + 1).toString().padStart(2, '0'))\n                    );\n                    return city;\n                }\n            }\n        },\n        series: [\n            {\n                type: 'bar',\n                data: rows.map((r, i) => r[3] + (tick ? (i % 2 ? 7 : -4) : 0)),\n                barWidth: small ? 32 : 41,\n                itemStyle: {color: '#d5eee9', borderRadius: [0, 8, 8, 0]},\n                silent: true,\n                label: {\n                    show: true,\n                    position: 'insideLeft',\n                    distance: 5,\n                    renderMode: 'html',\n                    formatter: '{c}',\n                    color: ink,\n                    htmlFormatter: (v: {dataIndex: number; value: number}) => {\n                        const row = rows[v.dataIndex],\n                            card = el('div', '', 'ticket');\n                        card.style.width = (small ? Math.max(98, Math.min(134, w - 135)) : 170) + 'px';\n                        card.lang = row[0];\n                        card.dir = direction;\n                        card.append(el('span', row[2]), el('strong', String(v.value)));\n                        return card;\n                    }\n                }\n            }\n        ]\n    };\n}\n\n// Keyboard access\nconst districts = ['Alder', 'Willow', 'Cedar', 'Maple', 'Pine'];\ntype District = {name: string; dataIndex: number; value: number};\nfunction districtButton(p: District, previous?: HTMLElement) {\n    const button = previous || el('button', '', 'station');\n    button.replaceChildren(el('span', p.name), el('strong', units(p.value)));\n    button.dataset.index = String(p.dataIndex);\n    button.setAttribute('aria-label', p.name + ', ' + units(p.value) + ' trips');\n    button.setAttribute('aria-pressed', String(selected === p.dataIndex));\n    button.onclick = () => {\n        selected = p.dataIndex;\n        void render();\n    };\n    button.onkeydown = (e) => {\n        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {\n            e.preventDefault();\n            const next = (p.dataIndex + (e.key === 'ArrowRight' ? 1 : -1) + districts.length) % districts.length;\n            host.querySelector<HTMLElement>('canvas button[data-index=\"' + next + '\"]')?.focus();\n        }\n    };\n    return button;\n}\nfunction accessible() {\n    const w = chart.getWidth(),\n        small = compact(),\n        p = pad();\n    const counts = tick ? [175, 294, 218, 326, 241] : [208, 256, 190, 310, 223];\n    const total = counts.reduce((a, b) => a + b, 0);\n    const summary =\n        units(counts[selected]) + ' trips · ' + Math.round((100 * counts[selected]) / total) + '% of all trips';\n    return {\n        graphic: {\n            elements: [\n                widget('summary', p, 14, w - 2 * p, 48, districts[selected] + ' · ' + summary, () => {\n                    const note = el('div', '', 'explain');\n                    note.append(el('strong', districts[selected]), el('span', summary));\n                    return note;\n                })\n            ]\n        },\n        grid: {left: p, right: p, top: 128, bottom: 32},\n        xAxis: {\n            type: 'category',\n            data: districts,\n            axisLabel: {show: !supported},\n            axisTick: {show: false},\n            axisLine: {lineStyle: {color: '#dae4ee'}}\n        },\n        yAxis: {type: 'value', max: 360, splitNumber: 4, splitLine: gridLines, axisLabel: {show: false}},\n        series: [\n            {\n                type: 'bar',\n                barWidth: small ? '56%' : '45%',\n                id: 'trips',\n                data: counts.map((value, i) => ({\n                    id: districts[i],\n                    name: districts[i],\n                    value,\n                    itemStyle: {color: i === selected ? green : '#a9d9d0', borderRadius: [8, 8, 0, 0]}\n                })),\n                label: {\n                    show: true,\n                    position: 'top',\n                    distance: 9,\n                    width: Math.min(122, Math.floor((w - 2 * p) / 5) - 4),\n                    height: small ? 51 : 58,\n                    renderMode: 'html',\n                    formatter: '{c}',\n                    htmlFormatter: districtButton,\n                    htmlKey: (p: District) => p.name\n                }\n            }\n        ]\n    };\n}\n\n// Host and export\nlet css = false;\nfunction showCode() {\n    const text = sourceFiles['demo.ts'];\n    const markers = ['// Dashboard', '// Typography', '// Keyboard access'];\n    const index = Object.keys(examples).indexOf(current);\n    $('code').textContent = css ? sourceFiles['style.css'] : text;\n    $('file').textContent = css ? 'style.css' : 'demo.ts · ' + examples[current][0];\n    $('styles').textContent = css ? 'TypeScript' : 'CSS';\n    $('copy').textContent = 'Copy';\n    const pre = $('code').parentElement!;\n    const lines = text.slice(0, text.indexOf(markers[index])).split('\\n').length - 1;\n    pre.scrollTop = css ? 0 : lines * parseFloat(getComputedStyle(pre).lineHeight);\n}\nasync function render(reset = false, edit = false) {\n    const job = ++revision;\n    const save = $('save') as HTMLButtonElement;\n    save.disabled = true;\n    const [title, hint] = examples[current];\n    $('title').textContent = title;\n    $('hint').textContent = hint;\n    $('refresh').textContent = tick ? 'Reset data' : 'Update data';\n    host.style.height = (current === 'typography' ? 490 : compact() ? 390 : 430) + 'px';\n    if (chart.getWidth() !== host.clientWidth || chart.getHeight() !== host.clientHeight) chart.resize();\n    const option = {dashboard, typography, accessible}[current]();\n    chart.setOption(\n        {\n            ...option,\n            animation: edit && !matchMedia('(prefers-reduced-motion: reduce)').matches,\n            animationDuration: 0,\n            animationDurationUpdate: 580,\n            animationEasingUpdate: 'cubicInOut',\n            aria: {enabled: true, label: {description: title}}\n        },\n        {notMerge: reset}\n    );\n    while (edit && job === revision && !chart.getZr().animation.isFinished()) {\n        await new Promise(requestAnimationFrame);\n    }\n    if (job !== revision) return;\n    const ready = await chart.whenHTMLTextReady(5000);\n    if (job !== revision) return;\n    const count = host.querySelectorAll('canvas [drawable]').length;\n    $('mode').dataset.native = String(!!count);\n    $('mode').textContent = count ? 'Live HTML · Canvas 2D' : 'Canvas text fallback';\n    $('status').textContent =\n        current === 'accessible'\n            ? districts[selected] +\n              ' selected · ' +\n              (tick ? [175, 294, 218, 326, 241] : [208, 256, 190, 310, 223])[selected] +\n              ' trips'\n            : current === 'dashboard'\n              ? ['Revenue', 'Orders', 'Customers'][metric] + ' · Last ' + days + ' days'\n              : 'Direction: ' + direction.toUpperCase() + ' · 6 languages';\n    $('notice').textContent = !ready\n        ? 'The chart did not finish painting. Try again.'\n        : !count\n          ? 'Native controls require HTML-in-Canvas. This browser is showing the text fallback.'\n          : '';\n    save.disabled = !ready;\n}\nfunction navigate() {\n    const hash = location.hash.slice(1);\n    current = Object.prototype.hasOwnProperty.call(examples, hash) ? (hash as Scene) : 'dashboard';\n    document.querySelectorAll('nav a').forEach((a) => {\n        if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'page');\n        else a.removeAttribute('aria-current');\n    });\n    tick = 0;\n    css = false;\n    showCode();\n    void render(true);\n}\nchart.on('legendselectchanged', (e) => {\n    comparison = (e as {selected: Record<string, boolean>}).selected.Previous;\n});\n$('save').onclick = async () => {\n    const before = revision;\n    if ((await chart.whenHTMLTextReady()) && revision === before) {\n        const a = el('a');\n        a.href = chart.getDataURL({type: 'png', pixelRatio: 2, backgroundColor: '#fff'});\n        a.download = 'echarts-' + current + '.png';\n        a.click();\n    }\n};\n$('refresh').onclick = () => {\n    tick = 1 - tick;\n    void render(false, true);\n};\n$('styles').onclick = () => {\n    css = !css;\n    showCode();\n};\n$('copy').onclick = async () => {\n    try {\n        await navigator.clipboard.writeText(sourceFiles[css ? 'style.css' : 'demo.ts']);\n        $('copy').textContent = 'Copied';\n    } catch {\n        getSelection()?.selectAllChildren($('code'));\n        $('copy').textContent = 'Select & copy';\n    }\n};\n$('source').addEventListener('toggle', showCode);\nwindow.addEventListener('hashchange', navigate);\nnew ResizeObserver(() => {\n    if (host.clientWidth !== chart.getWidth()) void render();\n}).observe(host);\nnavigate();\n","style.css":"/*\n* Licensed to the Apache Software Foundation (ASF) under one\n* or more contributor license agreements.  See the NOTICE file\n* distributed with this work for additional information\n* regarding copyright ownership.  The ASF licenses this file\n* to you under the Apache License, Version 2.0 (the\n* \"License\"); you may not use this file except in compliance\n* with the License.  You may obtain a copy of the License at\n*\n*   http://www.apache.org/licenses/LICENSE-2.0\n*\n* Unless required by applicable law or agreed to in writing,\n* software distributed under the License is distributed on an\n* \"AS IS\" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY\n* KIND, either express or implied.  See the License for the\n* specific language governing permissions and limitations\n* under the License.\n*/\n@font-face {\n    font-family: 'IBM Plex Mono';\n    font-style: normal;\n    font-weight: 600;\n    font-display: swap;\n    src: url('./ibm-plex-mono-latin-600-normal.woff2') format('woff2');\n}\n#chart [drawable] .city small,\n#chart [drawable] .ticket strong {\n    font-family: 'IBM Plex Mono', monospace;\n    font-weight: 600;\n}\n* {\n    box-sizing: border-box;\n}\n:root {\n    --ink: #162c41;\n    --dim: #526479;\n    --rule: #dfe5ea;\n    --brand: #08665d;\n    --mint: #d9f4ed;\n    font:\n        15px/1.5 -apple-system,\n        BlinkMacSystemFont,\n        'Segoe UI',\n        sans-serif;\n    color: var(--ink);\n    background: #f5f7f9;\n}\nbody,\nh1,\nh2,\np {\n    margin: 0;\n}\na {\n    color: var(--brand);\n    text-underline-offset: 4px;\n}\nheader {\n    background: white;\n    border-bottom: 1px solid var(--rule);\n}\n.container {\n    width: min(1060px, 93%);\n    margin: auto;\n}\n.row,\n.brand,\nbutton,\nnav,\n.switch,\n.series-key,\n.station {\n    display: flex;\n    align-items: center;\n}\n.row {\n    justify-content: space-between;\n    gap: 12px;\n    flex-wrap: wrap;\n}\nheader .row {\n    min-height: 64px;\n    padding: 10px 0;\n}\n.brand {\n    font-size: 18px;\n    font-weight: 720;\n    gap: 8px;\n    letter-spacing: -0.04em;\n}\n.brand span {\n    font-weight: 450;\n    color: var(--dim);\n}\n#mode {\n    color: var(--brand);\n    font-size: 13px;\n    font-weight: 600;\n}\n#mode:before {\n    content: '';\n    display: inline-block;\n    width: 8px;\n    height: 8px;\n    background: currentColor;\n    border-radius: 50%;\n    margin-right: 7px;\n}\n#mode[data-native='false'] {\n    color: #9c4c0b;\n}\n.intro {\n    margin: 32px 0 18px;\n}\nh1 {\n    font-size: clamp(30px, 4vw, 43px);\n    line-height: 1.16;\n    letter-spacing: -0.05em;\n}\np,\nfooter,\n#status {\n    color: var(--dim);\n}\n.intro p {\n    margin-top: 6px;\n}\nnav {\n    gap: 28px;\n    line-height: 2.9;\n}\nnav a {\n    color: var(--dim);\n    text-decoration: none;\n    font-weight: 590;\n    border-bottom: 3px solid transparent;\n}\nnav a[aria-current] {\n    color: var(--brand);\n    border-color: var(--brand);\n}\nsection,\ndetails {\n    border: 1px solid var(--rule);\n    border-radius: 14px;\n    background: #fff;\n    margin-top: 14px;\n    box-shadow: 0 4px 16px #263e5810;\n}\n.caption,\n.bottom,\nsummary,\n.sourcebar {\n    padding: 16px 24px;\n}\nh2 {\n    font-size: 21px;\n    letter-spacing: -0.035em;\n}\n.caption p {\n    font-size: 14px;\n    margin-top: 3px;\n    max-width: 730px;\n}\n.caption {\n    border-bottom: 1px solid var(--rule);\n}\n.bottom {\n    border-top: 1px solid var(--rule);\n    font-size: 13px;\n    padding-block: 12px;\n}\n#status,\n.caption > div {\n    flex: 1;\n    min-width: min(100%, 220px);\n}\nbutton,\nselect {\n    line-height: 1.4;\n    font-family: inherit;\n    font-size: 13px;\n    font-weight: 600;\n    color: var(--ink);\n    background: white;\n    border: 1px solid #c8d2db;\n    border-radius: 8px;\n    cursor: pointer;\n    padding: 8px 12px;\n    gap: 6px;\n}\nbutton:hover,\nselect:hover {\n    background: #eff6f6;\n}\nbutton:disabled {\n    opacity: 0.5;\n    cursor: wait;\n}\nbutton:focus-visible,\nselect:focus-visible,\nsummary:focus-visible,\na:focus-visible {\n    outline: 3px solid #1c63dc;\n    outline-offset: 2px;\n}\ninput {\n    accent-color: var(--brand);\n}\n#save {\n    background: var(--ink);\n    color: white;\n    border: 1px solid var(--ink);\n}\n#save:hover {\n    background: #285672;\n}\n#notice:not(:empty) {\n    margin-top: 10px;\n    color: #92470a;\n}\nsummary {\n    cursor: pointer;\n    font-weight: 600;\n}\n.sourcebar {\n    border-top: 1px solid var(--rule);\n    font: 13px monospace;\n}\n.sourcebar button {\n    display: inline-block;\n}\npre {\n    font:\n        13px/1.6 ui-monospace,\n        monospace;\n    margin: 0;\n    max-height: 480px;\n    overflow: auto;\n    color: #d6f8ee;\n    background: #13283c;\n    border-radius: 0 0 13px 13px;\n    padding: 22px;\n}\nfooter {\n    margin: 18px 0 35px;\n    font-size: 13px;\n}\n#chart {\n    height: 430px;\n    position: relative;\n    isolation: isolate;\n}\n#chart canvas[content='drawable'] {\n    user-select: text !important;\n}\n#chart canvas [drawable] {\n    user-select: text;\n}\n#chart [drawable] button:focus-visible,\n#chart [drawable] select:focus-visible {\n    outline-offset: -4px;\n}\n#chart [drawable] * {\n    font-family: inherit;\n}\n.metric {\n    display: grid;\n    align-content: space-between;\n    justify-items: start;\n    padding: 13px 16px;\n    background: #f5f7fa;\n    border: 1px solid transparent;\n    color: var(--dim);\n    font-size: 13px;\n    gap: 0;\n}\n.metric strong {\n    font-size: 27px;\n    color: var(--ink);\n    letter-spacing: -0.04em;\n    font-variant-numeric: tabular-nums;\n}\n.metric[aria-pressed='true'] {\n    background: #e3f6ef;\n    border-color: #118576;\n    color: #16574d;\n}\n.metric[aria-pressed='true'] strong {\n    color: #085f53;\n}\n.metric:hover {\n    border-color: #118576;\n}\n.switch {\n    gap: 10px;\n    color: var(--dim);\n    font-size: 13px;\n    font-weight: 540;\n}\n.switch:focus-within {\n    box-shadow: inset 0 0 0 2px #1c63dc;\n    border-radius: 5px;\n}\n.series-key {\n    font-size: 12px;\n    gap: 6px;\n    color: var(--ink);\n    font-weight: 620;\n}\n.series-key i {\n    width: 9px;\n    height: 9px;\n    background: #09867b;\n    border-radius: 50%;\n}\n.series-key[data-off='true'] {\n    text-decoration: line-through;\n    color: #617082;\n}\n.city {\n    display: grid;\n    gap: 1px;\n    font-weight: 650;\n    font-size: 16px;\n    line-height: 1.25;\n    text-align: end;\n    color: #1e334d;\n    unicode-bidi: plaintext;\n}\n.city small {\n    font-size: 11px;\n    font-weight: 500;\n    color: #586a7e;\n    letter-spacing: 0.03em;\n    direction: ltr;\n    text-align: right;\n}\n.ticket strong {\n    flex: none;\n    white-space: nowrap;\n    font-variant-numeric: tabular-nums;\n    font-size: 15px;\n    color: var(--brand);\n}\n.ticket:lang(zh) span,\n.ticket:lang(ja) span {\n    max-width: 5em;\n    line-break: strict;\n}\n.ticket {\n    padding: 7px 11px;\n    font-size: 13px;\n    border: 1px solid #d5e1ed;\n    border-radius: 8px;\n    background: #fff;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 9px;\n    line-height: 1.3;\n    overflow-wrap: anywhere;\n}\n\n.station {\n    width: 100%;\n    height: 100%;\n    flex-direction: column;\n    justify-content: center;\n    gap: 0;\n    background: #fff;\n    border-color: #9fb9c4;\n    padding: 0;\n}\n.station[aria-pressed='true'] {\n    color: white;\n    background: #075f57;\n    border-color: #075f57;\n}\n.station:focus-visible {\n    outline-color: #2459ff !important;\n    box-shadow: inset 0 0 0 5px #fff;\n}\n.station strong {\n    font-size: 18px;\n    font-variant-numeric: tabular-nums;\n}\n.explain {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 11px 15px;\n    color: #264961;\n    background: #f1f6fa;\n    border-radius: 7px;\n    font-size: 14px;\n}\n.explain strong {\n    color: var(--brand);\n}\n@media (max-width: 680px) {\n    .intro {\n        margin: 21px 0 12px;\n    }\n    .intro p {\n        font-size: 14px;\n    }\n    nav {\n        gap: 0;\n        justify-content: space-between;\n        font-size: 13px;\n    }\n    .caption,\n    .bottom,\n    summary,\n    .sourcebar {\n        padding: 13px;\n    }\n    .caption p {\n        font-size: 13px;\n    }\n    .caption {\n        gap: 8px;\n    }\n    button,\n    select {\n        padding: 7px 8px;\n    }\n    .metric {\n        padding: 9px 6px;\n        font-size: 11px;\n    }\n    .metric strong {\n        font-size: 19px;\n    }\n    .city {\n        font-size: 14px;\n    }\n    .ticket {\n        font-size: 12px;\n        padding: 5px 7px;\n        gap: 4px;\n    }\n    .station {\n        font-size: 11px;\n    }\n    .station strong {\n        font-size: 15px;\n    }\n    .explain,\n    .switch {\n        font-size: 12px;\n    }\n    .brand {\n        font-size: 16px;\n    }\n    #mode {\n        font-size: 11px;\n    }\n}\n@media (prefers-reduced-motion: no-preference) {\n    .metric,\n    .station {\n        transition: background-color 0.15s;\n    }\n}\n"};
(() => {
  // native-html-text/showcase/demo.ts
  var $ = (id) => document.getElementById(id);
  var el = (tag, text = "", cls = "") => {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  };
  var supported = "content" in HTMLCanvasElement.prototype && typeof CanvasRenderingContext2D.prototype.drawElementImage === "function";
  var host = $("chart");
  var chart = echarts.init(host, null, { renderer: "canvas", devicePixelRatio: 2 });
  var ink = "#182f46";
  var green = "#08796e";
  var muted = "#607187";
  var hiddenAxis = { show: false, type: "value" };
  var units = (v) => v.toLocaleString("en-US");
  var gridLines = { lineStyle: { color: "#e9eef1", type: "dashed" } };
  var examples = {
    dashboard: [
      "Weekly store performance",
      "Choose a metric or a date range inside the chart. Use the legend to toggle the comparison."
    ],
    typography: [
      "Airport departures",
      "Switch text direction and compare the placement of numbers, parentheses and mixed writing systems."
    ],
    accessible: [
      "Bike trips by district",
      "Tab through the bars. Use Enter to select a district, or use the browser\u2019s Find command to locate a district."
    ]
  };
  var current = "dashboard";
  var revision = 0;
  var tick = 0;
  var metric = 0;
  var days = 14;
  var direction = "auto";
  var selected = 1;
  var comparison = true;
  var compact = () => chart.getWidth() < 640;
  var pad = () => compact() ? 12 : 26;
  function createWidget(id, factory) {
    return {
      factory,
      format(_, previous) {
        return widgets.get(id).factory(previous);
      }
    };
  }
  var widgets = /* @__PURE__ */ new Map();
  function widget(id, left, top, width, height, text, factory) {
    const entry = widgets.get(id) || createWidget(id, factory);
    entry.factory = factory;
    widgets.set(id, entry);
    return {
      type: "html",
      id,
      left,
      top,
      z: 8,
      style: { text, width, height, fill: ink, font: "13px sans-serif" },
      htmlFormatter: entry.format
    };
  }
  function selector(name, choices, index, change, previous) {
    if (previous) {
      const select2 = previous.querySelector("select");
      select2.selectedIndex = index;
      select2.onchange = () => change(select2.selectedIndex);
      return previous;
    }
    const label = el("label", "", "switch");
    const select = el("select");
    select.setAttribute("aria-label", name);
    for (const v of choices) select.add(new Option(v, v));
    select.selectedIndex = index;
    select.onchange = () => change(select.selectedIndex);
    label.append(select);
    return label;
  }
  function dashboard() {
    const w = chart.getWidth(), p = pad(), small = compact(), gap = small ? 6 : 12;
    const tile = Math.floor((w - 2 * p - 2 * gap) / 3);
    const values = [
      [38, 49, 43, 58, 52, 71, 64, 73, 56, 72, 83, 68, 81, 94],
      [52, 38, 67, 59, 69, 53, 72, 62, 75, 70, 86, 93, 80, 84],
      [54, 63, 56, 65, 74, 69, 79, 83, 62, 72, 61, 81, 77, 91]
    ].map((row, i) => row.slice(-days).map((v, j) => (v + (tick ? j * 7 % 13 - 5 : 0)) * [128, 3, 1][i]));
    const names = ["Revenue", "Orders", "Customers"];
    const fmt = (n, i) => (i === 0 ? "$" : "") + units(n);
    const cards = names.map((name, i) => {
      const amount = fmt(
        values[i].reduce((a, b) => a + b, 0),
        i
      );
      return widget(
        "metric" + i,
        p + i * (tile + gap),
        14,
        tile,
        small ? 72 : 92,
        name + "\n" + amount,
        (previous) => {
          const button = previous || el("button", name, "metric");
          button.setAttribute("aria-pressed", String(metric === i));
          if (!previous) button.append(el("strong"));
          button.querySelector("strong").textContent = amount;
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
          widget(
            "date",
            p,
            small ? 99 : 123,
            116,
            36,
            days + " days",
            (previous) => selector(
              "Date range",
              ["Last 7 days", "Last 14 days"],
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
      grid: { top: small ? 162 : 184, bottom: 42, left: small ? 55 : 80, right: p + 8 },
      legend: {
        right: p - 6,
        top: small ? 101 : 126,
        data: ["Previous"],
        selected: { Previous: comparison },
        renderMode: "html",
        itemWidth: 20,
        itemHeight: 9,
        htmlFormatter: (v) => {
          const tag = el("span", v.name, "series-key");
          tag.dataset.off = String(!v.selected);
          return tag;
        }
      },
      tooltip: { trigger: "axis", renderMode: "richText", confine: true },
      xAxis: {
        type: "category",
        boundaryGap: false,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: muted, margin: 14, interval: small ? days === 14 ? 3 : 1 : 0 },
        data: line.map((_, i) => "May " + (15 - days + i))
      },
      yAxis: {
        type: "value",
        splitNumber: 4,
        splitLine: gridLines,
        axisLabel: { color: muted, formatter: (v) => metric === 0 ? "$" + v / 1e3 + "k" : String(v) }
      },
      series: [
        {
          type: "line",
          id: "previous",
          name: "Previous",
          data: line.map((v, i) => Math.round(v * (0.8 + 0.11 * Math.cos(i)))),
          color: "#8599b3",
          smooth: 0.25,
          showSymbol: false,
          lineStyle: { type: "dashed", width: 2 }
        },
        {
          type: "line",
          id: "current",
          name: names[metric],
          data: line,
          color: green,
          smooth: 0.25,
          symbol: "circle",
          symbolSize: 7,
          lineStyle: { width: 3 },
          itemStyle: { borderColor: "#fff", borderWidth: 1.5 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "#70d3ba" },
              { offset: 1, color: "#f7fcfb" }
            ])
          }
        }
      ]
    };
  }
  function typography() {
    const rows = [
      ["ar", "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 (CAI)", "\u0631\u062D\u0644\u0627\u062A \u062F\u0648\u0644\u064A\u0629", 86],
      ["he", "\u05EA\u05DC \u05D0\u05D1\u05D9\u05D1 (TLV)", "\u05D8\u05D9\u05E1\u05D5\u05EA \u05D9\u05D5\u05E6\u05D0\u05D5\u05EA", 73],
      ["zh", "\u4E0A\u6D77\u6D66\u4E1C", "\u56FD\u9645\u822A\u73ED\u51FA\u53D1\u5927\u5385", 65],
      ["ja", "\u6771\u4EAC\u7FBD\u7530", "\u56FD\u5185\u7DDA\u306E\u51FA\u767A\u6848\u5185", 54],
      ["ko", "\uC778\uCC9C\uAD6D\uC81C\uACF5\uD56D", "\uAD6D\uC81C\uC120 \uCD9C\uBC1C \uC548\uB0B4", 47],
      ["en", "Lisbon (LIS)", "Departures", 39]
    ];
    const p = pad(), small = compact(), w = chart.getWidth();
    const modes = ["auto", "ltr", "rtl"];
    return {
      graphic: {
        elements: [
          widget(
            "direction",
            p,
            12,
            160,
            36,
            "Direction: " + direction,
            (previous) => selector(
              "Writing direction",
              ["Auto direction", "Left to right", "Right to left"],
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
      grid: { top: 58, bottom: 18, left: small ? 112 : 195, right: small ? 8 : 32 },
      xAxis: { ...hiddenAxis, max: 100 },
      yAxis: {
        type: "category",
        inverse: true,
        data: rows.map((r) => r[1]),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          interval: 0,
          margin: small ? 9 : 18,
          renderMode: "html",
          htmlFormatter: (v) => {
            const city = el("div", v.text, "city");
            city.lang = rows[v.index][0];
            city.dir = direction;
            city.style.unicodeBidi = "isolate";
            city.append(
              el("small", city.lang.toUpperCase() + " \xB7 " + (v.index + 1).toString().padStart(2, "0"))
            );
            return city;
          }
        }
      },
      series: [
        {
          type: "bar",
          data: rows.map((r, i) => r[3] + (tick ? i % 2 ? 7 : -4 : 0)),
          barWidth: small ? 32 : 41,
          itemStyle: { color: "#d5eee9", borderRadius: [0, 8, 8, 0] },
          silent: true,
          label: {
            show: true,
            position: "insideLeft",
            distance: 5,
            renderMode: "html",
            formatter: "{c}",
            color: ink,
            htmlFormatter: (v) => {
              const row = rows[v.dataIndex], card = el("div", "", "ticket");
              card.style.width = (small ? Math.max(98, Math.min(134, w - 135)) : 170) + "px";
              card.lang = row[0];
              card.dir = direction;
              card.append(el("span", row[2]), el("strong", String(v.value)));
              return card;
            }
          }
        }
      ]
    };
  }
  var districts = ["Alder", "Willow", "Cedar", "Maple", "Pine"];
  function districtButton(p, previous) {
    const button = previous || el("button", "", "station");
    button.replaceChildren(el("span", p.name), el("strong", units(p.value)));
    button.dataset.index = String(p.dataIndex);
    button.setAttribute("aria-label", p.name + ", " + units(p.value) + " trips");
    button.setAttribute("aria-pressed", String(selected === p.dataIndex));
    button.onclick = () => {
      selected = p.dataIndex;
      void render();
    };
    button.onkeydown = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const next = (p.dataIndex + (e.key === "ArrowRight" ? 1 : -1) + districts.length) % districts.length;
        host.querySelector('canvas button[data-index="' + next + '"]')?.focus();
      }
    };
    return button;
  }
  function accessible() {
    const w = chart.getWidth(), small = compact(), p = pad();
    const counts = tick ? [175, 294, 218, 326, 241] : [208, 256, 190, 310, 223];
    const total = counts.reduce((a, b) => a + b, 0);
    const summary = units(counts[selected]) + " trips \xB7 " + Math.round(100 * counts[selected] / total) + "% of all trips";
    return {
      graphic: {
        elements: [
          widget("summary", p, 14, w - 2 * p, 48, districts[selected] + " \xB7 " + summary, () => {
            const note = el("div", "", "explain");
            note.append(el("strong", districts[selected]), el("span", summary));
            return note;
          })
        ]
      },
      grid: { left: p, right: p, top: 128, bottom: 32 },
      xAxis: {
        type: "category",
        data: districts,
        axisLabel: { show: !supported },
        axisTick: { show: false },
        axisLine: { lineStyle: { color: "#dae4ee" } }
      },
      yAxis: { type: "value", max: 360, splitNumber: 4, splitLine: gridLines, axisLabel: { show: false } },
      series: [
        {
          type: "bar",
          barWidth: small ? "56%" : "45%",
          id: "trips",
          data: counts.map((value, i) => ({
            id: districts[i],
            name: districts[i],
            value,
            itemStyle: { color: i === selected ? green : "#a9d9d0", borderRadius: [8, 8, 0, 0] }
          })),
          label: {
            show: true,
            position: "top",
            distance: 9,
            width: Math.min(122, Math.floor((w - 2 * p) / 5) - 4),
            height: small ? 51 : 58,
            renderMode: "html",
            formatter: "{c}",
            htmlFormatter: districtButton,
            htmlKey: (p2) => p2.name
          }
        }
      ]
    };
  }
  var css = false;
  function showCode() {
    const text = sourceFiles["demo.ts"];
    const markers = ["// Dashboard", "// Typography", "// Keyboard access"];
    const index = Object.keys(examples).indexOf(current);
    $("code").textContent = css ? sourceFiles["style.css"] : text;
    $("file").textContent = css ? "style.css" : "demo.ts \xB7 " + examples[current][0];
    $("styles").textContent = css ? "TypeScript" : "CSS";
    $("copy").textContent = "Copy";
    const pre = $("code").parentElement;
    const lines = text.slice(0, text.indexOf(markers[index])).split("\n").length - 1;
    pre.scrollTop = css ? 0 : lines * parseFloat(getComputedStyle(pre).lineHeight);
  }
  async function render(reset = false, edit = false) {
    const job = ++revision;
    const save = $("save");
    save.disabled = true;
    const [title, hint] = examples[current];
    $("title").textContent = title;
    $("hint").textContent = hint;
    $("refresh").textContent = tick ? "Reset data" : "Update data";
    host.style.height = (current === "typography" ? 490 : compact() ? 390 : 430) + "px";
    if (chart.getWidth() !== host.clientWidth || chart.getHeight() !== host.clientHeight) chart.resize();
    const option = { dashboard, typography, accessible }[current]();
    chart.setOption(
      {
        ...option,
        animation: edit && !matchMedia("(prefers-reduced-motion: reduce)").matches,
        animationDuration: 0,
        animationDurationUpdate: 580,
        animationEasingUpdate: "cubicInOut",
        aria: { enabled: true, label: { description: title } }
      },
      { notMerge: reset }
    );
    while (edit && job === revision && !chart.getZr().animation.isFinished()) {
      await new Promise(requestAnimationFrame);
    }
    if (job !== revision) return;
    const ready = await chart.whenHTMLTextReady(5e3);
    if (job !== revision) return;
    const count = host.querySelectorAll("canvas [drawable]").length;
    $("mode").dataset.native = String(!!count);
    $("mode").textContent = count ? "Live HTML \xB7 Canvas 2D" : "Canvas text fallback";
    $("status").textContent = current === "accessible" ? districts[selected] + " selected \xB7 " + (tick ? [175, 294, 218, 326, 241] : [208, 256, 190, 310, 223])[selected] + " trips" : current === "dashboard" ? ["Revenue", "Orders", "Customers"][metric] + " \xB7 Last " + days + " days" : "Direction: " + direction.toUpperCase() + " \xB7 6 languages";
    $("notice").textContent = !ready ? "The chart did not finish painting. Try again." : !count ? "Native controls require HTML-in-Canvas. This browser is showing the text fallback." : "";
    save.disabled = !ready;
  }
  function navigate() {
    const hash = location.hash.slice(1);
    current = Object.prototype.hasOwnProperty.call(examples, hash) ? hash : "dashboard";
    document.querySelectorAll("nav a").forEach((a) => {
      if (a.getAttribute("href") === "#" + current) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    tick = 0;
    css = false;
    showCode();
    void render(true);
  }
  chart.on("legendselectchanged", (e) => {
    comparison = e.selected.Previous;
  });
  $("save").onclick = async () => {
    const before = revision;
    if (await chart.whenHTMLTextReady() && revision === before) {
      const a = el("a");
      a.href = chart.getDataURL({ type: "png", pixelRatio: 2, backgroundColor: "#fff" });
      a.download = "echarts-" + current + ".png";
      a.click();
    }
  };
  $("refresh").onclick = () => {
    tick = 1 - tick;
    void render(false, true);
  };
  $("styles").onclick = () => {
    css = !css;
    showCode();
  };
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(sourceFiles[css ? "style.css" : "demo.ts"]);
      $("copy").textContent = "Copied";
    } catch {
      getSelection()?.selectAllChildren($("code"));
      $("copy").textContent = "Select & copy";
    }
  };
  $("source").addEventListener("toggle", showCode);
  window.addEventListener("hashchange", navigate);
  new ResizeObserver(() => {
    if (host.clientWidth !== chart.getWidth()) void render();
  }).observe(host);
  navigate();
})();
