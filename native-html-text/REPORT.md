# Native HTML-in-Canvas for ECharts

This is an experiment in the [ECharts fork](https://github.com/susiwen8/echarts/tree/feat/native-html-text) and [ZRender fork](https://github.com/susiwen8/zrender/tree/feat/native-html-text), based on ECharts 6.1.0. It runs without the standalone label extension. The stock ECharts distribution does not contain these changes.

## Try it

- [Dashboard](https://susiwen8.github.io/echarts/#dashboard) — change metrics, select seven days and toggle the previous period. Export a PNG to see the current controls painted into the chart.
- [International typography](https://susiwen8.github.io/echarts/#typography) — compare automatic direction with explicit RTL and LTR. Look for mixed Arabic or Hebrew and Latin airport codes, CJK wrapping, Flexbox and a same-origin web font for numbers.
- [Keyboard access](https://susiwen8.github.io/echarts/#accessible) — Tab into a bar, move with the arrow keys, then press Enter or Space. Search for Willow with the browser’s Find command. Inspect the accessible name and pressed state of each district button.

All data is illustrative. Each page includes the [TypeScript source](./showcase/demo.ts) and [CSS](./showcase/style.css) inline. IBM Plex Mono Latin 600 is served locally from @fontsource/ibm-plex-mono 5.3.2 under the [SIL Open Font License](./showcase/OFL.txt).

## Rendering and interaction

1. Opt in with `renderMode: 'html'` on a series label, axis label or legend, or `type: 'html'` on a graphic, custom series element or attached textContent. Always provide meaningful fallback text via the normal formatter or `style.text`. Pass trusted DOM factories only. Use `textContent` for data from outside the application.
2. ECharts supplies the data and decides when to reuse a node. Keep a stable factory reference and update the previous node in place. Series labels can supply a stable `htmlKey` and an explicit `htmlVersion` to skip unchanged work. Change the version for every relevant content, style or event change.
3. ZRender creates a manager lazily, attaches drawable DOM to the actual canvas layer, measures the element and paints with `drawElementImage`. Browser layout handles line breaking, bidi and fonts. The manager tracks repaint requests, transforms, layer transfers and removal. State-preserving moves between layers require browser support for `moveBefore`. Replacing a focused node or rebuilding a chart can still lose focus.
4. With ARIA enabled, an interactive chart uses the group role so child controls remain exposed. Ordinary charts retain the image role. Authors must supply accessible names, a useful description, sensible tab order and keyboard actions. Native focus is only one part of an accessible chart.
5. Before PNG export, await `chart.whenHTMLTextReady(5000)` and handle a false result. Pending document font loads can delay readiness, even for a font elsewhere on the page. Readiness covers current paints. It cannot predict future network, animation or application updates. Use same-origin resources and respect canvas origin restrictions. A PNG retains pixels only.

## Native options

[Linked components](https://susiwen8.github.io/echarts/gallery/lab.html#components) combines five native label paths in one bike-sharing chart. Switch the season, drag the zoom handles, toggle a color range, then hover over a bar and the restore icon. Configure `renderMode: 'html'` and `htmlFormatter` on these options.

| Option | What it controls |
| --- | --- |
| `dataZoom.textStyle` | Slider endpoint labels and their formatted range values |
| `visualMap.textStyle` | Continuous endpoints, handles and hover indicator, piecewise labels and categories |
| `timeline.label` | Ticks, including item overrides, progress and emphasis labels |
| `axisPointer.label` | Axis and crosshair captions, including pointers configured by the tooltip |
| `toolbox.textStyle` | Icon titles on hover when showTitle is enabled |

The same opt-in is available for calendar year, month and weekday captions, angular axis and gauge ticks, geo region labels, matrix headers and cells, legend selectors and scroll counters. Use a fixed width for a page counter so the number of pages stays stable. Use `pointer-events: none` on decorative captions to let the chart handle dragging and selection. Existing visibility options still apply. The renderer continues to draw icons, track shapes and pointer lines. Components without standalone text have no factory.

The gallery uses public options for title.textStyle, title.subtextStyle, axis.nameTextStyle, radar.axisName, gauge.title, gauge.detail, series labels and edge labels. Radar labels receive the indicator and dimension value. Treemap labels receive the available dimensions. This applies to normal per-item drawing. Batched large series, progressive drawing and rasterised geographic heatmaps lack individual text hosts.

- [Canvas tooltip](https://susiwen8.github.io/echarts/gallery/#components) uses `tooltip.renderMode: 'htmlCanvas'`. Return detached DOM or the previous element from `htmlFormatter`. Strings remain literal. Enable `enterable` for controls. The existing `html` overlay remains available.
- [Collision avoidance](https://susiwen8.github.io/echarts/gallery/#avoidance) uses `label.htmlLayout: {avoidOverlap: true, diagnostics: true}` and optional `htmlPriority`. Inspect placement decisions with `chart.getHTMLLabelLayout()`.
- [Chart morph](https://susiwen8.github.io/echarts/gallery/lab.html#morph) keeps a focused control through a one-to-one type change. Use Universal Transition with stable series and data IDs, an explicit `htmlKey` and the same formatter returning its previous element. Split or merged groups and inactive controls do not have guaranteed identity.

## Compatibility and evidence

| Environment | Expected behavior | Evidence in this round |
| --- | --- | --- |
| Chrome 159 on macOS with native APIs | Live DOM, keyboard navigation and raster export | Browser regressions, focus, selection, browser find via window.find, animation pixels, accessibility tree and PNG checks |
| Canvas without native drawing APIs | Regular ZRender text, no HTML controls or overlay | Forced fallback in Chrome, including formatter checks |
| SVG and server rendering | Ordinary text rendering without live elements | SVG and SSR regression tests |
| Safari and Firefox | Capability detection selects the supported path | No physical-browser verification in this round |

The accessibility tree and keyboard checks do not establish WCAG conformance. VoiceOver, NVDA, browser Find UI and playback of spoken updates still need manual verification. An accessible application should offer equivalent actions and data where an enhanced control is unavailable.

## Performance sample

Measured in Chrome 159 on an Apple M1 Mac. The [benchmark](https://susiwen8.github.io/echarts/benchmark.html) uses 500 fixed-size scatter labels, disabled chart animation and no progressive rendering. Select **Compare 500 label updates**. For each condition the timer starts immediately before setOption and ends when HTMLText is ready. Two warm-up iterations precede seven measured updates. Times are medians. Calls refer to the factory count on the last update.

| Data change | Fresh nodes | Stable key and version | Factory calls |
| --- | ---: | ---: | ---: |
| No rows | 27.1 ms | 9.2 ms | 500 → 0 |
| One row | 23.6 ms | 11.2 ms | 500 → 1 |

A separate 100-label live pan sample took 7.8 ms to first readiness, 6.1 ms median update time and approximately 60 fps over 20 frames. This short sample does not measure sustained throughput or heap growth. Unchanged labels benefit most from skipping DOM work. Full-content changes still pay for layout, paint and composition. Repeat on target hardware before setting a label budget.

## Reproduction

Check out the two feature branches side by side. From the ECharts checkout run `npm run build:html-text`, then open [showcase/index.html](./showcase/index.html). The [test instructions](./README.md) cover the reference bundle and Playwright setup. Run `node native-html-text/check.cjs chrome --benchmark` with Playwright available and a Chrome build supporting the API. The showcase regression checks control identity, direction, text wrapping, loaded fonts, updated accessible names and decoded PNG pixels in each chart. The reference tests separately compare ordinary and rich text against ECharts 6.1.0 at DPR 1 and 2.
