// The gallery runs against the native ECharts and ZRender forks only.
type HtmlPosition = 'current' | 'top' | 'bottom' | 'left' | 'right';
type LayoutStats = ReturnType<ChartInstance['getHTMLLabelLayout']>;
type ChartInstance = import('echarts').ECharts;
type LabelTarget = 'series'|'title'|'subtext'|'legend'|'xAxis'|'yAxis'|'markPoint'|'markLine';
interface LabelParams {
  dataIndex:number;
  name:string;
  target:LabelTarget;
  componentIndex:number;
  seriesIndex:number;
  seriesType?:string;
  labelRole?:'label'|'edgeLabel'|'title'|'detail'|'upperLabel';
  edge?:{source:string|number;target:string|number};
  data:unknown;
  value:unknown;
  state:string;
  availableWidth?:number;
  availableHeight?:number;
  indicatorName?:string;
  dimensionValue?:unknown;
  dimensionIndex?:number;
}
type LabelRenderer = (params:LabelParams,previous?:HTMLElement)=>HTMLElement|null;
type NativeOption = Record<string,any>;
type GalleryResult = {mode:'native'|'html'|'cancelled';rendered:number;reused:number;
  reason?:string;layout?:LayoutStats};

const lastNodes = new WeakSet<Element>();

async function settleNative(instance:ChartInstance,job:number,updating=false):Promise<GalleryResult> {
  while (updating && job===revision && !instance.getZr().animation.isFinished()) {
    await new Promise(requestAnimationFrame);
  }
  const cancelled:GalleryResult={mode:'cancelled',rendered:0,reused:0};
  if (job!==revision) return cancelled;
  if (!html || !supported) {
    instance.getZr().refreshImmediately();
    return {mode:'native',rendered:0,reused:0};
  }
  const ready=await instance.whenHTMLTextReady(10000);
  if (job!==revision) return cancelled;
  if (!ready) throw Error('HTMLText paint timed out');
  const layout=instance.getHTMLLabelLayout();
  const visible=instance.getDom().querySelectorAll('canvas [drawable]');
  let reused=0;
  for (const node of visible) {
    if (lastNodes.has(node)) reused++;
    lastNodes.add(node);
  }
  return {mode:visible.length?'html':'native',reason:visible.length?undefined:'empty',
    rendered:visible.length-reused,reused,layout:layout.diagnostics || layout.moved || layout.hidden ? layout : undefined};
}
