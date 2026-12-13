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

function makeButton(p) {
    const button = document.createElement('button');
    button.textContent = String(p.name || 'Value') + ' ' + String(p.value);
    button.style.cssText = 'width:80px;height:28px;color:white;background:#145183;border:0';
    return button;
}
const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
const visibleLeaves = chart =>
    chart
        .getZr()
        .storage.getDisplayList()
        .filter(el => el.type === 'html-text' && !el.invisible && !el.ignore);
const nativeLabel = {show: true, renderMode: 'html', formatter: '{c}', htmlFormatter: makeButton};
const bars = data => ({
    animation: false,
    xAxis: {type: 'category', data: ['A', 'B']},
    yAxis: {max: 100},
    series: [{type: 'bar', data, label: {...nativeLabel, position: 'top'}}]
});

async function seriesRegression(root) {
    const chart = echarts.init(root, null, {devicePixelRatio: 2, useDirtyRect: true});
    try {
        chart.setOption({
            animation: false,
            xAxis: {max: 10},
            yAxis: {max: 10},
            series: [
                {
                    type: 'scatter',
                    data: [
                        [3, 5],
                        [3, 5],
                        [8, 7]
                    ],
                    label: nativeLabel,
                    labelLayout: {hideOverlap: true}
                }
            ]
        });
        check(
            (await chart.whenHTMLTextReady()) &&
                visibleLeaves(chart).length === 2 &&
                root.querySelectorAll('[drawable]').length === 2,
            'scatter hides overlapping DOM labels'
        );
        chart.setOption(
            {
                animation: false,
                series: [
                    {
                        type: 'pie',
                        radius: 90,
                        label: {...nativeLabel, position: 'outside'},
                        labelLine: {show: true, length: 15, length2: 20},
                        data: [
                            {name: 'A', value: 40},
                            {name: 'B', value: 60}
                        ]
                    }
                ]
            },
            true
        );
        check(await chart.whenHTMLTextReady(), 'pie drawing settled');
        const sectors = chart
            .getZr()
            .storage.getDisplayList()
            .filter(el => el.type === 'sector');
        check(
            sectors.length === 2 &&
                sectors.every(sector => {
                    const points = sector.getTextGuideLine().shape.points;
                    const [x, y] = points[points.length - 1];
                    const dom = sector.getTextContent().style.html.getBoundingClientRect();
                    const base = root.getBoundingClientRect();
                    return (
                        points.length === 3 &&
                        Math.min(Math.abs(x + base.x - dom.left), Math.abs(x + base.x - dom.right)) <= 8 &&
                        y + base.y >= dom.top - 1 &&
                        y + base.y <= dom.bottom + 1
                    );
                }),
            'leader lines terminate beside the correct DOM labels'
        );
        chart.setOption(bars([20, 70]), true);
        check(await chart.whenHTMLTextReady(), 'initial bar frame');
        const oldButtons = Array.from(root.querySelectorAll('button'));
        for (let i = 0; i < 30; i++) chart.setOption({series: [{data: [i + 10, i + 20]}]});
        check(
            (await chart.whenHTMLTextReady()) &&
                oldButtons.every(el => !el.isConnected) &&
                root.querySelectorAll('button').length === 2 &&
                visibleLeaves(chart)
                    .map(el => el.style.html.textContent)
                    .join() === 'A 39,B 49',
            '30 synchronous setOption calls keep only the final data'
        );
        const oldX = visibleLeaves(chart)[1].style.html.getBoundingClientRect().left;
        chart.resize({width: 540, height: 320});
        check(
            (await chart.whenHTMLTextReady()) &&
                visibleLeaves(chart)[1].style.html.getBoundingClientRect().left < oldX,
            'resize follows axes'
        );
        const initial = {
            ...bars([15, 25]),
            animation: true,
            animationDuration: 0,
            animationDurationUpdate: 300,
            animationEasingUpdate: 'linear'
        };
        chart.setOption(initial, true);
        check(await chart.whenHTMLTextReady(), 'before update animation');
        const top = () => visibleLeaves(chart)[0].style.html.getBoundingClientRect().top;
        const before = top();
        chart.setOption({series: [{data: [75, 30]}]});
        const samples = [];
        const deadline = performance.now() + 4000;
        do {
            await nextFrame();
            samples.push(top());
        } while (!chart.getZr().animation.isFinished() && performance.now() < deadline);
        check(
            (await chart.whenHTMLTextReady()) &&
                chart.getZr().animation.isFinished() &&
                top() < before - 30 &&
                samples.some(y => y > top() + 1 && y < before - 1) &&
                visibleLeaves(chart)[0].style.html.textContent === 'A 75',
            'animated bar update reaches final label position'
        );
    } finally {
        chart.dispose();
    }
}

async function lifecycle(root, cycles = 25) {
    const refs = [];
    for (let i = 0; i < cycles; i++) {
        const htmlText = i % 3 ? {cache: i % 3 === 1 ? 'layer' : 'bitmap', willReadFrequently: true} : undefined;
        const chart = echarts.init(root, null, {htmlText});
        try {
            chart.setOption(bars([i, 70]));
            if (!(await chart.whenHTMLTextReady())) throw Error('paint timeout in cycle ' + i);
            const nodes = root.querySelectorAll('[drawable],button');
            if (nodes.length !== 4) throw Error('missing labels in cycle ' + i);
            if (typeof WeakRef !== 'undefined') nodes.forEach(el => refs.push(new WeakRef(el)));
            chart.clear();
            if (root.querySelector('[drawable],button')) throw Error('retained subtree after clear ' + i);
        } finally {
            chart.dispose();
        }
        if (root.children.length || echarts.getInstanceByDom(root)) throw Error('live chart after dispose ' + i);
    }
    // Only weak references escape this function. Inspect them after an external GC.
    window.labelRefs = refs;
    check(true, cycles + ' create / paint / clear / dispose cycles');
}

async function legacyPixels(root, baseline) {
    // Compare two builds in the same browser. This avoids OS-specific font goldens.
    function draw(lib, rich, dpr) {
        const ec = lib.init(root, null, {devicePixelRatio: dpr});
        try {
            const option = bars([30, 60]);
            option.series[0].label = rich
                ? {
                      show: true,
                      position: 'top',
                      formatter: '{tag|{c}}',
                      rich: {tag: {padding: [3, 6], color: '#123', backgroundColor: '#dfd'}}
                  }
                : {show: true, position: 'top', formatter: '{c}'};
            ec.setOption(option);
            const c = ec.getZr().painter.getRenderedCanvas({pixelRatio: dpr});
            return c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
        } finally {
            ec.dispose();
        }
    }
    for (const dpr of [1, 2])
        for (const rich of [false, true]) {
            const a = draw(baseline, rich, dpr);
            const b = draw(echarts, rich, dpr);
            check(
                a.some(v => v !== 0) && a.length === b.length && a.every((v, i) => v === b[i]),
                'pixel parity with upstream ' + (rich ? 'rich' : 'plain') + ' DPR ' + dpr
            );
        }
}

async function labelLayerRegression(root) {
    for (const cache of ['layer', 'bitmap']) {
        const chart = echarts.init(root, null, {devicePixelRatio: 2, htmlText: {cache, willReadFrequently: true}});
        try {
            chart.setOption(bars([40, 60]));
            check(await chart.whenHTMLTextReady(), cache + ' bars ready');
            const zr = chart.getZr();
            const labels = visibleLeaves(chart);
            const node = labels[0].style.html;
            const canvas = node.closest('canvas');
            const old = node.getBoundingClientRect();
            const move = x => {
                labels.forEach(leaf => leaf.attr('x', x));
                zr.flush();
            };
            move(15);
            const moved = node.getBoundingClientRect();
            check(canvas.style.transform && Math.abs(moved.x - old.x - 15) < 0.1
                && document.elementFromPoint(moved.left + 4, moved.top + 4) === node,
                cache + ' chart label moves with the layer');
            labels[1].attr('x', -5);
            zr.flush();
            check(!canvas.style.transform && Math.abs(node.getBoundingClientRect().x - moved.x) < 0.1,
                cache + ' exit pan on independent movement');
            chart.setOption({series: [{data: [42, 58]}]});
            check(await chart.whenHTMLTextReady() && !node.isConnected
                && visibleLeaves(chart)[0].style.html.textContent === 'A 42', cache + ' invalidation on update');
            chart.setOption({series: [{label: {renderMode: 'richText'}}]});
            check(await chart.whenHTMLTextReady() && !root.querySelector('[drawable]'), cache + ' rich restore');
        } finally {
            chart.dispose();
        }
    }
}
