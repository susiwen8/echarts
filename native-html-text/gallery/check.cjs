// Browser regression for the generated bilingual gallery.
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const assert = require('node:assert/strict');

async function checkComponents(page, url, supported) {
    const checks = {
        calendar: ['cal-year', 'cal-month', 'cal-day'], matrix: ['mat-room', 'mat-day', 'mat-cell', 'mat-corner'],
        geo: ['geo-label'], legend: ['legend-route', 'legend-page', 'legend-action'],
        angleAxis: ['angle-label'], gauge: ['gauge-tick', 'gauge-detail', 'gauge-title']
    };
    const ready = () => page.waitForSelector('#save:enabled');
    const leaves = page.locator('#chart canvas [drawable]');
    await page.goto(url + '#calendar');
    for (const [name, classes] of Object.entries(checks)) {
        await page.click('.lab-tabs a[href="#' + name + '"]');
        await page.waitForSelector('body[data-scene="' + name + '"]');
        await ready();
        assert.equal(await page.locator('#status').getAttribute('data-mode'), supported ? 'html' : 'text');
        if (supported) {
            for (const cls of classes) assert.ok(await page.locator('#chart canvas .cx-' + cls).count(), cls);
        }
        else assert.equal(await leaves.count(), 0);
        const metric = page.locator('#metric');
        const before = await metric.innerText();
        await page.click('#update');
        await ready();
        assert.notEqual(await metric.innerText(), before);
        assert.equal(await page.locator('#notice').innerText(), '');
        if (!supported) {
            assert.equal(await leaves.count(), 0);
            continue;
        }
        await page.click('#plain');
        await ready();
        assert.equal(await leaves.count(), 0);
        await page.click('#native');
        await ready();
        assert.ok(await leaves.count());
        await page.click('#toggleSource');
        assert.ok((await page.locator('#sourceCode .current').innerText()).includes('function ' + name + 'Option('));
        await page.click('#toggleSource');
    }
}

async function checkLab(page, url) {
    const ready = () => page.waitForSelector('#save:enabled');
    const go = async scene => {
        await page.click('.lab-tabs [href="#' + scene + '"]');
        await page.waitForSelector('body[data-scene="' + scene + '"]');
        await ready();
    };
    await page.goto(url + '#edit');
    await ready();
    assert.equal(await page.locator('#chart input').count(), 4);
    const editor = page.locator('#chart input').first();
    await editor.focus();
    await page.keyboard.press('ControlOrMeta+a');
    await page.keyboard.type('95');
    await page.keyboard.press('Enter');
    await ready();
    assert.match(await page.locator('#summary').innerText(), /302$/);
    assert.ok(await editor.evaluate(node => document.activeElement === node));
    await page.click('#reset');
    await ready();
    assert.equal(await editor.inputValue(), '64');

    await go('market');
    await page.click('#play');
    const price = await page.locator('#metric').textContent();
    await page.click('#step');
    await ready();
    assert.notEqual(await page.locator('#metric').textContent(), price);
    assert.equal(await page.locator('#chart .lab-quote').count(), 1);
    await go('org');
    const manager = page.locator('button.lab-person').filter({hasText: 'Leo'});
    await manager.focus();
    await page.keyboard.press('Enter');
    await ready();
    assert.equal(await page.locator('#chart .lab-person').count(), 5);
    assert.equal(await manager.getAttribute('aria-expanded'), 'false');
    await page.click('#expand');
    await ready();
    assert.equal(await page.locator('#chart .lab-person').count(), 7);
    await go('morph');
    const tag = page.locator('#chart .lab-pill').nth(1);
    await tag.focus();
    await page.keyboard.press('Enter');
    await ready();
    for (const shape of ['pie', 'scatter', 'bar']) {
        const result = await tag.evaluate(async node => {
            const chart = echarts.getInstanceByDom(document.getElementById('chart'));
            const series = i => chart.getModel().getSeriesByIndex(i);
            const pos = () => {
                const host = series(0).getData().getItemGraphicEl(1);
                const text = (host.isGroup ? host.childAt(0) : host).getTextContent();
                const rect = text.getBoundingRect().clone();
                rect.applyTransform(text.getComputedTransform());
                return rect.x + rect.width / 2;
            };
            const start = pos();
            node.dispatchEvent(new KeyboardEvent('keydown', {key:'ArrowRight', bubbles:true}));
            const samples = [];
            const deadline = performance.now() + 5000;
            while (document.getElementById('save').disabled && performance.now() < deadline) {
                await new Promise(requestAnimationFrame);
                samples.push(pos());
            }
            const end = pos();
            return [series(0).subType, series(0).isUniversalTransitionEnabled(),
                samples.some(x => Math.abs(x - start) > 0.1 && Math.abs(x - end) > 0.1),
                node.isConnected && document.activeElement === node, node.getAttribute('aria-pressed')];
        });
        assert.deepEqual(result, [shape, true, true, true, 'true']);
    }
    await page.click('#toggleSource');
    assert.match(await page.locator('#sourceCode').textContent(), /universalTransition/);
    console.log('PASS input focus, quote stepping, team expansion and three chart morphs');

    await go('components');
    assert.match(await page.locator('#sourceCode .current').textContent(), /function componentOption/);
    assert.equal(await page.locator('#chart .lab-season').count(), 4);
    assert.equal(await page.locator('#chart .lab-band').count(), 3);
    const hours = async () => (await page.locator('#chart .lab-hour').allTextContents()).sort();
    assert.deepEqual(await hours(), ['05:00', '22:00']);
    const captions = await page.evaluate(async () => {
        const chart = echarts.getInstanceByDom(document.getElementById('chart'));
        const [x, y] = chart.convertToPixel({seriesIndex: 0}, [8, 520]);
        chart.dispatchAction({type: 'updateAxisPointer', x, y});
        const toolbox = chart.getViewOfComponentModel(chart.getModel().getComponent('toolbox'));
        const icon = toolbox.group.children().find(el => el.getTextContent());
        icon.trigger('mouseover');
        await chart.whenHTMLTextReady();
        const labels = ['.lab-pointer', '.lab-tool'].map(s => document.querySelector(s)?.textContent);
        icon.trigger('mouseout');
        chart.dispatchAction({type: 'dataZoom', startValue: 7, endValue: 15});
        return labels;
    });
    assert.deepEqual(captions, ['08:00', 'Reset']);
    await page.click('#next-season');
    await page.waitForFunction(() => document.querySelector('.lab-season[data-active=true]')?.textContent === 'Summer');
    assert.deepEqual(await hours(), ['07:00', '15:00']);
    await go('edit');
    assert.equal(await page.locator('#chart .lab-tag').count(), 0);
    console.log('PASS component labels, timeline change, retained zoom and scene cleanup');
}

async function checkTransitions(page, url) {
    await page.goto(url + '#bar');
    await page.waitForSelector('#status[data-mode="html"]');
    const result = await page.evaluate(async () => {
        const chart = echarts.getInstanceByDom(document.getElementById('chart'));
        const save = document.getElementById('save');
        const read = () => {
            const bar = chart.getModel().getSeriesByIndex(0).getData().getItemGraphicEl(0);
            return [bar.shape.height, bar.getTextContent().getComputedTransform()[5]];
        };
        const start = read();
        document.getElementById('change').click();
        const samples = [];
        const deadline = performance.now() + 5000;
        while (save.disabled && performance.now() < deadline) {
            await new Promise(requestAnimationFrame);
            samples.push(read());
        }
        const end = read();
        return {
            ready: !save.disabled && document.getElementById('status').dataset.mode === 'html',
            moved: samples.some(frame => frame.every((v, i) => (v - start[i]) * (end[i] - v) > 0.01))
        };
    });
    assert.ok(result.ready, 'export is available after the last frame');
    assert.ok(result.moved, 'bar and label both pass through intermediate positions');
    await page.emulateMedia({reducedMotion: 'reduce'});
    const unchanged = await page.locator('#chart [drawable]').nth(1).elementHandle();
    await page.click('#patch');
    await page.waitForSelector('#status[data-mode="html"]');
    assert.equal(await page.evaluate(() =>
        echarts.getInstanceByDom(document.getElementById('chart')).getOption().animation), false);
    assert.ok(await unchanged.evaluate(node => node.isConnected));
    assert.match(await page.locator('#stats').innerText(), /Drawn 1.*Reused 4/);
    await page.click('#again');
    await page.waitForSelector('#save:enabled');
    assert.match(await page.locator('#stats').innerText(), /Drawn 0.*Reused 5/);
    await page.emulateMedia({reducedMotion: 'no-preference'});
    console.log('PASS data transition, label motion and reduced motion');
}

async function run() {
    const browser = await chromium.launch({channel:'chrome'});
    try {
        const page = await browser.newPage({viewport:{width:1280,height:900}});
        page.setDefaultTimeout(15000);
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        const url = file => pathToFileURL(path.resolve(__dirname,'site',file)).href;
        await checkTransitions(page, url('index.html'));
        await checkLab(page, url('lab.html'));
        for (const locale of ['', 'zh/']) await checkComponents(page, url(locale + 'components.html'), true);
        const children = page.locator('#chart canvas [drawable]');
        const wait = async (expected) => page.waitForFunction(n =>
            document.querySelectorAll('#chart canvas [drawable]').length === n,expected);
        for (const locale of ['', 'en/', 'zh/']) {
            const english = locale !== 'zh/';
            for (const [file,hash] of [['index.html','#bar'],['frameworks.html','#react'],
                ['benchmark.html',''],['modes.html','#auto']]) {
                const suffix = '?preview=1' + hash;
                await page.goto(url(locale+file)+suffix);
                const lang = page.locator('header .language');
                assert.equal(await page.locator('html').getAttribute('lang'),english ? 'en' : 'zh-CN');
                assert.equal(await lang.evaluate(a=>a.href),url((english?'zh/':'')+file)+suffix);
            }
        }
        for (const locale of ['', 'zh/']) {
            await page.goto(url(locale+'index.html')+'#bar');
            const ids = await page.locator('#examples a').evaluateAll(links=>links.map(a=>a.hash));
            assert.equal(new Set(ids).size,24);
            for (const hash of ids) {
                await page.evaluate(hash=>location.hash=hash,hash);
                await page.waitForFunction(hash =>
                    document.querySelector('#examples [aria-current]')?.hash===hash &&
                    document.querySelector('#status').dataset.mode==='html' &&
                    !document.getElementById('save').disabled,hash);
                assert.ok(await children.count(),hash);
                assert.equal(await page.locator('#notice').innerText(),'');
                await page.click('#richMode');
                await wait(0);
                await page.click('#cssMode');
                await page.waitForSelector('#status[data-mode="html"]');
            }
            console.log(locale||'en/',ids.length,'charts and plain text');
            await page.click('#toggleSource');
            for (const file of ['native.ts','demo.ts','demo.js','demo.css']) {
                await page.click('[data-file="'+file+'"]');
                assert.ok((await page.locator('#sourceCode').textContent()).length>500);
            }
            const png=await page.evaluate(async()=>{
                let data;
                HTMLAnchorElement.prototype.click=function(){data=this.href;};
                document.getElementById('save').click();
                for (let n=0;n<100 && !data;n++) await new Promise(r=>setTimeout(r,50));
                const image=new Image();
                image.src=data;
                await image.decode();
                return image.width/document.getElementById('chart').clientWidth;
            });
            assert.equal(png,3);
            await page.goto(url(locale+'frameworks.html'));
            for (const name of ['vue','react','svelte']) {
                await page.click('#frameworks a[href="#'+name+'"]');
                await page.waitForSelector('#frameworks a[href="#'+name+'"][aria-current]');
                for (const id of ['declarative','imperative']) {
                    console.log(locale||'en/',name,id);
                    await page.click('#'+id);
                    await page.waitForSelector('#status[data-mode="html"]');
                    await wait(5);
                    await page.click('#change');
                    await page.waitForSelector('#status[data-mode="html"]');
                    await wait(5);
                    assert.ok((await page.locator('canvas b').allTextContents()).includes(
                        id==='declarative'?'854':'721'));
                }
            }
            await page.goto(url(locale+'modes.html')+'#auto');
            for (const [mode,n] of [['auto',2],['snapshot',0],['live',4]]) {
                await page.click('nav a[href="#'+mode+'"]');
                await page.waitForFunction(n=>document.querySelector('#counts').textContent.startsWith('Live DOM '+n),n);
                await wait(n);
                // DOM counts alone miss a transparent Image after the scratch
                // canvas has been disposed. Sample inside each label, above the bar.
                const painted=await page.evaluate(()=>{
                    const canvas=document.querySelector('#chart canvas');
                    const ctx=canvas.getContext('2d');
                    return [70,55,84,62].map((value,i)=>{
                        const x=(i+.5)*canvas.width/4;
                        const y=(310-value*2.4-26)*2;
                        const pixels=ctx.getImageData(x-40,y-15,80,30).data;
                        return pixels.some((v,j)=>j%4===3 && v>0);
                    });
                });
                assert.deepEqual(painted,[true,true,true,true],mode);
                if (n) {
                    const button=page.locator('canvas button').first();
                    const old=await button.textContent();
                    await button.focus();
                    await page.keyboard.press('Enter');
                    assert.notEqual(await button.textContent(),old);
                    assert.ok(await button.evaluate(el=>el===document.activeElement));
                }
            }
            await page.goto(url(locale+'benchmark.html'));
            assert.equal(await page.locator('#gallery button').count(),10);
            await page.click('#run');
            await page.waitForFunction(()=>document.querySelectorAll('#rows tr').length===5 &&
                !document.querySelector('#run').disabled,null,{timeout:120000});
            assert.ok(await children.count()<=60);
            console.log('Source, 3x export, framework labels, DOM controls, five benchmark sizes passed');
        }
        await page.addInitScript(()=>{delete CanvasRenderingContext2D.prototype.drawElementImage;});
        await page.goto(url('index.html')+'#bar');
        await page.waitForSelector('#status[data-mode="native"]');
        assert.equal(await children.count(),0);
        assert.ok(await page.locator('#cssMode').isDisabled());
        await checkComponents(page, url('components.html'), false);
        assert.deepEqual(errors,[]);
        console.log('Fallback passed');
    } finally { await browser.close(); }
}
run().catch(error=>{console.error(error);process.exitCode=1;});
