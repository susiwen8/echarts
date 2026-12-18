// Adapted from echarts-html-label under MIT. See LICENSE-MIT.txt.


// ECharts 6 adapters. Only patch hosts whose identity can be verified.
type Style = Record<string,any>;
interface Rect {x:number;y:number;width:number;height:number}
interface Geometry {
  getBoundingRect?():Rect;
  getComputedTransform?():ArrayLike<number>|null;
  ignore?:boolean;
  invisible?:boolean;
  markRedraw?():void;
}
interface NativeText extends Geometry {
  setStyle(style:Style):void;
  zlevel?: number;
  childrenRef?(): Array<Geometry & {style?:Style}>;
  currentStates?:string[];
  clearStates(noAnimation:boolean):void;
  useStates(states:string[],noAnimation:boolean):void;
  style:Style;
  useStyle(style:Style):void;
  ensureState(name:string):{style?:Style};
}
interface Host extends Geometry {
  textConfig?:{offset?:number[];origin?:unknown;rotation?:number;local?:boolean};
  setTextConfig?(config:{offset?:number[]}):void;
  getTextGuideLine?(): (Geometry & {
    shape?:{points?:number[][]};
    setShape?(name:string,points:number[][]):void;
  }) | null;
  type?:string;
  traverse?(cb:(child:Host)=>void):void;
  children?():Host[];
  getTextContent?():NativeText|null;
  getSymbolPath?():Host;
}
interface Data {
  tree?:{root?:{dataIndex:number}};
  getItemLayout?(i:number):unknown;
  count():number;
  getItemGraphicEl(i:number):Host|undefined;
  getItemModel(i:number):{get(path:string[]):unknown};
  getDimension(dim:number):string;
  get(dim:string,i:number):unknown;
}
type Role = NonNullable<LabelParams['labelRole']>;
interface Model {
  seriesIndex:number;
  subType:string;
  pipelineContext?:{large?:boolean;progressiveRender?:boolean};
  option:Style;
  isAnimationEnabled?():boolean;
  getData():Data;
  getEdgeData?():Data;
  getDataParams(i:number,dataType?:string):Record<string,any>;
  coordinateSystem?:{getIndicatorAxes?():{name:string}[]};
}
interface Api {
  getDom():HTMLElement;
  getZr():{
    getWidth?():number;
    getHeight?():number;
    animation?:{isFinished():boolean};
    painter:{getType():string};
    refreshImmediately():void;
  };
  on?(name:string,handler:()=>void):void;
  off?(name:string,handler:()=>void):void;
  isDisposed():boolean;
  isSSR?():boolean;
  updateLabelLayout?():void;
  getViewOfSeriesModel?(model:Model):{group?:Host}|undefined;
  getViewOfComponentModel?(model:Component):{group?:Host}|undefined;
}
interface Tick {formattedLabel:string;rawLabel:string;tickValue?:number;tick?:{value:number}}
interface Component {
  option:Style;
  axis?:{type:string;getViewLabels?():Tick[]};
  getData?():{get(key:string):unknown}[];
}
interface Global {
  option?:Style;
  eachSeries(cb:(s:Model)=>void):void;
  getComponent?(type:string,index?:number):Component|undefined;
}

function isText(host:Host):host is Host & NativeText {
  const el = host as Partial<NativeText>;
  return host.type==='text' && !!el.style && typeof el.useStyle==='function' && typeof el.ensureState==='function';
}

function paramsFor(series:Model,data:Data,index:number,dataType?:string):LabelParams {
  const p = series.getDataParams(index,dataType);
  return {...p,target:'series',componentIndex:p.seriesIndex,seriesIndex:p.seriesIndex,
    dataIndex:p.dataIndex,name:String(p.name ?? ''),data:p.data,value:p.value,state:'normal'};
}

interface TreeLayout {width:number;height:number;borderWidth:number;upperLabelHeight:number}
type Emit = (text:NativeText,role:Role,current:()=>boolean,extra?:Partial<LabelParams>,host?:Host)=>void;

// Graph maps a link's label to the parent edgeLabel. Sankey reads edgeLabel directly.
function edgeHosts(series:Model,emit:(text:NativeText,params:LabelParams,current:()=>boolean,host:Host)=>void) {
  if (series.subType!=='graph' && series.subType!=='sankey') return;
  const data=series.getEdgeData?.();
  if (!data || data===series.getData()) return;
  const key=series.subType==='graph'?'label':'edgeLabel';
  for(let i=0;i<data.count();i++){
    const host=data.getItemGraphicEl?.(i);
    const text=host?.getTextContent?.();
    if (!host || !text || !data.getItemModel(i).get([key,'show'])) continue;
    const p=paramsFor(series,data,i,'edge');
    const link=p.data as {source?:string|number;target?:string|number}|undefined;
    emit(text,{...p,labelRole:'edgeLabel',
      edge:link?.source!=null && link.target!=null ? {source:link.source,target:link.target} : undefined},
      ()=>data.getItemGraphicEl(i)===host && host.getTextContent?.()===text,host);
  }
}
function hosts(series:Model,api:Api,data:Data) {
  const type = series.subType;
  if (type==='gauge') {
    // Gauge captions are grouped by row. Axis numbers are outside those groups.
    const view = api.getViewOfSeriesModel?.(series);
    const candidates = view?.group?.children?.().map(group=>group.children?.())
      .filter(rows=>rows?.length===data.count() && rows.every(row=>row.type==='group'
        && row.children?.().every(isText))) ?? [];
    const rows = candidates.length===1 ? candidates[0] : undefined;
    return (i:number,emit:Emit)=>{
      const row = rows?.[i];
      const children = row?.children?.();
      if (!children) return;
      const item = data.getItemModel(i);
      const roles = (['title','detail'] as const).filter(role=>item.get([role,'show']));
      if (roles.length!==children.length) return;
      roles.forEach((role,j)=>{
        const host = children[j];
        if (!isText(host) || (role==='detail' && series.isAnimationEnabled?.() && item.get(['detail','valueAnimation']))) return;
        emit(host,role,()=>row?.children?.()[j]===host);
      });
    };
  }
  const axes = type==='radar' ? series.coordinateSystem?.getIndicatorAxes?.() : undefined;
  return (i:number,emit:Emit)=>{
    if (type==='treemap' && data.tree?.root?.dataIndex===i) return;
    const root = data.getItemGraphicEl?.(i);
    if (!root) return;
    const vertices:Host[] = [];
    function visit(host:Host,dim?:number) {
      const text = host.getTextContent?.();
      if (!text) return;
      const current = ()=>data.getItemGraphicEl(i)===root && host.getTextContent?.()===text;
      if (type==='radar') {
        if (dim===undefined) return;
        emit(text,'label',current,{dimensionIndex:dim,indicatorName:axes?.[dim]?.name,
          dimensionValue:data.get(data.getDimension(dim),i)});
      } else if (type==='treemap') {
        const upper = host===root;
        const layout = data.getItemLayout?.(i) as TreeLayout|undefined;
        const inset = (layout?.borderWidth ?? 0)*2;
        emit(text,upper?'upperLabel':'label',current,layout ? {
          availableWidth:Math.max(0,layout.width-inset),
          availableHeight:Math.max(0,upper ? layout.upperLabelHeight : layout.height-inset)
        } : undefined);
      } else emit(text,'label',current,undefined,host);
    }
    if (type==='radar') {
      // Symbols are emitted in indicator order. A missing symbol makes the mapping ambiguous.
      root.traverse?.(child=>{ if (child.getTextContent?.()) vertices.push(child); });
      if (vertices.length===axes?.length) vertices.forEach(visit);
    } else if (type==='map' || type==='effectScatter' || type==='pictorialBar' || type==='treemap') {
      visit(root);
      root.traverse?.(child=>{ if (child!==root) visit(child); });
    } else visit(root.getTextContent?.() ? root : root.getSymbolPath?.() ?? root);
  };
}

type ComponentEmit = (text:NativeText,params:LabelParams,current:()=>boolean)=>void;
function componentHosts(model:Global,api:Api,target:LabelTarget,index:number,emit:ComponentEmit) {
  if (target==='series') return;
  if (target==='markPoint' || target==='markLine') {
    // Resolve the marker model through the registered component class, without deep imports.
    const component = model.getComponent?.(target);
    const marker = component?.constructor as {getMarkerModelFromSeries?(s:Model,t:string):Model|undefined}|undefined;
    if (!marker?.getMarkerModelFromSeries) return;
    model.eachSeries(series=>{
      if (series.seriesIndex!==index) return;
      const source = marker.getMarkerModelFromSeries?.(series,target);
      const data = source?.getData?.();
      if (!source || !data) return;
      for (let i=0;i<data.count();i++) {
        const root = data.getItemGraphicEl?.(i);
        const host = root?.getTextContent?.() ? root : root?.getSymbolPath?.();
        const text = host?.getTextContent?.();
        if (!text || data.getItemModel(i).get(['label','show'])===false) continue;
        const p = source.getDataParams(i);
        emit(text,{...p,target,seriesIndex:index,componentIndex:index,state:'normal',dataIndex:p.dataIndex,
          name:String(p.name??''),data:p.data,value:p.value},
          ()=>data.getItemGraphicEl(i)===root && host?.getTextContent?.()===text);
      }
    });
    return;
  }
  const component = model.getComponent?.(target==='subtext'?'title':target,index);
  if (!component || component.option.show===false) return;
  const group = api.getViewOfComponentModel?.(component)?.group;
  if (!group?.traverse) return;
  const texts:NativeText[] = [];
  group.traverse(el=>{ if (isText(el)) texts.push(el); });
  const add = (text:NativeText,dataIndex:number,value:unknown,data:unknown=value)=>{
    emit(text,{target,componentIndex:index,seriesIndex:-1,dataIndex,value,data,name:String(value),
      state:'normal'},()=>api.getViewOfComponentModel?.(component)?.group===group);
  };
  if (target==='title' || target==='subtext') {
    const value = component.option[target==='title'?'text':'subtext'];
    const text = texts[target==='title'?0:1];
    if (value && text && text.style.text===value) add(text,0,value);
  } else if (target==='legend') {
    const names = component.getData?.().map(item=>item.get('name')).filter(Boolean);
    if (names?.length===texts.length) texts.forEach((text,i)=>add(text,i,names[i]));
  } else {
    const axis = component.axis;
    if (!axis || !['category','value'].includes(axis.type)) return;
    const ticks = axis.getViewLabels?.();
    if (!ticks) return;
    // Match the rendered labels, skipping the axis name. v6.0 and v6.1 use different tick shapes.
    let cursor = 0;
    ticks.forEach((tick,i)=>{
      const n = tick.tick?.value ?? tick.tickValue;
      if (n===undefined) return;
      const text = texts[cursor];
      if (!text || String(text.style.text)!==String(tick.formattedLabel)) return;
      cursor++;
      if (axis.type==='category') {
        const data = component.option.data?.[n] ?? tick.rawLabel;
        add(text,n,data?.value ?? data,data);
      } else add(text,i,n);
    });
  }
}
