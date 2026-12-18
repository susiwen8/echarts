// Six fictional districts. Each GeoJSON feature defines its own label anchor.
function geoOption(ctx: ComponentDemoContext): import('echarts/option').EChartsOption {
  const api = (window as unknown as {echarts: typeof import('echarts')}).echarts;
  const names = ctx.zh ? ['西丘', '北园', '半岛', '南湾', '老城', '东港']
    : ['West Hill', 'Gardens', 'The Point', 'Bayview', 'Old Town', 'East Port'];
  const values = [[64, 42, 87, 32, 78, 48], [35, 81, 46, 72, 56, 93], [82, 54, 32, 49, 94, 66]][ctx.step];
  const anchors = [[16, 43], [45, 47], [76, 43], [18, 17], [47, 15], [74, 15]];
  const outlines = [
    [[0,38],[6,47],[5,51],[18,59],[29,56],[34,44],[28,38],[30,33],[18,34],[7,30],[1,32]],
    [[29,56],[38,61],[47,60],[52,64],[60,58],[58,50],[63,42],[57,35],[49,36],[39,32],[30,33],[28,38],[34,44]],
    [[60,58],[73,55],[80,57],[89,50],[93,44],[89,40],[94,36],[82,30],[70,31],[57,35],[63,42],[58,50]],
    [[7,27],[18,31],[30,30],[34,24],[28,16],[32,7],[19,4],[13,8],[6,7],[3,16]],
    [[30,30],[39,29],[49,33],[57,32],[61,24],[57,18],[62,10],[57,3],[44,0],[32,7],[28,16],[34,24]],
    [[57,32],[70,28],[82,27],[90,21],[87,15],[91,12],[83,6],[76,8],[65,4],[62,10],[57,18],[61,24]]
  ];
  const map = 'demo-harbour';
  if (!api.getMap(map)) {
    api.registerMap(map, {type: 'FeatureCollection', features: outlines.map((ring, i) => ({
      type: 'Feature', properties: {name: names[i], cp: anchors[i]},
      geometry: {type: 'Polygon', coordinates: [[...ring, ring[0]]]}
    }))});
  }
  const compact = ctx.width < 500;
  const label = {
    show: true, renderMode: ctx.mode, fontSize: compact ? 10 : 13, lineHeight: 16,
    formatter: ({name}: {name: string}) => name + '\n' + values[names.indexOf(name)] + '%',
    htmlFormatter({name, status}: {name: string; status: string}, previous?: HTMLElement) {
      const node = ctx.tag(name, 'cx-geo-label', previous);
      node.dataset.state = status;
      node.dataset.compact = String(compact);
      const value = document.createElement('strong');
      value.textContent = values[names.indexOf(name)] + '%';
      node.append(value);
      return node;
    }
  };
  const width = Math.min(790, ctx.width * .96);
  return {
    geo: {
      map, selectedMode: 'single', left: 'center', top: 'middle', width,
      height: Math.min(445, width * 1.02), label,
      itemStyle: {borderColor: '#ffffff', borderWidth: 3},
      regions: names.map((name, i) => ({name, itemStyle: {
        areaColor: ['#efedff', '#dfdcff', '#cac5f9', '#aba6f0'][Math.floor(values[i] / 25)]
      }})),
      emphasis: {label, itemStyle: {areaColor: '#c0eee5'}},
      select: {label, itemStyle: {areaColor: '#84d8c7'}}
    },
    series: [{
      id: 'occupied', type: 'scatter', coordinateSystem: 'geo', silent: true,
      symbol: 'roundRect', symbolOffset: [0, compact ? 22 : 31],
      itemStyle: {color: '#5145cd', opacity: .95},
      data: anchors.map((point, i) => ({
        name: names[i], value: [...point, values[i]], symbolSize: [values[i] * (compact ? .62 : 1.04), 6]
      }))
    }]
  };
}
