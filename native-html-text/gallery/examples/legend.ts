// Scroll the native legend or use either selector to change the visible lines.
function legendOption(ctx: ComponentDemoContext): import('echarts/option').EChartsOption {
  const routes = ctx.zh ? ['湖滨', '花园', '机场', '码头', '博物馆', '北门', '运河', '大学', '西山', '体育馆']
    : ['Lake', 'Park', 'Airport', 'Pier', 'Museum', 'North', 'Canal', 'Campus', 'Hills', 'Arena'];
  const values = [[84, 61, 49, 35, 76, 38, 56, 67, 28, 49],
    [42, 78, 58, 64, 94, 29, 68, 30, 82, 71], [77, 41, 83, 57, 35, 65, 50, 79, 38, 89]][ctx.step];
  const colors = ['#5145cd', '#9589ed', '#0b8276', '#55b9a4', '#2378b4',
    '#83b4e4', '#c9673c', '#f2b35e', '#ad5483', '#dc8db6'];
  const narrow = ctx.width < 530;
  // Reserve fixed slots for the counter and selectors and show only complete items.
  const slot = narrow ? 79 : 120;
  const controls = narrow ? 174 : 184;
  const count = Math.min(5, Math.max(1, Math.floor((ctx.width - 18 - controls) / slot)));
  const tag = ({text}: {text: string}, previous?: HTMLElement) => ctx.tag(text, 'cx-legend-action', previous);
  return {
    color: colors,
    legend: {
      id: 'routes', type: 'scroll', orient: 'horizontal', top: 13, animationDurationUpdate: 0, left: 'center',
      width: controls + count * slot, itemWidth: 9, itemHeight: 9, icon: 'circle',
      itemGap: narrow ? 7 : 18, pageButtonGap: narrow ? 4 : 15, pageIconSize: narrow ? 10 : 14,
      selectorButtonGap: 4, selectorItemGap: 5,
      selector: [{type: 'all', title: ctx.zh ? '全选' : 'All'}, {type: 'inverse', title: ctx.zh ? '反选' : 'Invert'}],
      selectorLabel: {renderMode: ctx.mode, htmlFormatter: tag},
      emphasis: {selectorLabel: {htmlFormatter: ({text}, prev) => ctx.tag(text, 'cx-legend-action hover', prev)}},
      pageTextStyle: {renderMode: ctx.mode, htmlFormatter: ({text}, prev) => ctx.tag(text, 'cx-legend-page', prev)},
      renderMode: ctx.mode,
      htmlFormatter({name, selected}, prev) {
        const item = ctx.tag(name, 'cx-legend-route', prev);
        item.dataset.muted = String(!selected);
        item.style.width = narrow ? '58px' : '88px';
        if (!narrow) {
          const number = document.createElement('b');
          number.textContent = String(values[routes.indexOf(name)]);
          item.append(number);
        }
        return item;
      }
    },
    tooltip: {trigger: 'item', formatter: '{b} · {c}k ({d}%)'},
    series: [{
      id: 'riders', type: 'pie', center: ['50%', '55%'],
      radius: narrow ? ['28%', '50%'] : ['39%', '71%'], padAngle: 1.4, minShowLabelAngle: 8,
      itemStyle: {borderRadius: 5}, labelLine: {length: narrow ? 7 : 14, length2: narrow ? 5 : 12},
      label: {formatter: '{b}\n{c}k', color: '#38425b', fontSize: narrow ? 11 : 13,
        lineHeight: 17, edgeDistance: 5, bleedMargin: 2, distanceToLabelLine: 4},
      data: routes.map((name, i) => ({name, value: values[i]}))
    }]
  };
}
