function gaugeOption(ctx: ComponentDemoContext): import('echarts/option').EChartsOption {
  const charge = [25, 68, 92][ctx.step];
  const radius = Math.min(169, ctx.width / 2 - 66);
  const narrow = radius < 140;
  const stroke = narrow ? 13 : 18;
  return {
    series: [{
      type: 'gauge', id: 'battery', radius, center: ['50%', '49%'],
      startAngle: 214, endAngle: -34, min: 0, max: 100, splitNumber: 5,
      data: [{name: ctx.zh ? '电池电量' : 'Battery level', value: charge}],
      axisLine: {roundCap: true, lineStyle: {width: stroke, color: [[1, '#e8ecf6']]}},
      progress: {show: true, roundCap: true, width: stroke, itemStyle: {color: '#188470'}},
      splitLine: {distance: 6, length: 9, lineStyle: {width: 2, color: '#697392'}},
      axisTick: {distance: 6, length: 4, splitNumber: 4, lineStyle: {color: '#adb6cc'}},
      axisLabel: {
        // Move the HTML graduations just outside the arc, clear of the moving needle.
        distance: -65, color: '#38415b', fontWeight: 'bold', renderMode: ctx.mode,
        htmlFormatter({value, text}, previous) {
          const tag = ctx.tag(text, 'cx-gauge-tick', previous);
          tag.dataset.reached = String(value <= charge);
          return tag;
        }
      },
      pointer: {length: '62%', width: 7, itemStyle: {color: '#5145cd'}},
      anchor: {show: true, showAbove: true, size: 17,
        itemStyle: {color: '#fff', borderColor: '#5145cd', borderWidth: 5}},
      title: {
        offsetCenter: [0, '92%'], fontSize: 14, renderMode: ctx.mode,
        htmlFormatter({text}, previous) {
          const tag = ctx.tag(text, 'cx-gauge-title', previous);
          const battery = document.createElement('span');
          battery.style.setProperty('--charge', charge + '%');
          tag.prepend(battery);
          return tag;
        }
      },
      detail: {
        offsetCenter: [0, '52%'], formatter: '{value}%', width: 'auto', valueAnimation: true, padding: 0,
        color: '#242850', fontSize: narrow ? 30 : 44, renderMode: ctx.mode,
        htmlFormatter({text}, previous) {
          const tag = ctx.tag(text, 'cx-gauge-detail', previous);
          tag.dataset.narrow = String(narrow);
          return tag;
        }
      }
    }]
  };
}
