import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs';
import ts from 'typescript';
import { execFileSync } from 'node:child_process';
import { resolve, basename } from 'node:path';
import { build } from 'esbuild';
import { parse, compileScript, compileStyle } from 'vue/compiler-sfc';
import { compile } from 'svelte/compiler';

// Compile the same component sources shown in the demo and exercised in CI.
const components = {
  name: 'example-components',
  setup(builder) {
    builder.onLoad({filter:/\.svelte$/},({path})=>{
      const {js} = compile(readFileSync(path,'utf8'),{filename:basename(path),generate:'client',css:'injected'});
      return {contents:js.code,loader:'js'};
    });
    builder.onLoad({filter:/\.vue$/},({path})=>{
      const filename = basename(path);
      const {descriptor,errors} = parse(readFileSync(path,'utf8'),{filename});
      if (errors.length) throw errors[0];
      const id = 'data-v-native-sales';
      const {content} = compileScript(descriptor,{id,inlineTemplate:true,genDefaultAs:'Sales'});
      const css = descriptor.styles.map(style=>{
        const result = compileStyle({source:style.content,filename,id,scoped:style.scoped});
        if (result.errors.length) throw result.errors[0];
        return result.code;
      }).join('\n');
      return {loader:'ts',contents:content+'\nSales.__scopeId = '+JSON.stringify(id)+';\n'
        +'const style = document.createElement("style"); style.textContent = '+JSON.stringify(css)
        +'; document.head.append(style); export default Sales;'};
    });
  }
};
const options = {
  bundle:true, plugins:[components], minify:true, format:'iife', target:'es2022', platform:'browser',
  jsx:'automatic', define:{'process.env.NODE_ENV':'"production"',__VUE_OPTIONS_API__:'true',
    __VUE_PROD_DEVTOOLS__:'false',__VUE_PROD_HYDRATION_MISMATCH_DETAILS__:'false'}
};

const translations = JSON.parse(readFileSync('en.json', 'utf8'));
const terms = Object.keys(translations).sort((a, b) => b.length - a.length);
const pattern = new RegExp(terms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'gu');

const zr = '../../../zrender/native-html-text/';
mkdirSync('site',{recursive:true});
copyFileSync('../echarts.js','site/echarts.js');
copyFileSync('LICENSE-MIT.txt','site/LICENSE-MIT.txt');
await build({entryPoints:[zr+'../src/all.ts'],bundle:true,globalName:'zrender',
  define:{'process.env.NODE_ENV':'"production"'},outfile:'site/zrender.js'});
execFileSync(process.execPath,[zr+'build-demo.cjs'],{env:{
  ...process.env,HTML_TEXT_ESBUILD:process.env.HTML_TEXT_ESBUILD || resolve('node_modules/.bin/esbuild')
}});
copyFileSync(zr+'modes.js','site/modes.js');
// The component examples localize sample data at runtime. Keep their source
// bundle separate so ordinary gallery pages don't download six more charts.
const sampleSources = {};
const scripts = [];
const styles = [];
for (const name of ['calendar', 'matrix', 'geo', 'legend', 'angleAxis', 'gauge', 'component-demos']) {
  const path = name === 'component-demos' ? name : 'examples/' + name;
  const source = readFileSync(path + '.ts', 'utf8');
  const css = readFileSync(path + '.css', 'utf8');
  const {outputText} = ts.transpileModule(source, {compilerOptions: {
    target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.None, moduleDetection: ts.ModuleDetectionKind.Legacy
  }});
  sampleSources[name + '.ts'] = source;
  sampleSources[name + '.js'] = outputText;
  sampleSources[name + '.css'] = css;
  scripts.push(outputText);
  styles.push(css);
}
// Keep /en/ as a bookmark-compatible alias for the English default.
for (const locale of ['', 'en/', 'zh/']) {
  const english = locale !== 'zh/';
  const dir = 'site/' + locale;
  mkdirSync(dir,{recursive:true});
  writeFileSync(dir + 'component-demos.js', scripts.join('\n'));
  writeFileSync(dir + 'component-demos.css', styles.join('\n'));
  writeFileSync(dir + 'component-sources.js', 'const exampleSources = ' + JSON.stringify(sampleSources) + ';\n');
  function read(file) {
    const content=readFileSync(file,'utf8');
    if (!english) return content;
    const result=content.replace(pattern,key=>translations[key]);
    const missing=result.split('\n').filter(line=>/\p{Script=Han}/u.test(line));
    if (missing.length) throw Error(file+' '+missing.join('\n'));
    return result;
  }
  let modes=readFileSync(zr+'modes.html','utf8')
    .replace('<header>', '<header><a href="index.html">← ECharts</a>')
    .replace('</nav>', '</nav><script defer src="language.js"></script>');
  if (english) modes=modes.replace('lang="zh-CN"','lang="en"');
  function writePage(file, html) {
    const root = locale ? '../' : '';
    const alternate = english ? root + 'zh/' : '../';
    const page = html.replace(/src="(echarts|zrender|modes)\.js"/g, `src="${root}$1.js"`)
      .replace('src="language.js"', `data-alternate="${alternate}" src="language.js"`);
    writeFileSync(dir+file,page);
  }
  writePage('modes.html',modes);
  const sources={};
  for (const file of ['index.html','lab.html','components.html','benchmark.html','frameworks.html','series.html','source-viewer.js','demo.css']) {
    const source=read(file);
    if (file.endsWith('.html')) { writePage(file,source); continue; }
    if (file==='demo.css') sources[file]=source;
    writeFileSync(dir+file,source);
  }
  for (const file of ['language.js','icon.svg']) copyFileSync(file,dir+file);
  for (const name of ['demo','lab','scenes','avoidance','native','viewport','templates','benchmark']) {
    const source=read(name+'.ts');
    const {outputText}=ts.transpileModule(source,{compilerOptions:{
      target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.None,moduleDetection:ts.ModuleDetectionKind.Legacy
    }});
    sources[name+'.ts']=source;
    sources[name+'.js']=outputText;
    writeFileSync(dir+name+'.js',outputText);
  }
  writeFileSync(dir+'source-files.js','const exampleSources = '+JSON.stringify(sources)+';\n');
  const componentsByName=Object.fromEntries(['main.ts','labels.tsx','Sales.tsx','Sales.vue','Sales.svelte']
    .map(file=>[file,read('frameworks/'+file)]));
  await build({...options,stdin:{contents:componentsByName['main.ts'],loader:'ts',
    resolveDir:resolve('frameworks')},outfile:dir+'frameworks.js'});
  writeFileSync(dir+'framework-sources.js','const exampleSources = '+JSON.stringify(componentsByName)+';\n');
}
