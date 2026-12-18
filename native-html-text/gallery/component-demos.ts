interface ComponentDemoContext {
  mode: 'richText' | 'html';
  step: number;
  width: number;
  zh: boolean;
  tag: (text: string, className: string, previous?: HTMLElement) => HTMLElement;
}

(() => {
  const zh = document.documentElement.lang === 'zh-CN';
  const byId = (id: string) => document.getElementById(id)!;
  const host = byId('chart');
  const save = byId('save') as HTMLButtonElement;
  const api = (window as unknown as {echarts: typeof import('echarts')}).echarts;
  const chart = api.init(host, null, {renderer: 'canvas', devicePixelRatio: 2});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const examples = {
    calendar: {
      option: calendarOption, title: zh ? '骑行日历' : 'Cycling calendar',
      hint: zh ? '圆越大，骑行距离越长。悬停查看每日里程，绿色代表周末。'
        : 'Larger circles mean longer rides. Hover for distance. Green marks the weekend.',
      steps: zh ? ['2024 年 1–3 月', '2024 年 4–6 月', '2024 年 7–9 月'] : ['Jan – Mar 2024', 'Apr – Jun 2024', 'Jul – Sep 2024'],
      action: zh ? '下一季度' : 'Next quarter', labels: 'yearLabel · monthLabel · dayLabel'
    },
    matrix: {
      option: matrixOption, title: zh ? '会议室预订' : 'Room bookings',
      hint: zh ? '每格显示会议室预订时长占比。预订达到 75% 的时段用绿色标出。'
        : 'Compare booked hours as a share of available time. Green marks days at or above 75%.',
      steps: zh ? ['第 1 周', '第 2 周', '第 3 周'] : ['Week 1', 'Week 2', 'Week 3'],
      action: zh ? '下一周' : 'Next week', labels: 'x · y · body · corner'
    },
    geo: {
      option: geoOption, title: zh ? '街区停车占用率' : 'Parking by district',
      hint: zh ? '悬停或点选虚构街区。下方短条表示已用车位占比，切换时段查看变化。'
        : 'Hover or select a district on this fictional map. Each bar shows the share of occupied spaces.',
      steps: ['08:00', '13:00', '19:00'], action: zh ? '下一时段' : 'Next reading',
      labels: 'geo.label · emphasis · select'
    },
    legend: {
      option: legendOption, title: zh ? '线路客流量' : 'Ridership by route',
      hint: zh ? '点击图例隐藏线路，翻页查看更多。试试全选、反选和切换月份。'
        : 'Select a route to hide it. Page through the legend, invert the selection or change the month.',
      steps: zh ? ['一月 · 千人次', '二月 · 千人次', '三月 · 千人次']
        : ['January · thousands', 'February · thousands', 'March · thousands'],
      action: zh ? '下一月' : 'Next month', labels: 'legend · selectorLabel · pageTextStyle'
    },
    angleAxis: {
      option: angleAxisOption, title: zh ? '风向玫瑰图' : 'Wind rose',
      hint: zh ? '方位标签显示各方向的来风占比，切换时段观察主导风向变化。'
        : 'Each label gives the share of winds from that direction. Switch readings to see the prevailing wind shift.',
      steps: ['06:00', '12:00', '18:00'], action: zh ? '下一时段' : 'Next reading', labels: 'angleAxis.axisLabel'
    },
    gauge: {
      option: gaugeOption, title: zh ? '电动自行车电量' : 'E-bike battery',
      hint: zh ? '切换充电进度，观察指针、高亮刻度和电量读数的变化。'
        : 'Advance the charging session to update the needle, highlighted ticks and battery readout.',
      steps: ['08:00', '09:00', '10:00'], action: zh ? '下一时段' : 'Next reading',
      labels: 'gauge.axisLabel · title · detail'
    }
  };
  let scene: keyof typeof examples;
  let mode: ComponentDemoContext['mode'] = 'html';
  let step = 0;
  let revision = 0;

  function tag(text: string, className: string, previous?: HTMLElement) {
    const node = previous || document.createElement('span');
    node.className = className;
    node.textContent = text;
    return node;
  }

  async function render(reset = false) {
    const job = ++revision;
    const example = examples[scene];
    const caption = example.steps[step];
    byId('metric').textContent = caption;
    byId('notice').textContent = '';
    save.disabled = true;
    host.setAttribute('aria-busy', 'true');
    try {
      const description = example.title + ' · ' + caption + (zh ? ' · 模拟数据' : ' · Sample data');
      chart.setOption<import('echarts/option').EChartsOption>({
        ...example.option({mode, width: chart.getWidth(), zh, tag, step}),
        aria: {enabled: true, label: {description}}, backgroundColor: '#fff',
        animation: !reduced.matches, animationDuration: 0, animationDurationUpdate: 650, animationEasingUpdate: 'cubicOut'
      }, {notMerge: reset});
      while (job === revision && !chart.getZr().animation.isFinished()) await new Promise(requestAnimationFrame);
      if (job !== revision) return;
      if (!await chart.whenHTMLTextReady(5000)) throw Error(zh ? '标签绘制超时' : 'Labels timed out');
      if (job !== revision) return;
      const live = !!host.querySelector('canvas [drawable]');
      const status = byId('status');
      status.dataset.mode = live ? 'html' : 'text';
      status.textContent = live ? 'HTML-in-Canvas' : mode === 'html'
        ? (zh ? '浏览器已回退为普通文字' : 'Text fallback') : (zh ? '普通文字' : 'Plain text');
      save.disabled = false;
    } catch (error) {
      if (job === revision) byId('notice').textContent = String(error);
    } finally {
      if (job === revision) host.setAttribute('aria-busy', 'false');
    }
  }
  function switchScene() {
    const key = location.hash.slice(1);
    const next = Object.hasOwn(examples, key) ? key as keyof typeof examples : 'calendar';
    if (next === scene) return;
    scene = next;
    step = 0;
    document.body.dataset.scene = scene;
    const example = examples[scene];
    byId('headline').textContent = example.title;
    document.title = example.title + ' · ECharts · HTMLText';
    byId('hint').textContent = example.hint;
    byId('update').textContent = example.action;
    byId('summary').textContent = example.labels;
    document.querySelectorAll<HTMLAnchorElement>('.lab-tabs a').forEach(a => {
      if (a.hash === '#' + scene) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    chart.resize({silent: true});
    void render(true);
  }
  byId('update').onclick = () => {
    step = (step + 1) % examples[scene].steps.length;
    void render();
  };
  const modes = document.querySelectorAll<HTMLButtonElement>('.modes button');
  for (const button of modes) button.onclick = () => {
    mode = button.id === 'native' ? 'html' : 'richText';
    modes.forEach(b => b.setAttribute('aria-pressed', String(button === b)));
    void render();
  };
  save.onclick = () => {
    const link = document.createElement('a');
    link.href = chart.getDataURL({type: 'png', backgroundColor: '#fff', pixelRatio: 2});
    link.download = 'echarts-' + scene + '-' + (step + 1) + '.png';
    link.click();
  };
  window.addEventListener('hashchange', switchScene);
  window.addEventListener('resize', () => {
    chart.resize({silent: true});
    void render();
  });
  switchScene();
})();
