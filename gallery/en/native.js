"use strict";
let undoLayout = [];
function resetLayout() {
    for (const undo of undoLayout.splice(0).reverse())
        undo();
}
const lastNodes = new WeakSet();
// Keep positioning in ECharts. Assign style.html on an existing NativeText host
// when that series has no dedicated HTML formatter or requires final bounds.
// ZRender converts the NativeText to an HTMLText leaf in its normal display list.
function bindNative(instance, id) {
    const api = instance;
    const model = api.getModel();
    const entries = [];
    model.eachSeries(series => {
        const data = series.getData();
        const option = series.option;
        const visit = hosts(series, api, data);
        function attach(text, params, host) {
            const role = params.labelRole;
            const label = option[role];
            if (!label || label.renderMode !== 'html' || !label.htmlFormatter)
                return;
            if (!text.style.html || ['treemap', 'radar', 'gauge'].includes(series.subType)) {
                const node = label.htmlFormatter(params);
                if (node)
                    text.setStyle({ html: node, htmlRevision: (text.style.htmlRevision || 0) + 1 });
            }
            if (!text.style.html)
                return;
            const policy = label.htmlLayout;
            const score = label.htmlPriority ?? policy?.priority;
            entries.push({ text, host, options: policy, dataIndex: params.dataIndex, componentIndex: params.componentIndex,
                priority: score ? score(params) : 0, point: role !== 'edgeLabel', graph: series.subType === 'graph' });
        }
        if (option.edgeLabel?.renderMode === 'html') {
            edgeHosts(series, (text, p, _, host) => attach(text, p, host));
        }
        for (let i = 0; i < data.count(); i++)
            visit(i, (text, role, _, extra, host) => {
                if (option[role]?.renderMode === 'html') {
                    attach(text, { ...paramsFor(series, data, i), labelRole: role, ...extra }, host);
                }
            });
    });
    if (id === 'components') {
        for (const target of ['title', 'subtext', 'legend', 'xAxis', 'markPoint', 'markLine']) {
            componentHosts(model, api, target, 0, (text, p) => {
                if (!text.style.html)
                    text.setStyle({ html: componentRenderer(p) });
            });
        }
    }
    instance.getZr().refreshImmediately();
    return entries;
}
async function settleNative(instance, id, job, updating = false) {
    const entries = html && supported ? bindNative(instance, id) : [];
    // Attach live labels before the first motion frame. Compute collision
    // offsets and enable export only at the final coordinates.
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
    let layout;
    if (entries.some(e => e.options?.avoidOverlap || e.options?.diagnostics)) {
        layout = placeLabels(entries, instance.getZr(), undoLayout);
        instance.getZr().refreshImmediately();
        if (!await instance.whenHTMLTextReady(10000))
            throw Error('HTMLText layout timed out');
        if (job !== revision)
            return cancelled;
    }
    const visible = instance.getDom().querySelectorAll('canvas [drawable]');
    let reused = 0;
    for (const node of visible) {
        if (lastNodes.has(node))
            reused++;
        lastNodes.add(node);
    }
    return { mode: visible.length ? 'html' : 'native', reason: visible.length ? undefined : 'empty',
        rendered: visible.length - reused, reused, layout };
}
