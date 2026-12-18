import { renderers } from './labels';
declare const echarts: typeof import('echarts');
const el = (id: string) => document.getElementById(id)!;
const chart = echarts.init(el('chart'), null, {renderer:'canvas',devicePixelRatio:3});
const supported = 'content' in HTMLCanvasElement.prototype &&
  'drawElementImage' in CanvasRenderingContext2D.prototype;
const mounted = new Map<number,{key:string,node:HTMLElement,dispose:()=>void}>();
const colors = {vue:'#12a178', react:'#168ac7', svelte:'#ee692e'};
const data = [721, 582, 933, 667, 815];
const cities = ['杭州','上海','广州','成都','深圳'];
let revision = 0;
let declarative = true;

function active() {
  const name = location.hash.slice(1);
  return name === 'svelte' || name === 'react' ? name : 'vue';
}

async function update(edit = false) {
  const save = el('save') as HTMLButtonElement;
  save.disabled = true;
  const job = ++revision;
  const framework = active();
  const color = colors[framework];
  const narrow = chart.getWidth() < 610;
  const city = {type:'category', data:cities} as const;
  const value = {type:'value', min:0, max:1000} as const;
  const native = {show:true, position:narrow ? 'right' as const : 'top' as const, formatter:'{c}'};
  let reused=0;
  // notMerge creates new label owners. A native formatter can only
  // return a detached root or the previous node of the same owner.
  for (const entry of mounted.values()) entry.node.remove();
  if (supported) data.forEach((amount,i)=>{
    const key=framework+'-'+amount;
    const previous=mounted.get(i);
    if (previous?.key===key) { reused++; return; }
    previous?.dispose();
    const node=document.createElement('div');
    mounted.set(i,{key,node,dispose:renderers[framework](node,amount)});
  });
  const option = {
    animation: edit && !matchMedia('(prefers-reduced-motion: reduce)').matches,
    animationDuration: 0, animationDurationUpdate: 520, animationEasingUpdate: 'cubicInOut' as const,
    grid: {left:52, top:48, bottom:44, right:narrow ? 86 : 30},
    xAxis: narrow ? value : city,
    yAxis: narrow ? city : value,
    series: [{
      id:'cities', type:'bar' as const, data:data.slice(), barMaxWidth:46,
      itemStyle:{color, borderRadius:5},
      label: !supported ? native : declarative ? {
        ...native, renderMode:'html' as const,
        htmlFormatter: (p:{dataIndex:number}) => mounted.get(p.dataIndex)!.node
      } : {show:false}
    }]
  };
  for (const link of document.querySelectorAll<HTMLAnchorElement>('#frameworks a')) {
    if (link.hash === '#'+framework) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  el('status').dataset.mode='pending';
  el('stats').textContent = '';
  el('status').textContent = '正在绘制…';
  const start = performance.now();
  // The grid is fixed during a data edit. Submit bars and graphic labels
  // in one frame so the second setOption cannot restart the bar transition.
  const graphics = () => ({elements:data.map((amount,i)=>{
      const [x,y]=chart.convertToPixel({seriesIndex:0},narrow ? [amount,i] : [i,amount]);
      return {
        type:'html' as const, id:'city'+i, z:10,
        transition: narrow ? 'x' as const : 'y' as const,
        left:narrow ? x+5 : x-39, top:narrow ? y-15 : y-36,
        style:{width:78,height:30,text:String(amount)},
        htmlFormatter:()=>mounted.get(i)!.node
      };
    })});
  const graphic = supported && !declarative;
  if (edit && graphic) chart.setOption({...option, graphic:graphics()});
  else {
    chart.setOption(option, {notMerge:!edit});
    if (graphic) chart.setOption({graphic:graphics()});
  }
  while (edit && job === revision && !chart.getZr().animation.isFinished()) {
    await new Promise(requestAnimationFrame);
  }
  if (job !== revision) return;
  const ready=supported && await chart.whenHTMLTextReady(10000);
  if (job !== revision) return;
  save.disabled = false;
  el('status').dataset.mode=ready ? 'html' : 'native';
  el('status').textContent=ready ? 'HTML-in-Canvas' : '原生标签';
  el('stats').textContent='新绘制 '+(mounted.size-reused)+' · 复用 '+reused
    +' · '+(performance.now()-start).toFixed(1)+' ms';
  el('notice').textContent=!supported ? '此浏览器不支持 HTML-in-Canvas，图表保留原生数值标签，组件未挂载。'
    : ready ? '' : 'HTMLText paint timed out';
}
for (const id of ['declarative','imperative']) {
  el(id).onclick = () => {
    if (declarative === (id==='declarative')) return;
    declarative = id==='declarative';
    el('declarative').setAttribute('aria-pressed',String(declarative));
    el('imperative').setAttribute('aria-pressed',String(!declarative));
    el('method').textContent = declarative ? 'chart.setOption' : 'graphic.elements';
    void update();
  };
}
el('again').onclick = () => { void update(); };
el('change').onclick = () => { data[0] = data[0]===721 ? 854 : 721; void update(true); };
el('save').onclick = async () => {
  await chart.whenHTMLTextReady(10000);
  const a = document.createElement('a');
  a.href = chart.getDataURL({pixelRatio:3,backgroundColor:'#fff'});
  a.download = active()+'-labels.png';
  a.click();
};
window.addEventListener('resize',()=>{ chart.resize(); void update(); });
window.addEventListener('hashchange',()=>{ void update(); });
void update();
