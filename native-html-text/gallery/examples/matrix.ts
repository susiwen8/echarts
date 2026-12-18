function matrixOption(ctx: ComponentDemoContext): import('echarts/option').EChartsOption {
  const {step, width, zh, tag} = ctx;
  const compact = width < 560;
  const inset = compact ? 5 : 22;
  const gutter = compact ? 62 : 113;
  const barWidth = Math.min(108, (width - 2 * inset - gutter) / 5 * 0.74);
  const days = zh ? ['周一', '周二', '周三', '周四', '周五'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const rooms = zh ? ['橡树', '云杉', '红枫', '白桦', '青松'] : ['Oak', 'Cedar', 'Maple', 'Birch', 'Pine'];
  const slots = rooms.flatMap((room, row) => days.map((day, col) => {
    const booked = 12 + (row * 17 + col * 31 + step * (24 + row * 11 + col * 3)) % 85;
    return {id: room + '-' + day, value: [col, row, booked]};
  }));
  const border = {borderColor: '#e7e9f3', borderWidth: 1};
  const header = {...border, color: '#f5f6fc'};

  return {
    matrix: {
      top: 15, bottom: 15, left: inset, right: inset,
      x: {
        data: days, levelSize: 62, itemStyle: header,
        label: {renderMode: ctx.mode, htmlFormatter: (p, prev) => tag(p.text, 'cx-mat-day', prev)}
      },
      y: {
        data: rooms, levelSize: gutter, itemStyle: header,
        label: {
          renderMode: ctx.mode,
          htmlFormatter: (p, prev) => tag(p.text, compact ? 'cx-mat-room small' : 'cx-mat-room', prev)
        }
      },
      corner: {
        data: [{coord: [-1, -1], value: zh ? '会议室' : 'Room'}],
        itemStyle: {...border, color: '#e9e6ff'},
        label: {renderMode: ctx.mode, htmlFormatter: (p, prev) => tag(p.text, 'cx-mat-corner', prev)}
      },
      body: {
        data: slots.map(({value: [x, y, booked]}) => ({
          coord: [x, y], value: booked + '%',
          itemStyle: {color: booked >= 75 ? '#eefaf6' : '#fff'}
        })),
        itemStyle: border,
        label: {
          renderMode: ctx.mode, color: '#343956', fontWeight: 600,
          htmlFormatter(p, previous) {
            const node = tag(p.text, 'cx-mat-cell', previous);
            node.dataset.high = String(parseInt(p.text, 10) >= 75);
            return node;
          }
        }
      }
    },
    // The matrix owns all text. Only the bar geometry changes during each transition.
    series: [{
      id: 'booked', type: 'custom', coordinateSystem: 'matrix', silent: true, z: 4, data: slots,
      renderItem(params, api) {
        const [x, y] = api.coord([api.value(0), api.value(1)]);
        const booked = Number(api.value(2));
        const shape = {x: x - barWidth / 2, y: y + 17, height: 5, r: 2.5};
        return {
          type: 'group',
          children: [
            {type: 'rect', shape: {...shape, width: barWidth}, style: {fill: '#e8eaf4'}},
            {
              type: 'rect', shape: {...shape, width: barWidth * booked / 100},
              style: {fill: booked >= 75 ? '#188470' : '#5145cd'},
              transition: ['shape'], enterFrom: {shape: {width: 0}}
            }
          ]
        };
      }
    }]
  };
}
