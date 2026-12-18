"use strict";
// Adapted from echarts-html-label under MIT. See LICENSE-MIT.txt.
const templatesHTML = (() => {
    function part(doc, tag, text = '') {
        const el = doc.createElement(tag);
        el.textContent = String(text);
        return el;
    }
    function card(style, color = '#263554', background = '#f1f4fa') {
        const el = part(style.document ?? document, 'span');
        el.style.cssText = 'display:inline-flex;align-items:center;gap:6px;padding:4px 8px;'
            + 'box-sizing:border-box;border-radius:7px;white-space:nowrap;font:600 12px/16px system-ui,sans-serif;'
            + 'font-variant-numeric:tabular-nums';
        el.style.color = style.color ?? color;
        el.style.backgroundColor = style.background ?? background;
        return el;
    }
    function finite(value) {
        if (!Number.isFinite(value))
            throw new RangeError('Expected a finite number');
        return value;
    }
    function badge(text, style = {}) {
        const root = card(style, '#4540bb', '#eeedff');
        root.style.borderRadius = '999px';
        root.textContent = String(text);
        return root;
    }
    /** Percentage points, e.g. 4.5 displays as ▲ 4.5%. */
    function trend(delta, style = {}) {
        finite(delta);
        const root = delta > 0 ? card(style, '#07654d', '#dcf7ed')
            : delta < 0 ? card(style, '#a3304b', '#ffe7eb') : card(style);
        root.textContent = (delta > 0 ? '▲ ' : delta < 0 ? '▼ ' : '– ') + Math.abs(delta) + (style.unit ?? '%');
        return root;
    }
    function progress(percent, style = {}) {
        const value = Math.min(100, Math.max(0, finite(percent)));
        const root = card(style, '#4940cb');
        const track = part(root.ownerDocument, 'span');
        track.style.cssText = 'width:54px;height:6px;border-radius:4px;overflow:hidden;background:#0001';
        const fill = part(root.ownerDocument, 'span');
        fill.style.cssText = 'display:block;height:100%;background:currentColor';
        fill.style.width = value + '%';
        track.append(fill);
        root.append(track, value + '%');
        return root;
    }
    function avatar(name, style = {}) {
        const root = card(style);
        const doc = root.ownerDocument;
        let icon;
        if (style.src) {
            const url = new URL(style.src, doc.baseURI);
            if (!['https:', 'http:', 'blob:'].includes(url.protocol))
                throw new TypeError('Invalid avatar URL');
            const img = doc.createElement('img');
            img.alt = '';
            img.crossOrigin = 'anonymous';
            img.src = url.href;
            icon = img;
        }
        else
            icon = part(doc, 'span', Array.from(name.trim())[0] ?? '?');
        icon.style.cssText = 'display:inline-grid;place-items:center;border-radius:50%;object-fit:cover;'
            + 'width:20px;height:20px;background:#4940cb;color:white';
        root.append(icon, name);
        return root;
    }
    function sparkline(values, style = {}) {
        if (!values.length)
            throw new RangeError('Expected at least one sample');
        const root = card(style, '#087c75', '#e4f9f6');
        const doc = root.ownerDocument;
        const ns = 'http://www.w3.org/2000/svg';
        const svg = doc.createElementNS(ns, 'svg');
        svg.style.cssText = 'width:76px;height:20px';
        svg.setAttribute('viewBox', '0 0 76 20');
        const line = doc.createElementNS(ns, 'polyline');
        let low = Infinity, high = -Infinity;
        for (const n of values) {
            low = Math.min(low, finite(n));
            high = Math.max(high, n);
        }
        const points = values.length === 1 ? '1,10 75,10' : values.map((v, i) => (1 + 74 * i / (values.length - 1)) + ',' + (high === low ? 10 : 18 - 16 * (v - low) / (high - low))).join(' ');
        line.setAttribute('points', points);
        line.style.cssText = 'fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round';
        svg.append(line);
        root.append(svg, String(values[values.length - 1]));
        return root;
    }
    function ranking(rank, name, style = {}) {
        if (!Number.isSafeInteger(rank) || rank < 1)
            throw new RangeError('Invalid rank');
        const root = rank <= 3 ? card(style, '#854a06', '#fff0d3') : card(style);
        root.append(part(root.ownerDocument, 'b', '#' + rank), name);
        return root;
    }
    function table(rows, style = {}) {
        const root = card(style);
        const grid = root.ownerDocument.createElement('table');
        grid.style.cssText = 'font:inherit;color:inherit;border-spacing:6px 2px;text-align:left';
        for (const row of rows) {
            const tr = grid.insertRow();
            for (const value of row)
                tr.insertCell().textContent = String(value);
        }
        root.append(grid);
        return root;
    }
    function kpi(title, value, style = {}) {
        const root = card(style);
        const figure = part(root.ownerDocument, 'b', value);
        figure.style.fontSize = '16px';
        root.append(title, figure);
        if (style.delta != null)
            root.append(trend(style.delta, { document: root.ownerDocument }));
        return root;
    }
    /** Inline subset: strong, emphasis, code and line breaks. No HTML, links or images. */
    function markdown(text, style = {}) {
        const root = card(style);
        root.style.display = 'inline-block';
        root.style.whiteSpace = 'pre-wrap';
        const tokens = /\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|\x60([^\x60\n]+)\x60/g;
        let start = 0;
        for (const match of text.matchAll(tokens)) {
            const [raw, bold, italic, code] = match;
            const i = match.index;
            root.append(text.slice(start, i), part(root.ownerDocument, bold ? 'strong' : italic ? 'em' : 'code', bold ?? italic ?? code));
            start = i + raw.length;
        }
        root.append(text.slice(start));
        return root;
    }
    /** Plain formula with ^ and _ scripts. Use braces for multi-character scripts. */
    function math(formula, style = {}) {
        const root = card(style);
        root.style.display = 'inline-block';
        root.style.fontFamily = 'math, serif';
        const ns = 'http://www.w3.org/1998/Math/MathML';
        const doc = root.ownerDocument;
        const math = doc.createElementNS(ns, 'math');
        const row = doc.createElementNS(ns, 'mrow');
        for (const [raw, op, group, single] of formula.matchAll(/([_^])(?:\{([^{}]+)\}|([^{}]))|./gu)) {
            const atom = doc.createElementNS(ns, 'mtext');
            atom.textContent = raw;
            if (op && row.lastChild) {
                atom.textContent = group ?? single;
                const script = doc.createElementNS(ns, op === '^' ? 'msup' : 'msub');
                script.append(row.lastChild, atom);
                row.append(script);
            }
            else
                row.append(atom);
        }
        math.append(row);
        root.append(math);
        return root;
    }
    return { badge, trend, progress, ranking, sparkline, avatar, table, kpi, markdown, math };
})();
