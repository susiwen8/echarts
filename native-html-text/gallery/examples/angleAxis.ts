function angleAxisOption(ctx: ComponentDemoContext): import('echarts/option').EChartsOption {
  const directions = ctx.zh
    ? ['北', '东北', '东', '东南', '南', '西南', '西', '西北']
    : ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  // Each observation period totals 100%. Keep the radial scale fixed across periods.
  const shares = [
    [16, 28, 19, 9, 6, 4, 7, 11],
    [6, 9, 13, 18, 27, 15, 8, 4],
    [11, 7, 4, 5, 9, 14, 29, 21]
  ][ctx.step];
  const peak = shares.indexOf(Math.max(...shares));
  const small = ctx.width < 520;
  const radius = Math.min(184, ctx.width / 2 - (small ? 57 : 98));
  return {
    polar: {radius: [radius * 0.24, radius]},
    // Leave half a sector before north so the first bar faces straight up.
    angleAxis: {
      type: 'category', data: directions, startAngle: 112.5, clockwise: true, boundaryGap: true,
      axisTick: {show: false}, axisLine: {show: false},
      splitLine: {show: true, lineStyle: {color: '#dce2ef'}},
      axisLabel: {
        interval: 0, margin: small ? 7 : 12, color: '#28395b', fontWeight: 'bold',
        formatter: (name, index) => name + (small ? '\n' : ' ') + shares[index] + '%',
        renderMode: ctx.mode,
        htmlFormatter({index}, previous) {
          const tag = ctx.tag(directions[index], 'cx-angle-label', previous);
          tag.dataset.peak = String(index === peak);
          tag.dataset.small = String(small);
          const value = document.createElement('strong');
          value.textContent = shares[index] + '%';
          tag.append(value);
          return tag;
        }
      }
    },
    radiusAxis: {
      min: 0, max: 30, interval: 10, axisTick: {show: false}, axisLine: {show: false},
      axisLabel: {show: false}, splitLine: {lineStyle: {color: '#dce2ef'}},
      splitArea: {show: true, areaStyle: {color: ['#f0f3fc', '#f8f9fe']}}
    },
    title: {
      text: directions[peak], left: 'center', top: 'middle', padding: 0,
      textStyle: {fontSize: small ? 14 : 21, fontWeight: 'bold', color: '#147565'}
    },
    series: [{
      id: 'wind', type: 'bar', coordinateSystem: 'polar', barWidth: '84%',
      data: shares.map((value, i) => ({
        value, name: directions[i],
        itemStyle: {color: i === peak ? '#188470' : value >= 14 ? '#5145cd' : '#9898e7'}
      }))
    }]
  };
}
