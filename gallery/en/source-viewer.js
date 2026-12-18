(() => {
  const toggle = document.getElementById('toggleSource');
  const panel = document.getElementById('sourcePanel');
  const code = document.getElementById('sourceCode');
  const shortcuts = document.getElementById('shortcuts');
  const chartButton = document.getElementById('chartSource');
  const copy = document.getElementById('copySource');
  const copyText = copy.querySelector('span');
  const files = panel.querySelectorAll('[data-file]');
  let file = files[0].dataset.file;
  let resetCopy;

  // Add lightweight highlighting without interpreting the example as HTML.
  function highlight(line, text) {
    const tokens = /\/\/.*|\/\*.*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b(?:type|interface|declare|typeof|keyof|import|as|number|string|boolean|undefined|instanceof|async|await|const|let|function|return|if|else|for|of|new|true|false|null|try|catch)\b|\b\d+(?:\.\d+)?(?:px|rem|vh|vw)?\b/g;
    let start = 0;
    for (const match of text.matchAll(tokens)) {
      const value = match[0];
      const span = document.createElement('span');
      span.className = value.startsWith('/') ? 'comment' : /^['"]/.test(value) ? 'string'
        : /^\d/.test(value) ? 'number' : 'keyword';
      span.textContent = value;
      line.append(text.slice(start, match.index), span);
      start = match.index + value.length;
    }
    line.append(text.slice(start));
  }

  function locate(marker) {
    const lines = Array.from(code.children);
    const target = lines.find(line => line.textContent.includes(marker)) || lines[0];
    code.querySelector('.current')?.classList.remove('current');
    target.classList.add('current');
    code.parentElement.scrollTop = target.offsetTop;
    code.parentElement.scrollLeft = 0;
  }

  function isScene() {
    return !!document.querySelector('#examples [aria-current][data-scene]');
  }

  function isSeries() {
    return !!document.querySelector('#examples [aria-current][data-series]');
  }

  const components = document.body.classList.contains('component-demos');
  function selectComponent() {
    const name = document.body.dataset.scene;
    for (const button of files) {
      if (button.dataset.file !== 'component-demos.ts') {
        button.textContent = button.dataset.file = name + '.' + button.dataset.file.split('.').pop();
      }
    }
    file = panel.querySelector('[aria-pressed=true]').dataset.file;
  }
  if (components) selectComponent();

  function showChart() {
    if (components) {
      locate(file === 'component-demos.ts' ? 'async function render(' : file.endsWith('.css') ? '.cx-'
        : 'function ' + document.body.dataset.scene + 'Option(');
      return;
    }
    if (document.body.classList.contains('lab')) {
      const scene = document.body.dataset.scene;
      const styles = {edit:'input', market:'quote', org:'person', morph:'pill', components:'tag'};
      locate(file === 'demo.css' ? '.lab-' + styles[scene] + ' {'
        : 'function ' + (scene === 'components' ? 'component' : scene) + 'Option(');
      return;
    }
    if (file === 'native.ts') { locate('function settleNative('); return; }
    if (file === 'demo.css' && !document.body.classList.contains('mode-demo')) {
      const markers = { avoidance: '.station-tile {', people: '.cast-card {', stocks: '.stock-tile {', kpi: '.metric-card {',
        graph: '.ehl-person {', calendar: '.ehl-day {',
        components: '.component-label {', interactive: '.channel-tile {' };
      const marker = markers[location.hash.slice(1)];
      locate(marker || (isSeries() ? '.ehl-tag {' : '.tile {'));
      return;
    }
    if (document.body.classList.contains('mode-demo')) {
      locate(file==='demo.css' ? '.counter {' : 'function control(');
      return;
    }
    if (!chartButton) {
      const framework = document.querySelector('#frameworks [aria-current]')?.hash.slice(1) || 'vue';
      locate(file === 'labels.tsx' ? framework+': ' : file === 'main.ts' ? (document.getElementById('method').textContent === 'chart.setOption' ? 'htmlFormatter:' : 'graphic:{') : '');
      return;
    }
    const current = document.querySelector('#examples [aria-current]');
    chartButton.textContent = current ? current.textContent.trim() + ' options' : 'Benchmark options';
    locate('// ' + chartButton.textContent);
  }

  function sourceBase() {
    return location.hash === '#avoidance' && isScene() ? 'avoidance' : isScene() ? 'scenes' : 'demo';
  }

  function showFile(name) {
    if (document.getElementById('examples') && /^(demo|scenes|avoidance)\./.test(name)) {
      const base = sourceBase();
      for (const button of files) {
        if (/^(demo|scenes|avoidance)\.(ts|js)$/.test(button.dataset.file)) {
          button.textContent = button.dataset.file = base + button.dataset.file.slice(-3);
        }
      }
      if (name !== 'demo.css') name = base + name.slice(-3);
    }
    file = name;
    for (const button of files) {
      button.setAttribute('aria-pressed', String(button.dataset.file === file));
    }
    copyText.textContent = 'Copy code';
    if (shortcuts) shortcuts.hidden = !/^(demo|scenes|avoidance|benchmark)\.(ts|js)$/.test(file);
    const fragment = document.createDocumentFragment();
    const lines = exampleSources[file].split('\n');
    lines.forEach((text, index) => {
      const line = document.createElement('span');
      line.className = 'source-line';
      line.dataset.line = index + 1;
      highlight(line, text);
      fragment.append(line);
      if (index < lines.length - 1) fragment.append('\n');
    });
    code.replaceChildren(fragment);
    showChart();
  }

  toggle.onclick = () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
    toggle.querySelector('span').textContent = panel.hidden ? 'View source' : 'Hide source';
    if (panel.hidden) return;
    showFile(file);
    panel.scrollIntoView({ block: 'nearest' });
  };
  for (const button of files) {
    button.onclick = () => showFile(button.dataset.file);
  }
  if (chartButton) chartButton.onclick = showChart;
  if (shortcuts) document.getElementById('tileSource').onclick = () => locate(file.startsWith('benchmark.') ? 'const templates'
    : location.hash === '#people' ? 'function characterTile(' : location.hash === '#stocks' ? 'function stockTile('
    : location.hash === '#avoidance' ? 'function stationTile('
    : location.hash === '#kpi' ? 'function metricTile('
    : location.hash === '#graph' ? 'function person(' : location.hash === '#calendar' ? 'function day('
    : isSeries() ? 'function render(' : location.hash === '#interactive' ? 'const channelTile'
    : location.hash === '#components' ? 'const componentRenderer' : 'function tile(');
  if (shortcuts) document.getElementById('setupSource').onclick = () => locate(file.startsWith('benchmark.') ? 'createViewportLabels(chart' : isScene() ? 'htmlFormatter:' : isSeries() ? 'const defaults =' : 'function nativeOption(');
  for (const mode of document.querySelectorAll('.framework-demo .modes button')) {
    mode.addEventListener('click',()=>{ if (!panel.hidden) showFile('main.ts'); });
  }
  window.addEventListener('hashchange', () => {
    if (components) selectComponent();
    if (panel.hidden) return;
    if (components) showFile(file);
    else if (chartButton && !files[0].dataset.file.startsWith(sourceBase() + '.')) showFile(file);
    else showChart();
  });
  copy.onclick = async () => {
    const name = file;
    clearTimeout(resetCopy);
    try {
      await navigator.clipboard.writeText(exampleSources[name]);
      if (file === name) copyText.textContent = 'Copied';
    } catch {
      if (file !== name) return;
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyText.textContent = 'Copy manually';
    }
    resetCopy = setTimeout(() => { copyText.textContent = 'Copy code'; }, 2200);
  };
})();
