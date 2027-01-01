(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // menu
  const menu = $('#menu'), burger = $('#burger');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    document.body.classList.toggle('lock', open);
    burger.setAttribute('aria-expanded', open);
    $('span', burger).textContent = open ? 'Close' : 'Menu';
  };
  burger.onclick = () => setMenu(!menu.classList.contains('open'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  $('.brand').addEventListener('click', () => setMenu(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });

  // scroll progress
  const bar = $('.progress');
  const onScroll = () => { bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // tabs, with arrow keys
  $$('[data-tabs]').forEach((g) => {
    const tabs = $$('[role=tab]', g);
    const pick = (t) => tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      $('#' + x.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.onclick = () => pick(t);
      t.onkeydown = (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); }
      };
    });
  });

  // reveal on scroll, count numbers up once
  const count = (n) => {
    const end = +n.dataset.n, dp = (n.dataset.n.split('.')[1] || '').length, t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 1300), v = end * (1 - Math.pow(1 - k, 3));
      n.textContent = v.toFixed(dp) + (n.dataset.s || '');
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!still && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target); e.target.classList.add('in');
      const n = $('[data-n]', e.target); if (n) count(n);
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('.numbers > div, h2, .copy, .tabs, .screen, .case-text, .three > div, .filters, .list, .path li, .mail').forEach((el) => { el.classList.add('rv'); io.observe(el); });
  }

  // brain-wave drawings: made-up signals shaped like each sleep stage
  const wave = [
    (t) => .16 * Math.sin(t * 31) + .12 * Math.sin(t * 47 + 1) + .07 * Math.sin(t * 83),
    (t) => .24 * Math.sin(t * 17) + .1 * Math.sin(t * 29 + 2),
    (t) => .2 * Math.sin(t * 13) + .55 * Math.exp(-Math.pow(((t % 2.4) - 1.2) * 4, 2)) * Math.sin(t * 52),
    (t) => .78 * Math.sin(t * 4.6) + .16 * Math.sin(t * 9.7 + 1),
    (t) => .2 * Math.sin(t * 20) + .13 * Math.sin(t * 33 + 1) * Math.sin(t * 2.2)
  ];
  const mount = (cv, draw) => {
    const c = cv.getContext('2d'); let w, h, seen = false, id = 0;
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); draw(c, w, h, still ? 6500 : performance.now()); };
    const loop = (t) => { draw(c, w, h, t); id = seen ? requestAnimationFrame(loop) : 0; };
    new ResizeObserver(size).observe(cv); size();
    if (!still) new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !id) id = requestAnimationFrame(loop); }).observe(cv);
  };
  mount($('#heroTrace'), (c, w, h, t) => {
    c.clearRect(0, 0, w, h); c.lineWidth = 1.2;
    for (let k = 0; k < 5; k++) {
      c.beginPath(); c.strokeStyle = `rgba(95,211,168,${.1 + .05 * (k === 2)})`;
      for (let x = 0; x <= w; x += 3) { const y = h * (.2 + k * .16) + wave[k](x / 150 + t / 4200 + k * 3) * 46; x ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.stroke();
    }
  });
  const stages = $$('#stages li'), HOLD = 3200; let last = -1;
  mount($('#eeg'), (c, w, h, t) => {
    const p = t / HOLD, s = Math.floor(p) % 5, k = Math.min(1, (p % 1) * 5), prev = (s + 4) % 5;
    if (s !== last) { stages.forEach((l, i) => l.classList.toggle('on', i === s)); last = s; }
    c.clearRect(0, 0, w, h);
    for (let ch = 0; ch < 3; ch++) {
      const y0 = h * (.22 + ch * .28);
      c.beginPath(); c.lineWidth = ch === 1 ? 2 : 1.3; c.strokeStyle = ch === 1 ? '#5fd3a8' : 'rgba(226,240,231,.4)';
      for (let x = 0; x <= w; x += 1.5) {
        const u = x / 130 + t / 1500 + ch * 5, y = y0 + (wave[prev](u) * (1 - k) + wave[s](u) * k) * h * .15 * (1 - ch * .08);
        x ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
    }
  });

  // LLM results (data in results.js)
  const list = $('#list'), cat = $('#cat'); let f = 'all';
  const el = (t, txt, cls) => { const e = document.createElement(t); if (txt) e.textContent = txt; if (cls) e.className = cls; return e; };
  [...new Set(D.map((d) => d.c))].forEach((v) => { const o = el('option', v.replace(/_/g, ' ')); o.value = v; cat.append(o); });
  const draw = () => {
    const rows = D.filter((d) => (f === 'all' || d.p === (f === 'pass')) && (!cat.value || d.c === cat.value));
    list.replaceChildren(...rows.map((d) => {
      const x = el('details'), s = el('summary');
      s.append(el('span', d.p ? 'Pass' : 'Fail', d.p ? 'tag' : 'tag f'), el('span', d.q));
      x.append(s, el('p', d.a), el('p', `${d.id}, ${d.c.replace(/_/g, ' ')}, ${d.s}`, 'meta'));
      return x;
    }));
    if (!rows.length) list.append(el('p', 'No cases match this filter.', 'none'));
    $('#count').textContent = `${rows.length} shown`;
  };
  $$('[data-f]').forEach((b) => b.onclick = () => { f = b.dataset.f; $$('[data-f]').forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(); });
  cat.onchange = draw; draw();

  $('#copy').onclick = async (e) => {
    const b = e.target;
    try { await navigator.clipboard.writeText('pruthviraj8811@gmail.com'); b.textContent = 'Copied'; }
    catch { b.textContent = 'Select the address and copy it'; }
    setTimeout(() => { b.textContent = 'Copy email'; }, 2500);
  };
})();
