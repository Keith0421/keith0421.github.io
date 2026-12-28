// Publications and the rest of the profile remain readable with scripting disabled.
(() => {
  const zh = document.documentElement.lang.startsWith('zh');
  const choose = (en, cn) => zh ? cn : en;

  for (const copy of document.querySelectorAll('.copy')) {
    const text = copy.querySelector('span');
    const code = copy.parentElement.querySelector('code');
    const original = text.textContent;
    let timer;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(code.textContent);
        text.textContent = choose('Copied', '已复制');
      } catch {
        const selection = getSelection();
        const range = document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
        text.textContent = choose('Selected · press Ctrl/Cmd+C', '已选中，请按 Ctrl/Cmd+C');
      }
      timer = setTimeout(() => { text.textContent = original; }, 2600);
    });
  }
  // Keep all controls on the same line when a panel opens. With scripting
  // disabled the native details elements still expose both panels.
  for (const row of document.querySelectorAll('.paper-actions')) {
    const prefix = row.closest('article').id;
    const entries = Array.from(row.querySelectorAll('details'), (details, i) => {
      const heading = details.querySelector('summary');
      const panel = details.querySelector('.panel');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'disclose';
      btn.append(...heading.childNodes);
      btn.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
      panel.id = prefix + '-detail-' + i;
      btn.setAttribute('aria-controls', panel.id);
      details.replaceWith(btn);
      row.append(panel);
      return { btn, panel };
    });
    for (const entry of entries) {
      entry.btn.addEventListener('click', () => {
        const show = entry.panel.hidden;
        for (const target of entries) {
          const active = target === entry && show;
          target.panel.hidden = !active;
          target.btn.setAttribute('aria-expanded', String(active));
        }
      });
    }
  }

  // Draw precomputed assignments. Point size and opacity have no statistical meaning.
  if (typeof spiralPoints === 'undefined') return;
  const figure = document.querySelector('.example');
  const canvas = figure.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const actions = figure.querySelectorAll('[data-view]');
  const note = document.querySelector('#plot-note');
  const colors = ['#09696a', '#d85a2e'];
  const labels = {
    spectral: choose('Spectral clustering follows the two spiral arms in this synthetic example.', '谱聚类沿两条螺旋将合成样本分为两组。'),
    km: choose('K-means cuts across both spiral arms in this synthetic example.', 'K-means 的分界线切断了两条螺旋。')
  };
  const draw = method => {
    const graph = method === 'spectral';
    const col = graph ? 3 : 2;
    ctx.setTransform(canvas.width/560,0,0,canvas.height/366,0,0);
    ctx.clearRect(0,0,560,366);
    if (graph) {
      ctx.lineWidth = .72;
      ctx.globalAlpha = .23;
      for (const point of spiralPoints) {
        ctx.strokeStyle = colors[point[col]];
        ctx.beginPath();
        for (let i=4; i<point.length; i++) {
          const other = spiralPoints[point[i]];
          ctx.moveTo(point[0], point[1]);
          ctx.lineTo(other[0], other[1]);
        }
        ctx.stroke();
      }
    }
    let seed = 23;
    const rand = () => (seed=seed*16807%2147483647)/2147483647;
    for (const point of spiralPoints) {
      const r = .9+2.35*rand()**2;
      ctx.beginPath();
      ctx.fillStyle = colors[point[col]];
      ctx.globalAlpha = .68+.32*rand();
      ctx.arc(point[0],point[1],r,0,Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const tab of actions) tab.setAttribute('aria-pressed', String(tab.dataset.view === method));
    canvas.setAttribute('aria-label', labels[method]);
    note.textContent = labels[method];
  };
  for (const tab of actions) tab.addEventListener('click', () => draw(tab.dataset.view));
  const dialog = document.querySelector('#methods');
  figure.querySelector('.explain').addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
  draw('spectral');
  figure.hidden = false;
})();
