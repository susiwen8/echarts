(() => {
  const el = (id) => document.getElementById(id);
  const en = document.documentElement.lang === "en";
  const names = en ? ["North", "East", "South", "West"] : ["\u5317\u533A", "\u4E1C\u533A", "\u5357\u533A", "\u897F\u533A"];
  const values = [70, 55, 84, 62];
  const zr = zrender.init(el("chart"), { devicePixelRatio: 2 });
  const barHeight = (i) => values[i] * 2.4;
  const baseline = 310;
  const width = 64;
  const height = 34;
  let revision = 0;
  let clicks = 0;
  function label(i, interactive) {
    const node = document.createElement(interactive ? "button" : "span");
    node.className = "counter";
    node.textContent = String(values[i]) + (interactive ? " +" : "");
    if (interactive) node.setAttribute("aria-label", names[i] + " +1");
    return node;
  }
  async function snapshot(i) {
    const scratch = document.createElement("canvas");
    scratch.setAttribute("content", "drawable");
    scratch.inert = true;
    scratch.width = width * 2;
    scratch.height = height * 2;
    scratch.style.cssText = "position:fixed;left:0;top:0;opacity:0;pointer-events:none;width:64px;height:34px";
    const ctx = scratch.getContext("2d");
    const node = label(i, false);
    node.setAttribute("drawable", "");
    node.style.cssText = "position:absolute;left:0;top:0";
    scratch.append(node);
    const image = document.createElement("canvas");
    image.width = scratch.width;
    image.height = scratch.height;
    try {
      await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(Error("Canvas paint timeout")), 5e3);
        scratch.addEventListener("paint", () => {
          clearTimeout(timer);
          try {
            ctx.drawElementImage(node, 0, 0, image.width, image.height);
            image.getContext("2d").drawImage(scratch, 0, 0);
            resolve();
          } catch (error) {
            reject(error);
          }
        }, { once: true });
        document.body.append(scratch);
        scratch.requestPaint?.();
      });
      return image;
    } finally {
      scratch.remove();
      scratch.width = scratch.height = 0;
    }
  }
  async function draw() {
    const job = ++revision;
    const mode = ["live", "snapshot"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "auto";
    const supported = zrender.supportsHTMLText();
    document.querySelectorAll("nav a").forEach((a) => {
      if (a.getAttribute("href") === "#" + mode) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    el("hint").textContent = !supported ? en ? "HTML-in-Canvas unavailable. Showing text." : "\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 HTML-in-Canvas\uFF0C\u5DF2\u663E\u793A\u666E\u901A\u6587\u5B57\u3002" : mode === "snapshot" ? en ? "All four values are bitmaps. Switch to Auto or Live DOM to edit." : "\u56DB\u4E2A\u6570\u503C\u90FD\u5DF2\u7ED8\u5236\u6210\u4F4D\u56FE\u3002\u5207\u6362\u5230 Auto \u6216 Live DOM \u53EF\u4EE5\u7F16\u8F91\u3002" : mode === "live" ? en ? "Inspect four canvas children. Click + or press Tab and Enter to edit." : "\u5728 Canvas \u4E0B\u53EF\u4EE5\u5BA1\u67E5\u56DB\u4E2A\u8282\u70B9\u3002\u70B9\u51FB + \u6216\u6309 Tab \u548C Enter \u66F4\u65B0\u6570\u503C\u3002" : en ? "Two live buttons and two bitmaps. Try Tab and Enter." : "\u4E24\u4E2A\u6309\u94AE\u4FDD\u7559\u771F\u5B9E\u8282\u70B9\uFF0C\u4E24\u4E2A\u9759\u6001\u6570\u503C\u4F7F\u7528\u4F4D\u56FE\u3002\u8BD5\u8BD5 Tab \u548C Enter\u3002";
    zr.clear();
    const step = zr.getWidth() / 4;
    const w = Math.min(70, step * 0.62);
    await Promise.all(values.map(async (value, i) => {
      const x = step * (i + 0.5);
      const bar = new zrender.Rect({
        shape: { x: x - w / 2, y: baseline - barHeight(i), width: w, height: barHeight(i), r: [7, 7, 0, 0] },
        style: { fill: i % 2 ? "#b7b0ed" : "#7968ed" }
      });
      zr.add(bar);
      zr.add(new zrender.Text({ style: { x, y: baseline + 12, text: names[i], align: "center", fill: "#535c79", font: "14px system-ui" } }));
      const pos = { x: x - width / 2, y: baseline - barHeight(i) - height - 9 };
      const interactive = i % 2 === 0;
      if (supported && (mode === "snapshot" || mode === "auto" && !interactive)) {
        const image = await snapshot(i);
        if (job === revision) zr.add(new zrender.Image({ ...pos, style: { image, width, height } }));
        return;
      }
      const node = label(i, interactive);
      const text = new zrender.HTMLText({ ...pos, style: { html: node, text: String(value), width, height } });
      if (interactive) node.onclick = () => {
        values[i] = values[i] === 100 ? 1 : values[i] + 1;
        node.textContent = values[i] + " +";
        const shape = { height: barHeight(i), y: baseline - barHeight(i) };
        const next = { y: shape.y - height - 9 };
        bar.stopAnimation();
        text.stopAnimation();
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
          bar.setShape(shape);
          text.attr(next);
        } else {
          const motion = { duration: 280, easing: "cubicInOut" };
          bar.animateTo({ shape }, motion);
          text.animateTo(next, motion);
        }
        text.setStyle({ text: String(values[i]), htmlRevision: ++clicks });
        report();
      };
      zr.add(text);
    }));
    if (job !== revision) return;
    zr.refreshImmediately();
    if (!await zr.whenHTMLTextReady(5e3)) throw Error("HTMLText paint timeout");
    if (job === revision) report();
  }
  function report() {
    const count = el("chart").querySelectorAll("canvas [drawable]").length;
    el("counts").textContent = zrender.supportsHTMLText() ? "Live DOM " + count + "  \xB7  Snapshot " + (4 - count) + "  \xB7  DOM click \xD7 " + clicks : "Text";
  }
  function redraw() {
    draw().catch((err) => {
      el("counts").textContent = String(err);
    });
  }
  window.addEventListener("hashchange", redraw);
  window.addEventListener("resize", () => {
    zr.resize();
    redraw();
  });
  redraw();
})();
document.getElementById("code").textContent = "// The mode policy here belongs to the demo. HTMLText itself always stays live.\ndeclare const zrender: typeof import('../src/all');\nconst el = (id:string) => document.getElementById(id)!;\nconst en = document.documentElement.lang === 'en';\nconst names = en ? ['North','East','South','West'] : ['北区','东区','南区','西区'];\nconst values = [70,55,84,62];\nconst zr = zrender.init(el('chart'), {devicePixelRatio:2});\nconst barHeight = (i:number) => values[i]*2.4;\nconst baseline = 310;\nconst width = 64, height = 34;\nlet revision=0;\nlet clicks=0;\n\nfunction label(i:number, interactive:boolean) {\n  const node=document.createElement(interactive ? 'button' : 'span');\n  node.className='counter';\n  node.textContent=String(values[i])+(interactive ? ' +' : '');\n  if (interactive) node.setAttribute('aria-label',names[i]+' +1');\n  return node;\n}\n\n// Rasterize in a temporary, inert canvas. Dispose before presenting the image.\nasync function snapshot(i:number) {\n  const scratch=document.createElement('canvas');\n  scratch.setAttribute('content','drawable');\n  scratch.inert=true;\n  scratch.width=width*2;\n  scratch.height=height*2;\n  scratch.style.cssText='position:fixed;left:0;top:0;opacity:0;pointer-events:none;width:64px;height:34px';\n  const ctx=scratch.getContext('2d')! as CanvasRenderingContext2D & {\n    drawElementImage(node:HTMLElement,x:number,y:number,w:number,h:number):void;\n  };\n  const node=label(i,false);\n  node.setAttribute('drawable','');\n  node.style.cssText='position:absolute;left:0;top:0';\n  scratch.append(node);\n  const image=document.createElement('canvas');\n  image.width=scratch.width;\n  image.height=scratch.height;\n  try {\n    await new Promise<void>((resolve,reject)=>{\n      const timer=setTimeout(()=>reject(Error('Canvas paint timeout')),5000);\n      scratch.addEventListener('paint',()=>{\n        clearTimeout(timer);\n        try {\n          ctx.drawElementImage(node,0,0,image.width,image.height);\n          image.getContext('2d')!.drawImage(scratch,0,0);\n          resolve();\n        } catch(error) { reject(error); }\n      },{once:true});\n      document.body.append(scratch);\n      (scratch as HTMLCanvasElement & {requestPaint?():void}).requestPaint?.();\n    });\n    return image;\n  } finally {\n    scratch.remove();\n    scratch.width=scratch.height=0;\n  }\n}\n\nasync function draw() {\n  const job=++revision;\n  const mode=['live','snapshot'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'auto';\n  const supported=zrender.supportsHTMLText();\n  document.querySelectorAll('nav a').forEach(a=>{\n    if (a.getAttribute('href')==='#'+mode) a.setAttribute('aria-current','page');\n    else a.removeAttribute('aria-current');\n  });\n  el('hint').textContent=!supported ? (en?'HTML-in-Canvas unavailable. Showing text.':'当前浏览器不支持 HTML-in-Canvas，已显示普通文字。')\n    : mode==='snapshot' ? (en?'All four values are bitmaps. Switch to Auto or Live DOM to edit.':'四个数值都已绘制成位图。切换到 Auto 或 Live DOM 可以编辑。')\n    : mode==='live' ? (en?'Inspect four canvas children. Click + or press Tab and Enter to edit.':'在 Canvas 下可以审查四个节点。点击 + 或按 Tab 和 Enter 更新数值。')\n    : (en?'Two live buttons and two bitmaps. Try Tab and Enter.':'两个按钮保留真实节点，两个静态数值使用位图。试试 Tab 和 Enter。');\n  zr.clear();\n  const step=zr.getWidth()/4;\n  const w=Math.min(70,step*.62);\n  await Promise.all(values.map(async (value,i)=>{\n    const x=step*(i+.5);\n    const bar=new zrender.Rect({shape:{x:x-w/2,y:baseline-barHeight(i),width:w,height:barHeight(i),r:[7,7,0,0]},\n      style:{fill:i%2 ? '#b7b0ed' : '#7968ed'}});\n    zr.add(bar);\n    zr.add(new zrender.Text({style:{x,y:baseline+12,text:names[i],align:'center',fill:'#535c79',font:'14px system-ui'}}));\n    const pos={x:x-width/2,y:baseline-barHeight(i)-height-9};\n    const interactive=i%2===0;\n    if (supported && (mode==='snapshot' || (mode==='auto' && !interactive))) {\n      const image=await snapshot(i);\n      if (job===revision) zr.add(new zrender.Image({...pos,style:{image,width,height}}));\n      return;\n    }\n    const node=label(i,interactive);\n    const text=new zrender.HTMLText({...pos,style:{html:node,text:String(value),width,height}});\n    if (interactive) node.onclick=()=>{\n      values[i]=values[i]===100 ? 1 : values[i]+1;\n      node.textContent=values[i]+' +';\n      const shape={height:barHeight(i),y:baseline-barHeight(i)};\n      const next={y:shape.y-height-9};\n      bar.stopAnimation();\n      text.stopAnimation();\n      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {\n        bar.setShape(shape);\n        text.attr(next);\n      } else {\n        const motion={duration:280,easing:'cubicInOut' as const};\n        bar.animateTo({shape},motion);\n        text.animateTo(next,motion);\n      }\n      text.setStyle({text:String(values[i]),htmlRevision:++clicks});\n      report();\n    };\n    zr.add(text);\n  }));\n  if (job!==revision) return;\n  zr.refreshImmediately();\n  if (!await zr.whenHTMLTextReady(5000)) throw Error('HTMLText paint timeout');\n  if (job===revision) report();\n}\nfunction report() {\n  const count=el('chart').querySelectorAll('canvas [drawable]').length;\n  el('counts').textContent=zrender.supportsHTMLText()\n    ? 'Live DOM '+count+'  ·  Snapshot '+(4-count)+'  ·  DOM click × '+clicks : 'Text';\n}\nfunction redraw() {\n  draw().catch(err=>{el('counts').textContent=String(err);});\n}\nwindow.addEventListener('hashchange',redraw);\nwindow.addEventListener('resize',()=>{zr.resize();redraw();});\nredraw();\n";
