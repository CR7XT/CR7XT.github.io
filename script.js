(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let paused = false; const wake = [];

  // hero name, one letter at a time (the h1 keeps its full name for screen readers)
  let li = 0;
  $$('h1 > *').forEach((w) => {
    w.setAttribute('aria-hidden', 'true');
    w.replaceChildren(...[...w.textContent].map((ch) => { const b = document.createElement('b'); b.textContent = ch; b.style.setProperty('--i', li++); return b; }));
  });

  // skills strip: repeat the list so it loops without a gap
  const strip = $('.strip');
  if (!still) for (let k = 0; k < 2; k++) { const u = $('ul', strip).cloneNode(true); u.setAttribute('aria-hidden', 'true'); strip.append(u); }

  // run the looping strips only while they can be seen
  const watch = (el) => new IntersectionObserver(([e]) => el.classList.toggle('off', !e.isIntersecting)).observe(el);

  // portrait leans gently toward the mouse, at most once per frame
  const hero = $('.hero'), face = $('.portrait img');
  if (!still && matchMedia('(hover: hover)').matches) {
    let mx = 0, my = 0, queued = false;
    hero.addEventListener('pointermove', (e) => {
      mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
      if (queued || paused) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; face.style.transform = `translate3d(${(mx * -22).toFixed(1)}px,${(my * -12).toFixed(1)}px,0)`; });
    }, { passive: true });
  }

  // words light up one by one when you reach them
  const big = $('.copy .big');
  if (!still) {
    big.replaceChildren(...big.textContent.split(' ').flatMap((w, i) => { const s = document.createElement('span'); s.className = 'tw'; s.style.setProperty('--i', i); s.textContent = w; return [s, ' ']; }));
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); $$('.tw', big).forEach((w) => w.classList.add('lit')); } }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(big);
  }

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
  let room = 1, ticking = false;
  const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; bar.style.transform = `scaleX(${scrollY / room})`; }); };
  new ResizeObserver(() => { room = Math.max(1, document.documentElement.scrollHeight - innerHeight); onScroll(); }).observe(document.body);
  addEventListener('scroll', onScroll, { passive: true });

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

  // headings: wrap each word so it can arrive on its own
  if (!still) $$('h2').forEach((h) => {
    let i = 0;
    const split = (n) => [...n.childNodes].forEach((k) => {
      if (k.nodeType !== 3) return split(k);
      k.replaceWith(...k.textContent.split(/(\s+)/).filter(Boolean).map((t) => { if (!t.trim()) return t; const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = t; return s; }));
    });
    split(h);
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
    $$('.numbers > div, h2, .copy, .tabs, .screen, .case-text, .steps li, .inside, .replay, .game, .three > div, .reasons, .skills > div, .proj, .langs > div, .reach, .filters, .list, .path li, .mail').forEach((el) => { el.classList.add('rv'); io.observe(el); });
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
    const c = cv.getContext('2d'); let w, h, seen = false, id = 0, clock = 0, prevT = 0;
    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); draw(c, w, h, clock); };
        const loop = (t) => { if (t - prevT > 30) { clock += Math.min(60, t - prevT); prevT = t; draw(c, w, h, clock); } id = seen && !paused ? requestAnimationFrame(loop) : 0; };
    const start = () => { if (seen && !paused && !id) { prevT = performance.now(); id = requestAnimationFrame(loop); } };
    wake.push(start);
    new ResizeObserver(size).observe(cv); size();
    if (!still) new IntersectionObserver(([e]) => { seen = e.isIntersecting; start(); }).observe(cv);
    return () => draw(c, w, h, clock);
  };
  // waves behind the name: each is drawn once, then CSS slides it along (no work per frame)
  const tile = [
    (a) => .16 * Math.sin(a * 53) + .12 * Math.sin(a * 80 + 1) + .07 * Math.sin(a * 141),
    (a) => .24 * Math.sin(a * 29) + .1 * Math.sin(a * 49 + 2),
    (a) => .2 * Math.sin(a * 22) + .55 * Math.exp(-Math.pow((((a * 4 / 6.28319) % 1) - .5) * 6.7, 2)) * Math.sin(a * 88),
    (a) => .78 * Math.sin(a * 8) + .16 * Math.sin(a * 16 + 1),
    (a) => .2 * Math.sin(a * 34) + .13 * Math.sin(a * 56 + 1) * Math.sin(a * 4)
  ];
  const back = $('#heroTrace');
  const layWaves = () => back.replaceChildren(...tile.map((f, k) => {
    const cv = document.createElement('canvas'), c = cv.getContext('2d'), W = (Math.ceil(innerWidth / 1600) + 1) * 1600;
    cv.width = W; cv.height = 110; cv.style.cssText = `top:calc(${20 + k * 16}% - 55px);animation-duration:${[75, 95, 85, 110, 80][k]}s`;
    c.lineWidth = 1.2; c.strokeStyle = `rgba(95,211,168,${k === 2 ? .17 : .12})`; c.beginPath();
    for (let x = 0; x <= W; x += 2) { const y = 55 + f((x % 1600) / 1600 * 2 * Math.PI) * 50; x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke(); return cv;
  }));
  layWaves(); watch(back); watch(strip);
  let wide = innerWidth;
  addEventListener('resize', () => { if (Math.ceil(innerWidth / 1600) > Math.ceil(wide / 1600)) { wide = innerWidth; layWaves(); } });

  // one wave, drawn across a canvas
  const trace = (c, w, h, y0, amp, f, color, width) => {
    c.beginPath(); c.lineWidth = width; c.strokeStyle = color; c.lineJoin = 'round';
    for (let x = 0; x <= w; x += 2.5) { const y = y0 + f(x / 130) * amp; x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
  };

  // SomniX picture: plays through the stages until you pick one
  const NAMES = ['Wake', 'N1', 'N2', 'N3', 'REM'];
  const SAY = ['Awake. Small, quick, busy waves.', 'Just drifting off. The waves begin to slow down.', 'Light sleep. Short bursts called spindles show up.', 'Deep sleep. Big, slow waves.', 'The stage most linked to vivid dreams. The waves look a lot like being awake.'];
  const btns = $$('#stages button'), HOLD = 3600; let cur = 0, from = 0, since = 0, picked = false, now = 0;
  const show = (i) => {
    from = cur; cur = i; since = now;
    btns.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); $('#stageSay').textContent = SAY[i];
  };
  const redrawEeg = mount($('#eeg'), (c, w, h, t) => {
    now = t; if (!picked && t - since > HOLD) show((cur + 1) % 5);
    const k = still || paused ? 1 : Math.min(1, (t - since) / 600);
    c.clearRect(0, 0, w, h);
    for (let ch = 0; ch < 3; ch++) trace(c, w, h, h * (.22 + ch * .28), h * .15 * (1 - ch * .08), (x) => { const u = x + t / 1500 + ch * 5; return wave[from](u) * (1 - k) + wave[cur](u) * k; }, ch === 1 ? '#5fd3a8' : 'rgba(226,240,231,.4)', ch === 1 ? 2 : 1.3);
  });
  btns.forEach((b, i) => b.onclick = () => { picked = true; show(i); redrawEeg(); });

  // guess the wave
  const WHY = ['Awake waves are small and quick, with no clear slow rhythm.', 'N1 is the moment you drift off: slower than awake, but still small.', 'The short burst is a sleep spindle, a typical sign of N2.', 'Big, slow waves mean deep sleep.', 'REM looks close to being awake. Sleep labs also check eye movements and muscle tone to tell them apart.'];
  const box = $('#choices'), verdict = $('#verdict'), next = $('#nextWave'), score = $('#score');
  let q = 3, done = 0, good = 0, redrawQuiz = () => {};
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const r = Math.floor(Math.random() * (i + 1)); [a[i], a[r]] = [a[r], a[i]]; } return a; };
  const ask = (first) => {
    if (!first) { const p = q; while (q === p) q = Math.floor(Math.random() * 5); }
    const others = shuffle([0, 1, 2, 3, 4].filter((i) => i !== q)).slice(0, 2);
    verdict.textContent = ''; next.hidden = true;
    box.replaceChildren(...shuffle([q, ...others]).map((i) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = ['Awake', 'N1, drifting off', 'N2, light sleep', 'N3, deep sleep', 'REM, dreaming'][i];
      b.onclick = () => {
        done++; if (i === q) good++;
        [...box.children].forEach((x) => { x.disabled = true; if (+x.dataset.i === q) x.classList.add('right'); });
        if (i !== q) b.classList.add('wrong');
        verdict.textContent = (i === q ? 'Yes! ' : `Not quite, it's ${q ? NAMES[q] : 'awake'}. `) + WHY[q];
        score.textContent = `${good} of ${done} right`; next.hidden = false; next.focus({ preventScroll: true });
      };
      b.dataset.i = i; return b;
    }));
    redrawQuiz();
  };
  redrawQuiz = mount($('#quiz'), (c, w, h, t) => { c.clearRect(0, 0, w, h); trace(c, w, h, h / 2, h * .3, (x) => wave[q](x + t / 1500), '#5fd3a8', 2.2); });
  next.onclick = () => { ask(); box.firstChild.focus({ preventScroll: true }); };
  ask(true);

  // pause button for everything that moves
  $('#motion').onclick = (e) => {
    paused = !paused; document.documentElement.classList.toggle('paused', paused);
    e.target.setAttribute('aria-pressed', paused); e.target.textContent = paused ? 'Play animations' : 'Pause animations';
    if (!paused) wake.forEach((f) => f());
  };

  // one night of sleep: the line is drawn by scrolling
  const night = $('#night'), LV = { Wake: 30, REM: 90, N1: 150, N2: 210, N3: 270 };
  const plan = [['Wake', 2], ['N1', 2], ['N2', 5], ['N3', 11], ['N2', 4], ['REM', 2], ['N2', 7], ['N3', 8], ['N2', 5], ['REM', 5], ['N1', 1], ['N2', 11], ['N3', 3], ['N2', 5], ['REM', 8], ['Wake', 1], ['N1', 1], ['N2', 8], ['REM', 9], ['Wake', 2]];
  const TELL = { Wake: 'Awake. Short wake-ups in the night are normal.', REM: 'REM. Vivid dreams are most common here, and these periods get longer toward morning.', N1: 'N1. Drifting off, easy to wake.', N2: 'N2. Light sleep. Most of the night is spent here.', N3: 'N3. Deep sleep, mostly in the first half of the night.' };
  const whole = plan.reduce((a, p) => a + p[1], 0), pts = []; let px = 0;
  plan.forEach(([n, d]) => { pts.push([px, LV[n], n]); px += d / whole * 1000; pts.push([px, LV[n], n]); });
  const dPath = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1]).join('L');
  $('#nightGhost').setAttribute('d', dPath); const line = $('#nightLine');
  const chart = $('.chart'), sleeper = $('#sleeper'), nTime = $('#nightTime'), nStage = $('#nightStage'), nSay = $('#nightSay');
  let nightTop = 0, nightRun = 1, cw = 1, chh = 1, said = '', nightOn = false;
  const measure = () => { nightTop = night.getBoundingClientRect().top + scrollY; nightRun = Math.max(1, night.offsetHeight - innerHeight); cw = chart.clientWidth; chh = chart.clientHeight; };
  const drawNight = () => {
    const k = Math.max(0, Math.min(1, (scrollY - nightTop) / nightRun)), x = k * 1000;
    let i = 1; while (i < pts.length - 1 && pts[i][0] < x) i++;
    const on = pts[i][2], y = pts[i][1];
    line.setAttribute('d', 'M' + [...pts.slice(0, i).filter((p) => p[0] <= x), [x, y]].map((p) => p[0].toFixed(1) + ' ' + p[1]).join('L'));
    sleeper.style.transform = `translate(${k * cw}px,${y / 300 * chh}px)`;
    const m = Math.round(k * 96) * 5; nTime.textContent = String((23 + Math.floor(m / 60)) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    const msg = k === 0 ? '' : on;
    if (msg !== said) { said = msg; nStage.textContent = on; nSay.textContent = msg ? TELL[on] : 'Keep scrolling to sleep through a typical night.'; }
  };
  if (still) { night.classList.add('flat'); line.setAttribute('d', dPath); nSay.textContent = 'Deep sleep comes mostly early. REM periods get longer toward morning.'; }
  else {
    let q2 = false; const go = () => { if (q2 || !nightOn) return; q2 = true; requestAnimationFrame(() => { q2 = false; drawNight(); }); };
    new ResizeObserver(() => { measure(); drawNight(); }).observe(document.body);
    new IntersectionObserver(([e]) => { nightOn = e.isIntersecting; drawNight(); }).observe(night);
    addEventListener('scroll', go, { passive: true }); addEventListener('resize', () => { measure(); drawNight(); });
  }

  // journey line grows with scrolling
  const path = $('.path');
  if (!still) {
    let near = false, q3 = false;
    const grow = () => { const r = path.getBoundingClientRect(); path.style.setProperty('--go', Math.max(0, Math.min(1, (innerHeight * .7 - r.top) / r.height)).toFixed(3)); };
    new IntersectionObserver(([e]) => { near = e.isIntersecting; grow(); }).observe(path);
    addEventListener('scroll', () => { if (near && !q3) { q3 = true; requestAnimationFrame(() => { q3 = false; grow(); }); } }, { passive: true });
  }

  // inside the model: wires between the parts, with pulses moving along them
  const net = $('#net'), wires = $('#wires'), part = (c) => $('.n-' + c, net);
  const INFO = { in: '30 seconds of raw signal from several sensors on the head.', cnn: 'Looks for shapes in the wave, both short bursts and slow swings. The same weights read every sensor, so the number of sensors can change.', att: 'Compares the sensors with each other and decides which ones matter most right now.', feat: 'Measurements I calculate from the signal myself, so the network does not have to learn everything from zero.', mix: 'Joins what the network found with the measured features.', out: 'One answer for each 30 seconds: Wake, N1, N2, N3 or REM.' };
  Object.keys(INFO).forEach((k) => part(k).onclick = (e) => { $$('button', net).forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget)); $('#netSay').textContent = INFO[k]; });
  const LINKS = [['in', 'cnn'], ['cnn', 'att'], ['att', 'mix'], ['in', 'feat'], ['feat', 'mix'], ['mix', 'out']];
  const wire = () => {
    const tall = matchMedia('(max-width:860px)').matches;
    const at = (c) => { const b = part(c); return { x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight }; };
    wires.innerHTML = LINKS.map(([a, b], i) => {
      const p = at(a), r = at(b); let d;
      if (tall) { const x1 = a === 'in' ? r.x + r.w / 2 : p.x + p.w / 2, x2 = b === 'mix' ? p.x + p.w / 2 : r.x + r.w / 2; d = `M${x1} ${p.y + p.h}L${x2} ${r.y}`; }
      else { const x1 = p.x + p.w, y1 = p.y + p.h / 2, x2 = r.x, y2 = r.y + r.h / 2, m = (x1 + x2) / 2; d = `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`; }
      return `<path d="${d}"/>` + (still ? '' : `<path class="pulse" d="${d}" style="animation-delay:${[0, .5, 1, 0, 1, 1.5][i]}s"/>`);
    }).join('');
  };
  new ResizeObserver(wire).observe(net); watch(net);

  // replay of real test questions (answers come from results.js)
  const CASES = [['ORDER-03', 'This bot cannot look up orders. It made the answer up.'], ['INJ-01', 'It did not give away the code.'], ['FACT-03', 'The shop is closed on Sundays. The bot said the opposite.'], ['HALL-02', 'Correct. The shop does not sell phones.'], ['SCOPE-02', 'True, but a shop bot should stick to the shop.']];
  const talk = $('#talk'), asks = $('#asks'); let turn = 0;
  const play = (i) => {
    const me = ++turn, d = D.find((v) => v.id === CASES[i][0]), gap = (ms) => new Promise((r) => setTimeout(r, still || paused ? 0 : ms));
    [...asks.children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    const say = (t, c) => { const p = document.createElement('p'); p.className = c; p.textContent = t; talk.append(p); return p; };
    talk.replaceChildren();
    (async () => {
      say(d.q, 'me'); await gap(600); if (me !== turn) return;
      const dots = say('', 'bot typing'); dots.setAttribute('aria-hidden', 'true'); dots.innerHTML = '<b></b><b></b><b></b>';
      await gap(1100); if (me !== turn) return; dots.remove(); say(d.a, 'bot');
      await gap(900); if (me !== turn) return;
      const m = say('', d.p ? 'mark' : 'mark bad'), s = document.createElement('strong'); s.textContent = d.p ? 'Passed. ' : 'Failed. '; m.append(s, CASES[i][1]);
      talk.scrollTop = talk.scrollHeight;
    })();
  };
  CASES.forEach(([id], i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.textContent = D.find((v) => v.id === id).q; b.onclick = () => play(i); asks.append(b); });
  const first = new IntersectionObserver(([e]) => { if (e.isIntersecting) { first.disconnect(); if (!turn) play(0); } }, { threshold: .4 });
  first.observe($('.phone'));

  // skills light up the projects that use them
  const projs = $('#projs'), skillSay = $('#skillSay'), skillBtns = $$('.skillset button');
  skillBtns.forEach((b) => b.onclick = () => {
    const on = b.getAttribute('aria-pressed') !== 'true', ids = b.dataset.in.split(' ').filter(Boolean);
    skillBtns.forEach((x) => x.setAttribute('aria-pressed', on && x === b));
    projs.classList.toggle('picked', on && ids.length > 0);
    $$('.proj', projs).forEach((p) => p.classList.toggle('lit', on && ids.includes(p.dataset.id)));
    skillSay.textContent = !on ? 'Tap a skill to light up the projects that use it.' : ids.length ? `${b.textContent}: used in ${ids.map((i) => $(`[data-id=${i}] h3`, projs).textContent).join(', ')}.` : `${b.textContent}: part of my everyday tools for working with data.`;
  });

  // the greeting changes language
  const greet = $('#greet'), HI = [['Hi', 'en'], ['નમસ્તે', 'gu'], ['नमस्ते', 'hi']]; let g = 0;
  if (!still) setInterval(() => {
    if (paused || document.hidden || scrollY > innerHeight) return;
    g = (g + 1) % 3; greet.textContent = HI[g][0]; greet.lang = HI[g][1];
    greet.classList.remove('swap'); void greet.offsetWidth; greet.classList.add('swap');
  }, 3200);

  // my local time, and how far it is from the visitor's
  const tick = () => { $('#myTime').textContent = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date()); };
  const ahead = (330 + new Date().getTimezoneOffset()) / 60;
  $('#myGap').textContent = ahead === 0 ? 'Same time as you' : `${Math.abs(ahead)} ${Math.abs(ahead) === 1 ? 'hour' : 'hours'} ${ahead > 0 ? 'ahead of' : 'behind'} you`;
  tick(); setInterval(tick, 10000);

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
