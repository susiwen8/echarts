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

const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const playwright = require('playwright');

const engine = process.argv[2] || 'chrome';
const url = (name) => pathToFileURL(path.resolve(__dirname, name)).href;

async function regression(page, fallback) {
    await page.goto(url('test.html') + (fallback ? '?fallback' : '?baseline'));
    await page.waitForFunction(() => /DONE|FAIL/.test(document.querySelector('#log').textContent));
    const log = await page.locator('#log').textContent();
    console.log(log);
    assert.match(log, /DONE$/);
    const native = await page.evaluate(
        () =>
            'content' in HTMLCanvasElement.prototype &&
            typeof CanvasRenderingContext2D.prototype.drawElementImage === 'function'
    );
    if (fallback || engine === 'chrome') {
        assert.equal(native, !fallback, 'Chrome must exercise the native path before forced fallback');
    }
    assert.equal(log.includes('PASS unsupported fallback'), !native);
    return native;
}

async function checkCollection(page, session) {
    assert.equal(await page.evaluate(() => window.labelRefs.length), 100);
    // WeakRef targets survive the current job. Collect after the last paint has completed.
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    for (let i = 0; i < 3; i++) {
        await session.send('HeapProfiler.collectGarbage');
        if (await page.evaluate(() => window.labelRefs.every((ref) => !ref.deref()))) {
            console.log('Collected 100 detached wrappers and buttons');
            return;
        }
    }
    assert.fail('Retained HTML label nodes after dispose and GC');
}

async function checkInteraction(page) {
    await page.goto(url('../test/label-html-text.html') + '?local');
    const alpha = page.getByRole('button', {name: 'Alpha'});
    const beta = page.getByRole('button', {name: 'Beta'});
    await alpha.hover();
    assert.equal(await alpha.evaluate((el) => getComputedStyle(el).backgroundColor), 'rgb(0, 123, 100)');
    await alpha.click();
    assert.equal(await alpha.getAttribute('aria-pressed'), 'true');
    await page.keyboard.press('Tab');
    assert.ok(await beta.evaluate((el) => document.activeElement === el));
    await page.keyboard.press('Enter');
    assert.equal(await beta.getAttribute('aria-pressed'), 'true');
    await page.locator('span.label-card').dblclick();
    assert.equal(await page.evaluate(() => getSelection().toString()), 'Gamma');
    // Intercept copy in the isolated test page. Do not read the system clipboard.
    await page.evaluate(() =>
        document.addEventListener(
            'copy',
            (event) => {
                event.preventDefault();
                window.copiedLabel = getSelection().toString();
            },
            {once: true}
        )
    );
    await page.keyboard.press('ControlOrMeta+c');
    assert.equal(await page.evaluate(() => window.copiedLabel), 'Gamma');
    console.log('Passed hover, click, keyboard activation, selection and copy event');
}

async function exerciseShowcase() {
    const $ = (selector) => document.querySelector(selector);
    const host = $('#chart');
    const chart = echarts.getInstanceByDom(host);
    async function ready() {
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const deadline = performance.now() + 5000;
        while ($('#save').disabled && performance.now() < deadline) {
            await new Promise(requestAnimationFrame);
        }
        if (!(await chart.whenHTMLTextReady(5000))) throw Error('HTMLText timeout');
        if ($('#notice').textContent || $('#save').disabled) throw Error('Showcase did not settle');
    }
    const check = (value, message) => {
        if (!value) throw Error(message);
    };
    async function png() {
        const image = new Image();
        image.src = chart.getDataURL({type: 'png', pixelRatio: 2, backgroundColor: '#fff'});
        await image.decode();
        check(image.width === chart.getWidth() * 2 && image.height === chart.getHeight() * 2, 'PNG size');
        const ctx = document.createElement('canvas').getContext('2d');
        ctx.canvas.width = image.width;
        ctx.canvas.height = image.height;
        ctx.drawImage(image, 0, 0);
        const buf = ctx.getImageData(0, 0, image.width, Math.floor(image.height * 0.16)).data;
        let ink = 0;
        for (let i = 0; i < buf.length; i += 4) if (buf[i] < 110 && buf[i + 1] < 150 && buf[i + 2] < 170) ink++;
        check(ink > 180, 'Missing HTML in top of PNG');
        return ink;
    }
    await ready();
    const orders = document.querySelectorAll('canvas .metric')[1];
    orders.focus();
    orders.click();
    await ready();
    check(document.activeElement === orders && orders.getAttribute('aria-pressed') === 'true', 'Order button');
    const range = $('canvas select');
    range.focus();
    range.selectedIndex = 0;
    range.dispatchEvent(new Event('change'));
    await ready();
    check(document.activeElement === range && $('#status').textContent === 'Orders · Last 7 days', 'Date range');
    chart.dispatchAction({type: 'legendToggleSelect', name: 'Previous'});
    await ready();
    check($('canvas .series-key').dataset.off === 'true', 'Legend toggle');
    const pixels = [await png()];
    location.hash = 'typography';
    await ready();
    const direction = $('canvas select');
    direction.selectedIndex = 2;
    direction.dispatchEvent(new Event('change'));
    await ready();
    await document.fonts.ready;
    check(
        [...document.fonts].some((f) => f.family.includes('IBM Plex Mono') && f.status === 'loaded'),
        'Web font'
    );
    check(document.querySelectorAll('canvas .city[dir="rtl"]').length === 6, 'RTL axis labels');
    check(
        [...document.querySelectorAll('canvas .ticket strong')].every((n) => n.offsetHeight < 28),
        'Wrapped digits'
    );
    const cjk = $('canvas .ticket[lang="zh"] span');
    check(cjk.offsetHeight > parseFloat(getComputedStyle(cjk).lineHeight), 'CJK wrapping');
    pixels.push(await png());
    location.hash = 'accessible';
    await ready();
    const cedar = $('canvas [data-index="2"]');
    cedar.focus();
    cedar.click();
    await ready();
    $('#refresh').click();
    await ready();
    check(
        cedar === document.activeElement && cedar.getAttribute('aria-label') === 'Cedar, 218 trips',
        'Focus after refresh'
    );
    check(host.getAttribute('role') === 'group' && cedar.getAttribute('aria-pressed') === 'true', 'ARIA');
    pixels.push(await png());
    return pixels;
}

async function benchmark(page, session) {
    await page.exposeFunction('readHeap', async () => {
        await session.send('HeapProfiler.collectGarbage');
        return (await session.send('Runtime.getHeapUsage')).usedSize;
    });
    await page.goto(url('benchmark.html'));
    console.table(await page.evaluate(() => compareUpdates()));
    console.table(await page.evaluate(() => run()));
}

async function main() {
    const browser =
        engine === 'chrome' ? await playwright.chromium.launch({channel: 'chrome'}) : await playwright[engine].launch();
    try {
        console.log(engine, browser.version());
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        const native = await regression(page, false);
        if (native) {
            const session =
                browser.browserType() === playwright.chromium ? await page.context().newCDPSession(page) : null;
            if (session) {
                await checkCollection(page, session);
            }
            await checkInteraction(page);
            await page.goto(url('showcase/index.html') + '#dashboard');
            console.log('Showcase PNG ink pixels', await page.evaluate(exerciseShowcase));
            await regression(page, true);
            if (session && process.argv.includes('--benchmark')) {
                await benchmark(page, session);
            }
        }
        assert.deepEqual(errors, []);
    } finally {
        await browser.close();
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
