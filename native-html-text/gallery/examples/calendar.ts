function calendarOption(ctx: ComponentDemoContext): import('echarts/option').EChartsOption {
  const {step, width, zh, tag} = ctx;
  const compact = width < 510;
  const left = compact ? 43 : 74;
  const right = compact ? 8 : 28;
  const start = Date.UTC(2024, step * 3, 1);
  const end = Date.UTC(2024, step * 3 + 3, 1);
  const days = (end - start) / 86400000;
  // Each of these quarters starts on Monday. Use the same logical slot across updates.
  const diameter = Math.min(37, (width - left - right) / Math.ceil(days / 7) - 4);
  const monthly = [0, 0, 0];
  const rides = Array.from({length: days}, (_, i) => {
    const date = new Date(start + i * 86400000);
    const weekend = i % 7 >= 5;
    const distance = (weekend ? 19 : 4) + ((i * 23 + i * i * 3 + step * 13) % 22);
    monthly[date.getUTCMonth() % 3] += distance;
    return {
      id: 'ride-' + i,
      value: [date.toISOString().slice(0, 10), distance]
    };
  });
  const total = monthly.reduce((a, b) => a + b);
  const unit = zh ? ' 公里' : ' km';

  return {
    calendar: {
      left, right, top: 77, bottom: 73, cellSize: ['auto', 'auto'],
      range: [rides[0].value[0], rides[days - 1].value[0]],
      itemStyle: {color: '#f6f7fc', borderColor: '#fff', borderWidth: 3},
      splitLine: {lineStyle: {color: '#e1e4f2', width: 1}},
      yearLabel: {
        position: 'bottom', margin: 17, fontSize: 14, color: '#292c58',
        formatter: p => p.start + ' · ' + total.toLocaleString('en-US') + unit,
        renderMode: ctx.mode,
        htmlFormatter: (p, previous) => tag(p.text, 'cx-cal-year', previous)
      },
      monthLabel: {
        align: 'center', margin: 12, renderMode: ctx.mode,
        nameMap: zh ? ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月']
          : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
        htmlFormatter(p, previous) {
          const node = tag(p.text, 'cx-cal-month', previous);
          const sum = document.createElement('span');
          sum.textContent = monthly[(p.M - 1) % 3] + unit;
          node.append(sum);
          return node;
        }
      },
      dayLabel: {
        firstDay: 1, margin: compact ? 4 : 12, renderMode: ctx.mode,
        nameMap: zh ? ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
          : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        htmlFormatter(p, previous) {
          const node = tag(p.text, 'cx-cal-day', previous);
          node.dataset.weekend = String(p.day === 0 || p.day === 6);
          return node;
        }
      }
    },
    tooltip: {
      trigger: 'item', confine: true, renderMode: 'richText',
      formatter: p => {
        const item = Array.isArray(p) ? p[0] : p;
        return item.value[0] + ' · ' + item.value[1] + unit;
      }
    },
    series: [{
      id: 'rides', type: 'custom', coordinateSystem: 'calendar', data: rides, z: 4,
      encode: {time: 0, tooltip: 1},
      renderItem(params, api) {
        const [cx, cy] = api.coord([api.value(0)]);
        const distance = Number(api.value(1));
        const r = Math.max(2, diameter * Math.sqrt(distance / 40) / 2);
        return {
          type: 'group', children: [
            {type: 'circle', shape: {cx, cy, r}, transition: ['shape'],
              style: {fill: params.dataIndex % 7 >= 5 ? '#188470' : '#5145cd'}},
            {type: 'text', silent: true, style: {
              x: cx, y: cy, text: r >= 11 ? String(distance) : '', fill: '#fff',
              font: '600 11px system-ui', align: 'center', verticalAlign: 'middle'
            }}
          ]
        };
      }
    }]
  };
}
