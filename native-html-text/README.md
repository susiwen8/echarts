# 原生 HTMLText 标签实验

基于 ECharts 6.1.0 和 [ZRender HTMLText 分支](https://github.com/susiwen8/zrender/tree/feat/native-html-text)，标签使用当前 Canvas 图层的 DOM 和 drawElementImage，保留按钮交互。无需 echarts-html-label 扩展。仓库 dist 中的上游发布文件不含新功能。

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

- 使用 series.label 的共享 setLabelStyle 流程，默认标签行为保持不变。htmlFormatter 收到系列格式化参数，需返回新的、未挂载的 HTMLElement。返回 null 时使用现有 formatter。字符串不作为 HTML 解析，外部文本请用 textContent 写入。
- ZRender Text 保留宿主定位和布局接口，创建可直接绘制的 HTMLText 子图元。也可以通过 echarts.graphic.HTMLText 单独创建叶子。固定 width、height 能避免同步 DOM 测量。更改节点 CSS 可在原框内重绘，尺寸改变后应通过 setOption 重新布局。
- SVG、SSR 和缺少浏览器 API 时不会调用 HTML 工厂。首帧可能短暂显示普通文字。每个 DOM 节点归属一个实际 Canvas，交互元素宜放在最上层，其他图层可能截获事件。
- 非 lazyUpdate 的 setOption 之后可等待 chart.whenHTMLTextReady(timeoutMs)，默认 2500 毫秒。返回值表示当前绘制是否完成，回退后没有等待项也会返回 true。超时或首次原生绘制失败返回 false。动画、异步字体和外部图片需另外等待。
- 含 HTML 的画布导出会合成已有图层。提高导出倍率不会额外增加原始像素细节，建议初始化时指定目标倍率。
- 当前覆盖普通系列标签，未扩展 axisLabel、图例和通用富文本语法。暂不支持独立的 emphasis HTML 模板、渐进渲染、虚拟图层交互和自动响应内容尺寸变化。大量标签需要另测性能。
