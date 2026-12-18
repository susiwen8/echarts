# 原生 HTMLText 标签实验

基于 ECharts 6.1.0 和 [ZRender HTMLText 分支](https://github.com/susiwen8/zrender/tree/feat/native-html-text)，标签使用当前 Canvas 图层的 DOM 和 drawElementImage，保留按钮交互。无需 echarts-html-label 扩展。仓库 dist 中的上游发布文件不含新功能。

## 在线原生示例

- [交互仪表盘](https://susiwen8.github.io/echarts/#dashboard) 在画布内切换指标、选择日期范围和操作图例。
- [国际化排版](https://susiwen8.github.io/echarts/#typography) 比较六种语言的方向、换行和同源 Web 字体。
- [键盘访问](https://susiwen8.github.io/echarts/#accessible) 用 Tab、左右方向键和 Enter 操作柱图，更新数据后检查焦点。

三个示例均支持在页面内查看 TypeScript 和 CSS、导出 PNG。构建后也可在本地打开 [showcase/index.html](./showcase/index.html)。浏览器回归脚本会检查三个场景的原生控件、文字方向、字体、焦点、ARIA 及导出像素。另见 [英文设计说明、兼容范围与性能数据](./REPORT.md)。

## 完整图表集

- [中文示例](https://susiwen8.github.io/echarts/gallery/zh/) · [English](https://susiwen8.github.io/echarts/gallery/) · [ZRender 模式对比](https://susiwen8.github.io/echarts/gallery/modes.html#auto)
- [Vue、React、Svelte](https://susiwen8.github.io/echarts/gallery/frameworks.html) · [10 种模板与五档性能测试](https://susiwen8.github.io/echarts/gallery/benchmark.html)

24 个图表示例直接通过 setOption 注册标签。内核负责标签布局和跨图表节点复用。ZRender 模式对比页仍由示例选择快照或 Live DOM，详见 [构建和 API 边界](./gallery/README.md)。

## 快速运行

将两个分支克隆到同一个父目录。以下命令只构建演示用浏览器包，无需安装整套上游开发依赖。需要 Node.js、npm 和 Git，首次构建通过 npx 获取 esbuild 0.28.2。

```sh
git clone --depth 1 --branch feat/native-html-text https://github.com/susiwen8/zrender.git
git clone --depth 1 --branch feat/native-html-text https://github.com/susiwen8/echarts.git
cd echarts
npm run build:html-text
```

在 Chrome 157 或更新版本中打开 [index.html](./index.html)。点击柱顶卡片，试试切换普通标签、更新数据和导出 PNG。打开 [test.html](./test.html) 运行浏览器回归检查。成功时末行显示 DONE。在不支持原生 API 的浏览器里只验证普通标签回退。

脚本优先使用同级 zrender 源码，找不到时尝试 node_modules/zrender。自定义路径可指定 ZRENDER_DIR。离线环境可通过 HTML_TEXT_ESBUILD 指定 esbuild 可执行文件。分支的 package.json 也将 zrender 依赖固定到已验证的 fork 提交。

## 示例

```js
const chart = echarts.init(document.getElementById('main'), null, {
    renderer: 'canvas',
    devicePixelRatio: 2
});
chart.setOption({
    animation: false,
    xAxis: { type: 'category', data: ['杭州', '上海'] },
    yAxis: { max: 150 },
    series: [{
        type: 'bar',
        data: [80, 120],
        label: {
            show: true,
            position: 'top',
            renderMode: 'html',
            formatter: '{b} {c}',
            htmlFormatter(p) {
                const el = document.createElement('button');
                el.textContent = p.name + ' ' + p.value;
                el.onclick = () => console.log(p.dataIndex);
                return el;
            }
        }
    }]
});
if (await chart.whenHTMLTextReady()) {
    const png = chart.getDataURL({ type: 'png', pixelRatio: 2 });
}
```

## 实现范围

- 使用 series.label 的共享 setLabelStyle 流程，默认标签行为保持不变。htmlFormatter 收到系列格式化参数，首次调用需返回新的、未挂载的 HTMLElement，后续可返回传入的 previous 节点。返回 null 时使用现有 formatter。字符串不作为 HTML 解析，外部文本请用 textContent 写入。
- ZRender Text 保留宿主定位和布局接口，创建可直接绘制的 HTMLText 子图元。也可以通过 echarts.graphic.HTMLText 单独创建叶子。固定 width、height 能避免同步 DOM 测量。未指定的宽高会随内容变化更新图元和父文本的边界。需要重新计算全图避让时仍应触发图表布局。
- SVG、SSR 和缺少浏览器 API 时不会调用 HTML 工厂。首帧可能短暂显示普通文字。每个 DOM 节点归属一个实际 Canvas，交互元素宜放在最上层，其他图层可能截获事件。
- setOption 或状态切换后可等待 chart.whenHTMLTextReady(timeoutMs)，默认 2500 毫秒，包含 lazyUpdate 和 silent 更新等待时间。finished 会等待当前 HTML 首次绘制。返回值表示当前绘制是否完成，回退后没有等待项也会返回 true。超时或首次原生绘制失败返回 false。若就绪检查时文档正在加载字体，会等待字体加载后的重绘。后续动画、尚未发起的字体请求和外部图片需单独等待。
- 含 HTML 的画布导出会合成已有图层。提高导出倍率不会额外增加原始像素细节，建议初始化时指定目标倍率。
- 支持常规系列标签、AxisBuilder 生成的轴刻度与轴名、标题与副标题、图例条目、graphic、custom 和附加 textContent。原有富文本语法不变。暂不支持渐进渲染和虚拟图层交互。

## 增量更新与交互状态

下面的 TypeScript 配置适用于使用稳定名称和数值的柱状图。把工厂函数定义在更新循环外，使每次更新传入相同的函数引用。

```ts
import type { BarSeriesOption } from 'echarts';

const label: BarSeriesOption['label'] = {
    show: true,
    renderMode: 'html',
    position: 'top',
    formatter: '{b} {c}',
    htmlKey: p => p.name,
    htmlVersion: p => String(p.value),
    htmlFormatter(p, previous) {
        const button = previous ?? document.createElement('button');
        button.textContent = p.name + ' ' + String(p.value);
        return button;
    }
};
const series: BarSeriesOption = {
    type: 'bar',
    data: [80, 120],
    label,
    emphasis: {
        label: {
            htmlFormatter(p) {
                const strong = document.createElement('strong');
                strong.textContent = '当前值 ' + String(p.value);
                return strong;
            }
        }
    }
};
chart.setOption({series: [series]}, {lazyUpdate: true});
const painted = await chart.whenHTMLTextReady(2500);
```

- 复用范围是 ECharts 数据更新后保留的同一个标签和同一个状态。`htmlKey` 默认取原始数据索引。普通更新不跨系列搬移节点，开启 Universal Transition 的一对一切换见下文。排序时请同时为数据设置稳定的 `id`。
- `htmlVersion` 可以是字符串、数字或回调。只有工厂引用、键和显式版本都不变时，才跳过工厂。版本应覆盖内容、样式和事件依赖。省略版本时每次都调用工厂，仍可原地更新 `previous` 并返回它。避免重复注册监听器。
- `emphasis.label`、`select.label` 和 `blur.label` 可单独配置工厂、键与版本。默认沿用普通状态的 HTML，指定 `renderMode: 'richText'` 可切回文字。独立模板在设置选项时创建，切换状态会替换挂载的节点。
- HTML 工厂、键或版本回调抛错时，当前标签使用文字回退，下次更新重试。此保护仅覆盖新增的 HTML 回调。SVG、SSR 以及不支持该 API 的浏览器会跳过所有 HTML 回调。
- 基准页面的 **Compare 500 label updates** 对比相同位图缓存配置下新建和复用节点的开销。每组预热两次，再取七次从 `setOption` 到绘制就绪的中位数。两种数据场景分别为全部不变和只改一个标签。时间受浏览器和机器负载影响，自动测试只对调用次数和渲染结果做断言。

## 组件和系列标签

在下列配置对象上设置 `renderMode: 'html'` 和 `htmlFormatter(params, previous)`。保留原文字配置用于不支持的环境。组件布局重建文字对象时，`previous` 可能为空。

| 配置 | 回调数据 |
| --- | --- |
| `title.textStyle`、`title.subtextStyle` | `text`、`target`、`componentIndex` |
| `xAxis.nameTextStyle`、`yAxis.nameTextStyle`、`radar.axisName` | `name`、`text`、`axisDim`、`axisIndex` |
| `gauge.title`、`gauge.detail` | 系列数据、`labelRole` 和目标字符串 `text`，HTML 数值更新到目标值，不逐帧插值 |
| `graph.edgeLabel`、`chord.edgeLabel`、`sankey.edgeLabel` | `dataType: 'edge'`，端点可从 `data` 读取 |
| `sankey.label`、`markLine.label`、`lines.label` | 节点或路径的数据参数，多段线路支持按路径长度定位中点 |
| `radar.label` | 额外提供 `dimensionIndex`、`indicatorName`、`dimensionValue` |
| `treemap.label`、`treemap.upperLabel` | `labelRole`、`availableWidth`、`availableHeight` |

地图、旭日图、主题河流、箱线图、K 线图和平行坐标也可使用系列标签。仅覆盖有独立图元的常规路径。批量绘制、渐进渲染和栅格化地理热力图没有逐条 HTML 标签。

## 画布内提示框

[组合图示例](https://susiwen8.github.io/echarts/gallery/#components) 使用 `tooltip.renderMode: 'htmlCanvas'`。已有的 `'html'` 模式保留外部 DOM 行为。画布内模式按 richText 规则定位并默认限制在画布内。鼠标交互需要 `enterable: true`。普通 formatter 可以返回节点、纯文字或通过回调异步更新。字符串不会解析为 HTML。浏览器缺少原生绘制能力时跳过 HTML 工厂，使用普通文字提示。

```js
chart.setOption({
    tooltip: {
        trigger: 'item', renderMode: 'htmlCanvas', enterable: true,
        formatter: '{b} · {c}',
        htmlFormatter(p, previous) {
            const button = previous || document.createElement('button');
            button.textContent = p.name + ' · ' + p.value;
            button.onclick = () => console.log(p.dataIndex);
            return button;
        }
    }
});
```

## 自动避让与跨图表动画

[避让示例](https://susiwen8.github.io/echarts/gallery/#avoidance) 使用系列标签的 `htmlLayout`。模块化构建需注册 `LabelLayout`。按优先级从高到低排布，其他固定的系列 HTML 标签占位。默认尝试原位、上、下、右、左。间距和最大偏移量以 CSS 像素计。无合适位置时默认隐藏，`overflow: 'keep'` 保留原位置。尺寸由外部内容改变后可调用 `chart.updateLabelLayout()`。

```js
const label = {
    show: true, renderMode: 'html', htmlFormatter: makeCard,
    htmlPriority: p => Number(p.value[2]),
    htmlLayout: {
        avoidOverlap: true, candidates: ['current', 'top', 'bottom'],
        gap: 4, maxShift: 16, overflow: 'hide', diagnostics: true
    }
};
// 将 label 传入 series 并完成布局后读取统计
const {moved, hidden, diagnostics} = chart.getHTMLLabelLayout();
```

[跨图表示例](https://susiwen8.github.io/echarts/gallery/lab.html#morph) 只有一个系列。启用 `universalTransition: true`，保持稳定的系列 id 或单一 seriesKey、唯一的数据 id、显式的 htmlKey 和同一个 htmlFormatter 函数。工厂更新并返回 previous 即可保留普通状态节点。支持柱状图、饼图、散点图之间的一对一转换。拆分、合并、键冲突、已卸载节点或更换工厂时不要依赖 DOM 身份。键盘聚焦标签后用左右方向键验证。

## 回归测试

在仓库根目录安装项目依赖后，运行 `npm test -- --runInBand htmlText` 可单独验证标签工厂、模式切换、节点归属和 SVG / SSR 降级。执行上面的浏览器构建后，可使用以下入口。

- [可视化与交互](../test/label-html-text.html?local) 使用 testHelper，验证鼠标悬停、点击、Tab、Enter 和双击选词。移除 local 参数可使用标准视觉回归工具选择的构建。
- [强制降级](./test.html?fallback) 仅在测试页面内禁用原生 API，检查 formatter 输出及 HTML 工厂调用次数。
- [像素对比](./test.html?baseline) 需要先准备下方的 6.1.0 参考包。在同一个浏览器中对普通和 rich 柱图标签进行完整 RGBA 比较，覆盖 DPR 1 和 2。
- [性能基准](./benchmark.html) 请在前台标签页运行。预热后，分别测试 100、500、1000、5000 个固定尺寸散点标签，记录第一次 setOption 到就绪的耗时、三次数据更新的耗时中位数、连续移动已有图元 20 帧的帧率。不同设备的结果不作为通过阈值。

已安装支持原生 API 的 Chrome 时，可从仓库根目录运行自动测试。

```sh
git show 6.1.0:dist/echarts.min.js > native-html-text/baseline.js
npm run build:html-text
tools=$(mktemp -d)
npm install --prefix "$tools" --no-save playwright@1.62.0
NODE_PATH="$tools/node_modules" node native-html-text/check.cjs chrome --benchmark
```

没有 6.1.0 标签的浅克隆可使用本分支未重新构建的 dist/echarts.min.js。CI 会校验参考包的 SHA-256。Chrome 任务要求走原生路径，并额外测试强制降级。其他任务依据引擎能力选择测试路径。Playwright WebKit 不能代替 Safari 真机验证。

Chromium 自动测试在 25 轮创建、清空和销毁后触发 GC，检查 100 个包装节点与按钮的弱引用。基准测试通过 CDP 采样 GC 后的 JS 堆，不计 GPU 显存和浏览器原生内存。手动运行时没有 CDP，内存字段为 null。复制测试拦截 copy 事件并核对选区，不读取系统剪贴板。

## 大量标签的动画

在初始化时为原生 HTML 标签选择绘制方式。默认保留原有绘制路径。以下示例在需要原生交互和整组移动时复用独立图层。

```js
const chart = echarts.init(dom, null, {
    renderer: 'canvas',
    htmlText: {cache: 'layer', willReadFrequently: true}
});
```

| 使用场景 | htmlText 配置 |
| --- | --- |
| 少量更新，保持原生绘制 | `{separateLayer: true}` |
| 整体平移，保留按钮和选词 | `{cache: 'layer', willReadFrequently: true}` |
| 独立移动，保留 DOM 命中 | `{cache: 'bitmap', willReadFrequently: true}` |
| 纯展示，无需点击、键盘焦点或选词 | `{cache: 'bitmap', willReadFrequently: true, interactive: false}` |

只拆分每个 zlevel 最上方连续的 HTML 标签。独立层会按变更范围选择局部重绘或全层重绘。完全离开视口的标签会解除 DOM 挂载，回到视口后重新挂载。数据格式化仍会执行，建议提供固定宽高。直接传入单张 Canvas 或者标签上方存在普通图元时，可能无法拆层。

位图模式按 DPR 缓存，最多使用一张与标签层等大的图集，超过 16 兆像素时跳过图集。放不下的标签、旋转缩放、裁剪、DOM 内容变化或几何更新 API 不可用时，可回到原生绘制。标签透明度沿用原配置。缓存和 Canvas 上下文提示可能影响文字抗锯齿与亚像素显示，建议对目标浏览器实测。关闭 interactive 后，原生 DOM 节点会被设为 inert。

[性能基准页](./benchmark.html) 可选择整组平移、相邻标签反向移动、仅移动一个标签，对比 richText、默认 HTML、整层缓存、交互图集和纯展示图集。移动帧率只统计 20 帧已有图元的更新。首次绘制、三次 setOption 更新中位数与内存单独列出。跨设备结果会有差异。

## 图形、刻度和图例

`graphic.elements`、`custom.renderItem` 以及两者的 `textContent` 支持 `type: 'html'`。
它是带原生文字回退的 Text。等价写法是 `type: 'text', renderMode: 'html'`。
始终通过 `style.text` 提供回退内容，选择不同图元类型时按 ECharts 的规则替换元素。
坐标轴和图例使用 `renderMode: 'html'`，普通 `formatter` 继续负责文字回退。
仅向可信的 DOM 工厂传入数据，使用 `textContent` 写入不可信文字。

```ts
const annotation = {
    id: 'station',
    type: 'html' as const,
    left: 16, top: 16,
    style: {text: 'Station'},
    htmlFormatter({text}: {text: string}, previous?: HTMLElement) {
        const node = previous || document.createElement('button');
        node.textContent = text;
        return node;
    }
};
```

| 入口 | htmlFormatter 的首个参数 |
| --- | --- |
| graphic 及附加文字 | id、name、text、componentIndex |
| custom 及附加文字 | 当前系列 getDataParams 的结果 |
| axisLabel | value、text、index、axisDim、axisIndex |
| legend | name、text、selected、color |
| legend.selectorLabel、emphasis.selectorLabel | type、text、componentIndex、state |
| legend.pageTextStyle（滚动图例） | current、total、text、componentIndex |
| dataZoom.textStyle（滑块） | value、text、handleIndex、componentIndex |
| toolbox.textStyle（图标悬停标题） | featureName、iconName、text、componentIndex |
| visualMap.textStyle | target（end、piece、handle、indicator）、value、text、index、componentIndex |
| timeline.label、progress.label、emphasis.label | value、text、dataIndex、currentIndex、state |
| axisPointer.label（含 tooltip.axisPointer） | value、text、axisDimension、axisIndex、seriesData |
| calendar.yearLabel、monthLabel、dayLabel | text、componentIndex、nameMap，另有年范围、月份或星期字段 |
| angleAxis.axisLabel | value、text、index、axisDim、axisIndex |
| gauge.axisLabel | value、text、index、seriesIndex |
| geo.label、geo.regions[i].label | name、status |
| matrix 的 x、y、body、corner 及单元格 label | componentType、componentIndex、name、value、coord、$vars、text |

在[组件联动示例](https://susiwen8.github.io/echarts/gallery/zh/lab.html#components)中切换季节，拖动滑块并点击颜色分段。悬停在柱子和重置图标上可以看到指示器和工具栏标签。以下配置沿用普通 formatter 生成的文字。

```js
const caption = {
    renderMode: 'html',
    htmlFormatter({text}, previous) {
        const tag = previous || document.createElement('span');
        tag.style.cssText = 'display:block;padding:2px 6px;background:#edf4ff;pointer-events:none';
        tag.textContent = text;
        return tag;
    }
};
chart.setOption({
    dataZoom: {type: 'slider', handleLabel: {show: true}, textStyle: caption},
    toolbox: {feature: {restore: {}}, textStyle: caption}
});
```

原有的 show、showTitle、showDetail 等开关仍决定是否显示。装饰标签建议使用 `pointer-events: none`，保留底层的鼠标交互。滚动图例的页数会受页码宽度影响，建议页码模板保持固定宽度。
本次覆盖具有独立文字图元的入口。图标、滑块形状、线条继续由 ZRender 绘制。没有独立文字的组件（例如 dataset、grid、brush）无需额外配置。

仅在支持的 Canvas 上调用工厂。返回 null、非法值或抛错时显示回退文本。
同一文本图元沿用同一工厂时，可从第二个参数复用节点。刻度及图例会随组件重建，不能依赖它们保持输入状态。
使用显式的 lang、dir 和 bdi 配置多语言内容。HTML 轴标签仍受 ECharts 的间隔、边界和重叠策略影响。
动态内容改变尺寸后需要按需触发图表整体重排。

开启 aria.label 后，交互式 HTML 图层存在时容器使用 group 并保留图表描述。
纯文字或 inert 图表继续使用 img。实际朗读情况需在目标平台的屏幕阅读器中验证。
