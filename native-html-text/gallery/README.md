# Native HTMLText gallery

[中文](https://susiwen8.github.io/echarts/gallery/zh/) · [English](https://susiwen8.github.io/echarts/gallery/)

The 24 chart examples share data, CSS, templates and host/layout helpers adapted
from the MIT-licensed echarts-html-label gallery. See LICENSE-MIT.txt.
The browser loads ECharts and ZRender built from the native forks. No extension
bundle or DOM overlay is used.

- Start with `demo.ts`, `scenes.ts` and `avoidance.ts`. Switch between HTMLText
  and ordinary text, inspect the TypeScript on the page, then export a 3× PNG.
- `renderMode: 'html'` and `htmlFormatter` are native fork options. Some chart
  types need the final geometry. `native.ts` and `hosts.ts` reach into model
  and view internals and attach DOM to the existing ZRender Text. These
  helpers depend on this fork. `htmlLayout` and `htmlPriority` are read by
  the gallery placement code in `layout.ts`.
- `frameworks/` mounts a Vue, React or Svelte component per datum. A component
  is retained until its framework or value changes. Compare series labels
  with graphic elements on the same data.
- The benchmark selects up to 60 labels from 100–10,000 scatter points.
  It measures retained elements and zoom time. Node counts do not measure
  heap size or GPU memory.
- The modes page uses ZRender directly. Its sample policy chooses between
  live HTMLText and image snapshots. It does not add a mode option to ZRender.

## Build and verify

Use Node 22 and sibling checkouts named `echarts` and `zrender` on
`feat/native-html-text` (ZRender example revision `fcfd42e`).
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
