{
// issue data rides on the ring's buttons (written by build.mjs): data-id, data-cv (cover file), data-t (title), data-l (label)
const ISSUES = [...document.querySelectorAll('#scene .rc')].map(b => b.dataset);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// pick an issue up: the cover flies into its spread and the pages open
function openIssue(k, src) { // src: anything with getBoundingClientRect() and src (the cover image url)
  const i = ISSUES[k], a = src.getBoundingClientRect();
  const sp = document.getElementById('s-' + i.id), hd = () => sp.querySelector('h2').focus({ preventScroll: true });
  if (reduce) { sp.scrollIntoView(); sp.classList.remove('shut'); hd(); return; }
  const fly = document.createElement('div'); fly.className = 'fly';
  Object.assign(fly.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  fly.innerHTML = `<img src="${src.src}" alt="">`; document.body.append(fly);
  sp.classList.add('shut');
  scrollTo({ top: sp.getBoundingClientRect().top + scrollY - (innerWidth >= 900 ? 0 : 64), behavior: 'instant' });
  const b = sp.querySelector('.pg.ph').getBoundingClientRect();
  fly.style.left = '0px'; fly.style.top = '0px';
  fly.style.transform = `translate(${a.left}px,${a.top}px)`;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    fly.style.transform = `translate(${b.left}px,${b.top}px) scale(${b.width / a.width},${b.height / a.height})`;
    fly.style.opacity = '0';
    setTimeout(() => { sp.classList.remove('shut'); hd(); }, 350);
    setTimeout(() => fly.remove(), 1200);
  }));
}
// spreads open from the fold as they arrive
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('shut'); io.unobserve(e.target); } }), { threshold: .25 });
// spreads ship open (no JS, no motion); only ones still below the fold are shut here, to open on arrival
if (!reduce) document.querySelectorAll('article.spread').forEach(s => { if (s.getBoundingClientRect().top > innerHeight) { s.classList.add('shut'); io.observe(s); } });

// the nav steps aside while scrolling down, comes back on scroll up
const nav = document.getElementById('nav'); let lastY = 0, nr = 0;
addEventListener('scroll', () => { nr ||= requestAnimationFrame(() => { nr = 0; nav.classList.toggle('away', scrollY > 120 && scrollY > lastY); lastY = scrollY; }); }, { passive: true });

const reel = document.getElementById('reel'); // the film reel moved to /work/
if (reel) { const step = d => reel.scrollBy({ left: d * (reel.firstElementChild.nextElementSibling.offsetWidth + 16), behavior: reduce ? 'auto' : 'smooth' });
  document.getElementById('fp').onclick = () => step(-1); document.getElementById('fn').onclick = () => step(1); }


// ===== the ring =====
{
  const stage = document.getElementById('stage'), scene = document.getElementById('scene'), rs = [...scene.children], N = ISSUES.length;
  const sl = rs.map(b => [...b.children]), url = k => `img/cover-${ISSUES[k].cv}.webp`;
  rs.forEach((b, k) => b.querySelectorAll('i').forEach(s => { s.style.backgroundImage = `url(${url(k)})`; }));
  let K, R, h, dy, a3, rks = [], th = 0, vel = 0, t0 = 0, last = 0, running = false, front = -1, hover = -1, mx = 0, pend = 0, my = 0, lx = 0, ly = 0;
  function layout() { // covers edge to edge round the ring, K a turn; three overlapping slices per cover give it the ring's curve
    const vw = innerWidth, vh = innerHeight; K = vw < 700 ? 11 : 13;
    R = vw < 700 ? vw * .46 : Math.min(vw * .24, vh * .4);
    const w = 2 * Math.PI * R / K; h = w / .75; dy = h * 1.06 / K; a3 = 360 / K / 3;
    rks = sl.map((ss, k) => { // the radius waves, so each cover's slice width follows its own radius or gaps open
      const rk = R * (1 + .08 * Math.sin(k / N * Math.PI * 3.2)), c = 2 * rk * Math.sin(a3 * Math.PI / 360);
      rs[k].style.setProperty('--sw', (c + 3) + 'px');
      ss.forEach((s, j) => { s.style.backgroundSize = `${3 * c}px ${h}px`; s.style.backgroundPosition = `${1.5 - j * c}px 0`; }); return rk; });
    stage.style.setProperty('--h', h + 'px');
    stage.style.setProperty('--cy', (vh * (vw < 700 ? .42 : .53) + (N - 1) / 2 * dy + h / 2) + 'px'); // the top turn sits just under the name (Julian liked this placement, 2026-12-06)
  }
  function setInfo(k) {
    const i = ISSUES[k];
    for (const [cls, txt] of [['sp-t', i.t], ['sp-l', i.l]]) {
      const el = stage.querySelector('.' + cls), f = el.firstElementChild;
      if (reduce) { f.textContent = txt; continue; }
      el.classList.add('out'); setTimeout(() => { f.textContent = txt; requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('out'))); }, 260);
    }
  }
  const show = k => { if (k !== front) { front = k; clearTimeout(pend); pend = setTimeout(() => setInfo(k), 120); } };
  function frame(now) {
    if (!running) return;
    const dt = Math.min(50, now - (last || now)); last = now;
    const q = reduce ? 1 : Math.min(1, (now - t0) / 2600), e = 1 - (1 - q) ** 3, out = 1 - e; // intro: in big and steep, settling into place
    const span = stage.parentElement.offsetHeight - innerHeight, p = Math.max(0, Math.min(1, scrollY / span)); // scroll lifts the ring over the name
    if (!drag) { th += vel; vel *= .94; if (!reduce && q === 1) th += dt * (mx * .03 - .004); } // drift starts once the intro lands, so issue 001 is the first in focus
    // pointer lean, ported from juliangigola.com's hero (cover-space.tsx): eases 16% of the way per 60th of a second toward the mouse
    const k16 = 1 - .84 ** (dt / 16.7); lx += (mx * 6 - lx) * k16; ly += (my * 9.5 - ly) * k16;
    scene.style.transform = `translateY(${(-p * innerHeight * .42 - out * innerHeight * .2).toFixed(1)}px) rotateX(${(-15 + p * 9 - out * 30 + ly).toFixed(2)}deg) rotateZ(${(-lx).toFixed(2)}deg) scale(${(1 + p * .85 + out * 1.3).toFixed(3)})`;
    const ang = th - 300 * out - p * 140, top = -(N - 1) / 2 * dy;
    let best = -99, bk = 0;
    for (let k = 0; k < N; k++) {
      const A = k * 360 / K + ang, rk = rks[k], y = (k - (N - 1) / 2) * dy, f = Math.cos(A * Math.PI / 180);
      sl[k].forEach((s, j) => { s.style.transform = `rotateY(${(A + (j - 1) * a3).toFixed(2)}deg) translateZ(${rk.toFixed(1)}px) translateY(${y.toFixed(1)}px)`; });
      rs[k].style.setProperty('--b', (1 - .92 * (1 - Math.max(0, f))).toFixed(3));
      const sc = f - Math.abs(y - top - h * .5) / (h * 3); // the cover facing out on the top turn is "on the stand"
      if (sc > best) { best = sc; bk = k; }
    }
    if (q === 1 && hover < 0) show(bk);
    requestAnimationFrame(frame);
  }
  function start() { layout(); t0 = performance.now(); last = 0; running = true; requestAnimationFrame(frame); }
  addEventListener('resize', layout);
  new IntersectionObserver(([en]) => { const was = running; running = en.isIntersecting && t0 > 0; if (running && !was) { last = 0; requestAnimationFrame(frame); } }).observe(stage);
  // pointer: the mouse position sets the spin; a press and drag (mouse or finger) turns it by hand
  let drag = false, px = 0, pdx = 0, dmoved = false;
  stage.addEventListener('pointerdown', e => { if (e.button > 0) return; drag = true; stage.classList.add('grab'); px = e.clientX; pdx = 0; dmoved = false; });
  addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && !reduce) { mx = (e.clientX / innerWidth - .5) * 2; my = (.5 - e.clientY / innerHeight) * 2; }
    if (!drag) return; const d = e.clientX - px; px = e.clientX; th += d * .3; pdx = d; if (Math.abs(d) > 2) dmoved = true;
  });
  addEventListener('pointerup', () => { if (drag) { drag = false; vel = pdx * .3; stage.classList.remove('grab'); } });
  stage.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') mx = my = 0; });
  const rect = k => { const r = sl[k].map(s => s.getBoundingClientRect()); const l = Math.min(...r.map(x => x.left)), t = Math.min(...r.map(x => x.top));
    return { left: l, top: t, width: Math.max(...r.map(x => x.right)) - l, height: Math.max(...r.map(x => x.bottom)) - t }; };
  const open = k => openIssue(k, { src: url(k), getBoundingClientRect: () => rect(k) });
  rs.forEach((b, k) => { b.onclick = () => { if (!dmoved) open(k); }; b.onpointerenter = e => { if (e.pointerType === 'mouse') { hover = k; show(k); stage.classList.add('deep'); } }; b.onpointerleave = () => { hover = -1; stage.classList.remove('deep'); };
    b.onfocus = () => { if (!b.matches(':focus-visible')) return; const span = stage.parentElement.offsetHeight - innerHeight, p = Math.max(0, Math.min(1, scrollY / span)); th = -k * 360 / K + p * 140; vel = 0; show(k); }; // keyboard: the focused cover turns to the front
  });
  document.getElementById('spopen').onclick = () => open(Math.max(0, front));

  // pixel decode: an image comes in as big blocks that resolve, like a signal arriving
  function decode(wrap, ms = 900) {
    const img = wrap.querySelector('img'); if (reduce || !img.complete || !img.naturalWidth) return;
    const c = document.createElement('canvas'), r = img.getBoundingClientRect(), d = devicePixelRatio || 1;
    c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); wrap.append(c); img.style.visibility = 'hidden';
    const x = c.getContext('2d'), tmp = document.createElement('canvas'), tx = tmp.getContext('2d'), steps = [64, 44, 30, 20, 13, 8, 5, 3, 2];
    let n = 0; const tick = () => {
      if (n >= steps.length) { c.remove(); img.style.visibility = ''; return; }
      const b = steps[n++] * d, w = Math.max(1, Math.ceil(c.width / b)), hh = Math.max(1, Math.ceil(c.height / b));
      tmp.width = w; tmp.height = hh; tx.drawImage(img, 0, 0, w, hh);
      x.imageSmoothingEnabled = false; x.clearRect(0, 0, c.width, c.height); x.drawImage(tmp, 0, 0, w, hh, 0, 0, c.width, c.height);
      setTimeout(tick, ms / steps.length);
    }; tick();
  }
  // splash: load every cover, show the count as a dotted line, then the ring comes in and the name decodes
  const splash = document.getElementById('splash'), name = stage.querySelector('.rname .px');
  if (reduce) { splash.remove(); start(); }
  else {
    name.style.visibility = 'hidden';
    let done = 0; const bar = document.getElementById('ldb');
    const loads = ISSUES.map((_, k) => new Promise(r => { const im = new Image(); im.onload = im.onerror = () => { bar.style.setProperty('--p', ++done / N); r(); }; im.src = url(k); }));
    const t1 = performance.now(); // the splash holds at least 2s so its line can be read, at most 5s
    Promise.race([Promise.all(loads), new Promise(r => setTimeout(r, 5000))]).then(() => setTimeout(() => {
      splash.classList.add('gone'); setTimeout(() => splash.remove(), 800); scrollTo(0, 0); start();
      setTimeout(() => { name.style.visibility = ''; decode(name, 900); }, 1300);
    }, Math.max(400, 2000 - (performance.now() - t1))));
  }
}
}
