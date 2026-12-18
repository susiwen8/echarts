# Native HTMLText gallery

[中文](https://susiwen8.github.io/echarts/gallery/zh/) · [English](https://susiwen8.github.io/echarts/gallery/)

The [component gallery](https://susiwen8.github.io/echarts/gallery/components.html) has six additional examples with simulated data.
Update each chart, compare HTMLText with plain text or export a 2× PNG. Each tab has a direct link and its own TypeScript, JavaScript and CSS source. The shared page in `component-demos.ts` supplies the rendering mode, locale, data step and DOM helper.

| Example | Native labels |
| --- | --- |
| [Cycling calendar](https://susiwen8.github.io/echarts/gallery/components.html#calendar) | Year totals, month subtotals and weekdays |
| [Room bookings](https://susiwen8.github.io/echarts/gallery/components.html#matrix) | Column, row, corner and body labels |
| [Parking by district](https://susiwen8.github.io/echarts/gallery/components.html#geo) | Region names and occupancy in normal, hover and selected states on an embedded fictional map |
| [Ridership by route](https://susiwen8.github.io/echarts/gallery/components.html#legend) | Selectable items, page counter, all and inverse selectors |
| [Wind rose](https://susiwen8.github.io/echarts/gallery/components.html#angleAxis) | Angled axis ticks showing direction and share |
| [E-bike battery](https://susiwen8.github.io/echarts/gallery/components.html#gauge) | Scale, title and charge readout |

The 24 chart examples share data, CSS and templates adapted
from the MIT-licensed echarts-html-label gallery. See LICENSE-MIT.txt.
The browser loads ECharts and ZRender built from the native forks. No extension
bundle or DOM overlay is used.

- Start with `demo.ts`, `scenes.ts` and `avoidance.ts`. Switch between HTMLText
  and ordinary text, inspect the TypeScript on the page, then export a 3× PNG.
- `renderMode: 'html'` and `htmlFormatter` are native fork options. Some chart
  types also expose layout context, including radar dimensions and treemap
  content bounds. The examples use public options for components, markers,
  edge labels and the canvas tooltip. The label layout pass handles
  `htmlLayout` and `htmlPriority`. Read counts via `chart.getHTMLLabelLayout()`.
- `frameworks/` mounts a Vue, React or Svelte component per datum. A component
  is retained until its framework or value changes. Compare series labels
  with graphic elements on the same data.
- The benchmark selects up to 60 labels from 100–10,000 scatter points.
  It measures retained elements and zoom time. Node counts do not measure
  heap size or GPU memory.
- The modes page uses ZRender directly. Its sample policy chooses between
  live HTMLText and image snapshots. It does not add a mode option to ZRender.

## Live demos

Try [editable bars](https://susiwen8.github.io/echarts/gallery/lab.html#edit), a [simulated stock feed](https://susiwen8.github.io/echarts/gallery/lab.html#market), an [expandable team](https://susiwen8.github.io/echarts/gallery/lab.html#org) and [chart morphs](https://susiwen8.github.io/echarts/gallery/lab.html#morph). Edit a quarterly target with Enter, or use Escape to cancel. The stock feed runs locally and pauses while the page is hidden.

The morph example sets `universalTransition: true` on a single series. Use stable series and data IDs, a unique `htmlKey` and the same factory returning its previous node. Focus a label and press Left or Right to keep the same button while changing chart types. Browsers without live drawing get ordinary chart text and controls below the chart.

[Linked components](https://susiwen8.github.io/echarts/gallery/lab.html#components) shows hourly bike rentals. Pick a season on the timeline to animate the bars, drag the zoom handles and toggle the color ranges. Hover over a bar or the reset icon to reveal the axis pointer and toolbox labels. All five components use their native HTML formatters and retain ordinary text and interaction in fallback mode.

## Build and verify

Use Node 22 and sibling checkouts named `echarts` and `zrender` on
`feat/native-html-text` (ZRender example revision `14cbda3`).
From the ECharts root, build the native bundle as described in the parent
README, then run the following commands.

```sh
cd native-html-text/gallery
npm ci
npm run typecheck
npm run build
```

Open `site/index.html` or `site/en/index.html`. Type checking first generates
local declarations from the fork sources, then checks the gallery against
those declarations. The framework SFCs are compiled during the build.
With Chrome supporting HTML-in-Canvas installed and Playwright available on
NODE_PATH (same setup as the parent browser suite), run `npm test`.
The generated site, browser bundles and declarations stay out of the source branch.
