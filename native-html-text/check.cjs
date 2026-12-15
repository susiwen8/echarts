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
const url = name => pathToFileURL(path.resolve(__dirname, name)).href;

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
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    for (let i = 0; i < 3; i++) {
        await session.send('HeapProfiler.collectGarbage');
        if (await page.evaluate(() => window.labelRefs.every(ref => !ref.deref()))) {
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
    assert.equal(await alpha.evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(0, 123, 100)');
    await alpha.click();
    assert.equal(await alpha.getAttribute('aria-pressed'), 'true');
    await page.keyboard.press('Tab');
    assert.ok(await beta.evaluate(el => document.activeElement === el));
    await page.keyboard.press('Enter');
    assert.equal(await beta.getAttribute('aria-pressed'), 'true');
    await page.locator('span.label-card').dblclick();
    assert.equal(await page.evaluate(() => getSelection().toString()), 'Gamma');
    // Intercept copy in the isolated test page. Do not read the system clipboard.
    await page.evaluate(() =>
        document.addEventListener(
            'copy',
            event => {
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
        engine === 'chrome'
            ? await playwright.chromium.launch({channel: 'chrome'})
            : await playwright[engine].launch();
    try {
        console.log(engine, browser.version());
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        const native = await regression(page, false);
        if (native) {
            const session =
                browser.browserType() === playwright.chromium ? await page.context().newCDPSession(page) : null;
            if (session) {
                await checkCollection(page, session);
            }
            await checkInteraction(page);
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

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
