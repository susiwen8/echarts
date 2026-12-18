"use strict";
const lastNodes = new WeakSet();
async function settleNative(instance, job, updating = false) {
    while (updating && job === revision && !instance.getZr().animation.isFinished()) {
        await new Promise(requestAnimationFrame);
    }
    const cancelled = { mode: 'cancelled', rendered: 0, reused: 0 };
    if (job !== revision)
        return cancelled;
    if (!html || !supported) {
        instance.getZr().refreshImmediately();
        return { mode: 'native', rendered: 0, reused: 0 };
    }
    const ready = await instance.whenHTMLTextReady(10000);
    if (job !== revision)
        return cancelled;
    if (!ready)
        throw Error('HTMLText paint timed out');
    const layout = instance.getHTMLLabelLayout();
    const visible = instance.getDom().querySelectorAll('canvas [drawable]');
    let reused = 0;
    for (const node of visible) {
        if (lastNodes.has(node))
            reused++;
        lastNodes.add(node);
    }
    return { mode: visible.length ? 'html' : 'native', reason: visible.length ? undefined : 'empty',
        rendered: visible.length - reused, reused, layout: layout.diagnostics || layout.moved || layout.hidden ? layout : undefined };
}
