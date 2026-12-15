// Writes index.html from data/issues.json + data/layouts.json and copies the images it uses from ../site-mock/img.
// Static output, no runtime framework. Rerun after changing a cover pick:  node build.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), SRC = path.join(HERE, '..', 'site-mock', 'img');
const json = f => JSON.parse(fs.readFileSync(path.join(HERE, 'data', f), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const D = '⟡', ISS = json('issues.json'), LAY = json('layouts.json');
const pad = n => String(n).padStart(3, '0');
// type: titles are Eurostile Extended Black caps, labels Eurostile Extended Medium caps (see DESIGN.md)
const TI = { diesel: 'Diesel', contents: 'Contents', onscreen: 'On screen', masthead: 'Masthead', commissions: 'Commissions',
  reel: "Director's Reel", clean: 'Clean', description: 'The Description', wonderland: 'Wonderland', dide: 'Dide O Del',
  issue1: 'Issue 001', inside: 'Inside the issue', objects: 'Objects 001', studio: 'Studio', totem: 'Totem', thelist: 'The list',
  ladera: 'Ladera Granola', pear: 'Pear VC Campaign', iasv: 'Iranian Americans of Silicon Valley', purgation: 'Purgation' };
const LA = { credit: 'Photo, AD, direction: Julian Gigola', cities: `SF ${D} NY ${D} LA`, nIssues: 'Issues', nFilm: 'Film',
  nMast: 'Masthead', nComm: 'Commission', cover: 'Cover story', now: 'On the stand', open: 'Open the issue', story: 'Story', loading: '[ Loading ]', name: 'plcbo',
  getIssue: 'Get issue 001', drop: 'Join the drop list', print: `In print ${D} 2026`, nIssue: 'Issue 001', small: `Small run ${D} no restock` };
for (const i of ISS) { TI[i.id] = i.title; TI['no' + i.n] = pad(i.n); LA['i' + i.n] = `Issue ${pad(i.n)} ${D} 2026`; }
const T = (id, h, cls = '') => id in TI
  ? `<span class="f ft ${cls}" style="--h:${h}">${esc(TI[id])}</span>`
  : `<span class="f fl ${cls}" style="--h:${h}">${esc(LA[id])}</span>`;
const NAME = (h = 'auto', cls = '') => `<img class="t ${cls}" src="t/name.svg" alt="plcbo" style="--h:${h}">`; // the wordmark ships as an image, like a logo
const TT = 'clamp(18px,2.6vw,40px)', TS = 'clamp(22px,3.6vw,60px)', TL = 'clamp(13.6px,.95vw,15px)', TF = 'clamp(13.6px,.85vw,14px)' // labels never under 11px type (h / 1.24);
const ARR = '<svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M1 6h15M11 1l5 5-5 5"/></svg>';
const ARL = ARR.replace('<path', '<path transform="rotate(180 9 6)"');

for (const i of ISS) { i.lab = 'i' + i.n; i.cv = `sp-${i.slug}-${LAY[i.slug] || 'A'}`; }
// one spread per issue, photo page alternating sides, and Diesel across both pages
const STORIES = ISS.map((i, n) => ({ id: i.id, img: i.img, k: n % 2 ? 'rp' : 'lp', lab: i.lab, head: 'cover', pos: '50% 30%', cap: i.cap }));
STORIES.splice(4, 0, { id: 'diesel', img: 'diesel-03', k: 'dp', head: 'story', pos: '40% 40%', cap: 'Cropped at the waist in a leather jacket and DIESEL belt, baggy jeans and a wallet chain, the crew spread across the warehouse floor behind' });
const FILMS = [
  { id: 'vimeo-895502238', t: 'reel', c: null, s: '', u: 'https://vimeo.com/895502238' },
  { id: 'youtube-lmR6-qjutn0', t: 'clean', c: 'CAMR', s: 'Music video', u: 'https://www.youtube.com/watch?v=lmR6-qjutn0' },
  { id: 'youtube-E7N7HDnQjfI', t: 'description', c: 'Sammy Shiblaq', s: 'Music video', u: 'https://www.youtube.com/watch?v=E7N7HDnQjfI' },
  { id: 'youtube-9QGO20Jgz7s', t: 'wonderland', c: 'Nic at Night', s: 'Music video', u: 'https://www.youtube.com/watch?v=9QGO20Jgz7s' },
  { id: 'youtube-pwzi7LKu-_I', t: 'dide', c: 'Imanemun', s: 'Music video', u: 'https://www.youtube.com/watch?v=pwzi7LKu-_I' },
  { id: 'vimeo-895734192', t: 'ladera', c: null, s: 'Commercial', u: 'https://vimeo.com/895734192' },
  { id: 'youtube-ym7xEK50OT0', t: 'pear', c: null, s: 'Commercial', u: 'https://www.youtube.com/watch?v=ym7xEK50OT0' },
  { id: 'youtube-bqw03DYQavM', t: 'iasv', c: 'Immigrant Stories', s: 'Commercial', u: 'https://www.youtube.com/watch?v=bqw03DYQavM' },
  { id: 'youtube-1e1fYalqTJs', t: 'purgation', c: 'After Dark Fashion', s: 'Commercial', u: 'https://www.youtube.com/watch?v=1e1fYalqTJs' },
];
const CLIENTS = [['Google', 'Photography'], ['WIRED', 'Editorial'], ['Aurora Solar', 'Identity, digital'], ['JUBO', 'Campaign, film'], ["Ukiyo's Unknown", 'Art direction'], ['SAGO', 'Identity'], ["Jojo's Hot Chicken", 'Photography, digital']];
const LEDE = 'Made in the Bay Area. Released one issue at a time. The names are in the masthead.';
const IG = h => `https://www.instagram.com/${h}/`;
const BEACON = `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${process.env.CF_BEACON ?? 'a1d6ca77671245f5b497c2cf9acca9ab'}"}'></script>`;
// Kit's confirm link redirects to ?subscribed=1
const SUBOK = "if (/[?&]subscribed=1/.test(location.search)) { const o = f.querySelector('.ok'); o.textContent = 'You’re on the list.'; o.hidden = false; }";
const swap = (inner, cls = '') => `<span class="clip ${cls}">${inner}</span>`;

// five doors, fixed URLs (site structure, Julian 2026-12-15: "ring first")
Object.assign(LA, { nWork: 'Work', nObj: 'Objects', nStudio: 'Studio' });
const navFor = (here = '') => [['/issues/', 'nIssues', ''], ['/work/', 'nWork', ''], ['/objects/', 'nObj', 'xs'], ['/studio/', 'nStudio', 'xs'], ['/commission/', 'nComm', '']]
  .map(([h, id, c]) => `<li class="${c}"><a href="${h}"${h === here ? ' aria-current="page"' : ''}>${T(id, 'clamp(10px,.85vw,12px)')}</a></li>`).join('');
const nav = navFor();

const ring = `
<div class="splash" id="splash" aria-hidden="true"><div class="sl"><div class="ld">${T('loading', TF, 'mute')}<i class="bar"><b id="ldb"></b></i></div></div></div>
<section class="ring" id="ring" aria-labelledby="rh">
  <div class="stage" id="stage">
    <div class="rtop"><h1 class="rname" id="rh"><span class="px">${NAME()}</span></h1><p class="rlede">${LEDE}</p></div>
    <div class="scene" id="scene">${ISS.map((i, k) => `<button class="rc" data-k="${k}" data-id="${i.id}" data-cv="${i.cv}" data-t="${esc(i.title)}" data-l="${esc(LA[i.lab])}" aria-label="Open issue ${pad(i.n)}, ${esc(i.title)}"><i></i><i></i><i></i></button>`).join('')}</div>
    <div class="rinfo"><div class="meta">${T('now', TF, 'mute')}<span id="sp-now">${swap(T(ISS[0].id, TT), 'sp-t')}</span>${swap(T(ISS[0].lab, TL, 'mute'), 'sp-l')}</div>
      <button class="open" id="spopen" aria-describedby="sp-now">${T('open', 'clamp(9px,.8vw,11px)')}${ARR}</button></div>
  </div>
</section>`;

const row = s => { const i = ISS.find(x => x.id === s.id);
  return `<li><a href="#s-${s.id}"><span class="nn">${i ? pad(i.n) : ''}</span><span class="tt">${T(s.id, 'clamp(12px,1.25vw,18px)')}</span><img class="th" src="img/${s.img}.webp" alt="" loading="lazy"></a></li>`; };
const cta = (href, id) => `<a class="open" href="${href}">${T(id, 'clamp(9px,.8vw,11px)')}${ARR}</a>`;
const SPREADS = [['spread-1', 'Novocaine', 'Novocaine set huge in black beside a bob caught mid swing'], ['spread-2', 'Nyx', 'Nyx running the full page height beside a redhead on the studio floor', 'Anisa and Julian Gigola'],
  ['spread-3', 'Light Play', 'Light Play broken across the page beside a figure doubled by her own shadow'], ['spread-4', 'Unknown', 'Unknown set vertical beside a crouched figure and a CRT', 'Brand work for @ukiyosunknown']];
const drop = `
<section class="drop" id="issue" aria-labelledby="ih">
  <div class="covs">
    <a class="cv" href="/issues/001/" tabindex="-1" aria-hidden="true"><img src="ai/totem.webp" alt=""></a>
    <a class="cv sq" href="/issues/001/" tabindex="-1" aria-hidden="true"><img src="ai/diesel.webp" alt=""></a>
  </div>
  <div class="dt">
    ${T('print', TF, 'mute')}
    <h2 id="ih" style="margin:0">${T('issue1', 'clamp(30px,5vw,84px)')}</h2>
    <p class="lede">Two covers. Totem and Diesel. Printed once, sealed in chrome. The list gets first call.</p>
    <p class="buy">${T('buyline', TF)}</p>
    ${cta('/issues/001/', 'getIssue')}
    <img class="pk" src="ai/mag-pack.webp" alt="Issue 001 half out of a chrome slipcase with the P mark pressed into it" loading="lazy">
  </div>
</section>
<section class="film inside" id="inside" aria-labelledby="xh">
  <div class="hd"><h2 id="xh" style="margin:0">${T('inside', 'clamp(22px,2.6vw,40px)')}</h2>${T('issue1', TF, 'mute')}</div>
  <div class="reel sp">${SPREADS.map(([f, n, a, c]) => `<a href="/issues/001/"><div class="po"><img src="ai/${f}.webp" alt="${esc(a)}" loading="lazy"></div><span class="by">${esc(c ? `${n} ${D} ${c}` : n)}</span></a>`).join('')}</div>
</section>`;
const objects = `
<section class="obj" id="objects" aria-labelledby="oh">
  <div class="hd"><h2 id="oh" style="margin:0">${T('objects', 'clamp(22px,2.6vw,40px)')}</h2>${T('small', TF, 'mute')}</div>
  <div class="og">
    <figure><img src="ai/hoodie.webp" alt="Washed black hoodie, plcbo on the chest, P mark on the cuff, under one hard spot" loading="lazy"><figcaption>Hoodie</figcaption></figure>
    <figure><img src="ai/clothing-pack.webp" alt="Black tee in black tissue, orange seal, chrome lid with the P mark" loading="lazy"><figcaption>Tee</figcaption></figure>
    <figure><img src="ai/box.webp" alt="Chrome box with the P mark pressed into the lid and an orange issue label" loading="lazy"><figcaption>Chrome box</figcaption></figure>
  </div>
  <div class="ft">${cta('/objects/#join', 'drop')}</div>
</section>`;
const studio = `
<section class="obj st" id="studio" aria-labelledby="sh">
  <div class="hd"><h2 id="sh" style="margin:0">${T('studio', 'clamp(22px,2.6vw,40px)')}</h2></div>
  <div class="og two">
    <figure><img src="ai/flyer.webp" alt="Issue 001 poster pasted on concrete, the wordmark behind the model" loading="lazy"><figcaption>Paste-up</figcaption></figure>
    <figure><img src="ai/card.webp" alt="Black cards and envelopes with the plcbo wordmark and orange tabs" loading="lazy"><figcaption>Cards</figcaption></figure>
  </div>
</section>`;
const contents = `
<section class="spread c" id="contents" aria-labelledby="ch">
  <div class="pg l">
    <h2 id="ch" style="margin:0">${T('contents', 'clamp(22px,2.6vw,40px)')}</h2>
    <ol class="toc">${STORIES.slice(0, 4).map(row).join('')}</ol>
    <details class="more"><summary>${T('story', TF, 'mute')}<span class="n">All ${STORIES.length} stories</span><i aria-hidden="true">+</i></summary>
      <ol class="toc" start="5">${STORIES.slice(4).map(row).join('')}</ol></details>
  </div>
  <div class="pg r">
    <p class="lede">${LEDE}</p>
    <p class="clients">Commissioned by ${CLIENTS.map(c => `<b>${esc(c[0])}</b>`).join(', ')}.</p>
  </div>
</section>`;

const spread = s => `
<article class="spread ${s.k}" id="s-${s.id}" aria-labelledby="h-${s.id}">
  <div class="pg ph"><img src="img/${s.img}.webp" alt="${esc(s.cap)}" loading="lazy" style="object-position:${s.pos}"></div>
  <div class="pg tx">
    <div class="folio">${NAME(TF)}${T(s.lab || 'story', TF, 'mute')}</div>
    <div class="mid">${s.head === 'cover' ? T('cover', TF, 'mute') : ''}
      <h2 id="h-${s.id}" tabindex="-1" style="margin:0">${T(s.id, TS)}</h2>
      ${s.cap ? `<p class="cap" aria-hidden="true">${esc(s.cap)}</p>` : ''}</div>
    <div class="folio bot">${T('credit', TF, 'mute')}</div>
  </div>
</article>`;

const filmSec = `
<section class="film" id="film" aria-labelledby="fh">
  <div class="hd"><h2 id="fh" style="margin:0">${T('onscreen', 'clamp(22px,2.6vw,40px)')}</h2>
    <span class="ctl"><button class="rnd" id="fp" aria-label="Previous film">${ARL}</button><button class="rnd" id="fn" aria-label="Next film">${ARR}</button></span></div>
  <div class="reel" id="reel">${FILMS.map(f => `
    <a href="${f.u}" target="_blank" rel="noopener"><div class="po"><img src="/img/${f.id}.webp" alt="" loading="lazy"></div>
      ${T(f.t, 'clamp(12px,1.1vw,16px)')}<span class="by">${esc([f.c, f.s].filter(Boolean).join(', '))}</span></a>`).join('')}</div>
</section>`;
const mastSec = `
<section class="spread c" id="masthead" aria-labelledby="mh" style="margin-top:clamp(80px,10vw,0px)">
  <div class="pg l"><h2 id="mh" style="margin:0">${T('masthead', 'clamp(22px,2.6vw,40px)')}</h2></div>
  <div class="pg r mast"><dl>
    <div><dt>Photo, AD, direction</dt><dd>Julian Gigola</dd></div>
    <div><dt>Work</dt><dd>Photography, film and direction. Stylists, models and art directors brought in per shoot.</dd></div>
    <div><dt>Based</dt><dd>San Francisco Bay Area. Shoots in SF, NY and LA.</dd></div>
    <div><dt>Commissioned by</dt><dd>${CLIENTS.map(c => c[0] === "Ukiyo's Unknown" ? `<a href="${IG('ukiyosunknown')}" target="_blank" rel="noopener">${esc(c[0])}</a>` : esc(c[0])).join(', ')}</dd></div>
  </dl></div>
</section>`;
const commSec = `
<section class="back" id="commission" aria-labelledby="bh" style="margin-top:0">
  <div class="ph"><img src="/img/vigil-01.webp" alt="Kneeling in a black top and lace skirt, a long jagged sword held upright, eyes on the lens"></div>
  <div class="fade"></div>
  <div class="top">${NAME('auto', 'name').replace('src="t/', 'src="/t/')}<h1 id="bh" style="margin:clamp(10px,1.6vw,22px) 0 0">${T('commissions', TT)}</h1></div>
  <div class="lock">
    <p class="ask">Send the brief and the dates. Tell me what the frames are for.</p>
    <a class="mail" href="mailto:contact@plcbo.co">contact@plcbo.co</a>
    <div class="lab">${T('cities', TL)}${T('credit', TL)}</div>
  </div>
</section>`;
const COLO = `<footer class="colo"><span>&copy; 2026 PLCBO ${D} ${LA.cities}</span><a href="/issues/001/#join">The list</a><a href="${IG('plcbo')}" target="_blank" rel="noopener">Instagram</a><span>Photo, AD, direction: Julian Gigola</span></footer>`;

// home: the ring, the issue, the stories. Everything else has its own page now.
const body = ring + drop + contents + STORIES.map(spread).join('') + '\n' + COLO;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>PLCBO | photography, film and direction</title>
<meta name="description" content="${esc(LEDE)}">
<meta property="og:title" content="PLCBO"><meta property="og:description" content="${esc(LEDE)}"><meta property="og:image" content="img/shot-ring.jpg">
<link rel="icon" href="img/mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://use.typekit.net" crossorigin>
<link rel="stylesheet" href="https://use.typekit.net/ikr5goc.css">
<link rel="stylesheet" href="site.css">
${BEACON}
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#contents">Skip to contents</a>
<header class="nav" id="nav">
  <a href="#top" aria-label="PLCBO, back to the cover"><img class="p" src="img/mark.svg" alt=""></a>
  <nav aria-label="Main"><ul id="links">${nav}</ul></nav>
</header>
<main id="top">${body}
</main>
<p class="subok" id="subok" role="status" hidden>You’re on the list.</p>
<script>${SUBOK.replace("f.querySelector('.ok')", "document.getElementById('subok')").replace('o.hidden = false; }', 'o.hidden = false; setTimeout(() => { o.hidden = true; }, 6000); }')}</script>
<script src="main.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(path.join(HERE, 'index.html'), html);

// ===== pages: /issues/, /issues/001/, /work/, /work/<slug>/, /objects/, /studio/, /commission/ =====
const FORM = 'https://app.kit.com/forms/10321171/subscriptions';
const form = btn => `
    <form id="join" class="join" action="${FORM}" method="post" target="sink">
      <label><span>Email</span><input type="email" name="email_address" required autocomplete="email" placeholder="you@domain.com"></label>
      <label><span>Name <em>optional</em></span><input type="text" name="fields[first_name]" autocomplete="name"></label>
      <button class="open" type="submit">${T(btn, 'clamp(9px,.8vw,11px)')}${ARR}</button>
      <p class="ok" role="status" aria-live="polite" hidden>Check your inbox to confirm.</p>
    </form>
    <iframe name="sink" title="" hidden></iframe>`;
const FORMJS = `const f = document.getElementById('join');
if (f) { f.addEventListener('submit', e => { e.preventDefault(); const b = f.querySelector('button'); b.disabled = true;
  fetch(f.action, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(f)) })
    .then(() => { f.classList.add('sent'); f.querySelector('.ok').hidden = false; f.reset(); })
    .catch(() => { b.disabled = false; f.submit(); }); });
${SUBOK} }`;
const REELJS = `const reel = document.getElementById('reel');
if (reel) { const step = d => reel.scrollBy({ left: d * (reel.firstElementChild.nextElementSibling.offsetWidth + 16), behavior: 'smooth' });
  document.getElementById('fp').onclick = () => step(-1); document.getElementById('fn').onclick = () => step(1); }`;
Object.assign(TI, { pIssues: 'Issues', pWork: 'Work', pStudio: 'Studio', pContents: 'Contents', pInside: 'Inside', pCredits: 'Credits' });
Object.assign(LA, { thelist: 'The list', dropl: `Objects 001 ${D} drop list`, issl: `Issue 001 ${D} in print`, buyline: `Issue 001 ${D} $25 ${D} January 2027`, kIssues: `In print ${D} one at a time`, kWork: `Photo ${D} film ${D} direction`,
  kStudio: `SF ${D} NY ${D} LA`, soon: `Issue 002 ${D} in production`, next: 'Next', prev: 'Previous', comm: 'Commission' });
const head = (k, t, lede) => `<header class="phd">${T(k, TF, 'mute')}<h1 style="margin:0">${T(t, 'clamp(34px,5.4vw,92px)')}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</header>`;
const PAGES = [];
const page = ({ url, title, desc, img = '/img/shot-ring.jpg', main, js = '' }) => PAGES.push([url, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | PLCBO</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)} | PLCBO"><meta property="og:image" content="${img}">
<link rel="icon" href="/img/mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://use.typekit.net" crossorigin>
<link rel="stylesheet" href="https://use.typekit.net/ikr5goc.css">
<link rel="stylesheet" href="/site.css">
${BEACON}
</head>
<body class="sub">
<header class="nav">
  <a href="/" aria-label="PLCBO, home"><img class="p" src="/img/mark.svg" alt=""></a>
  <nav aria-label="Main"><ul>${navFor(url.replace(/^(\/[^/]+\/).*/, '$1'))}</ul></nav>
</header>
<main class="pgw">${main}
</main>
${COLO}
<script>${FORMJS}
${js}</script>
</body>
</html>
`]);

// /issues/
page({ url: '/issues/', title: 'Issues', desc: 'PLCBO in print. One issue at a time, printed once.', main: `
${head('kIssues', 'pIssues', 'Printed once. No reprints. Each issue gets a number and keeps it.')}
<ol class="iss blk">
  <li><a href="/issues/001/"><img src="/img/issue-001/cover.webp" alt="Issue 001 cover, Totem"><span class="ln">${T('issue1', TT)}${T('buyline', TF, 'mute')}</span></a></li>
  <li class="soon"><div class="ph0"><img src="/img/mark.svg" alt=""></div><span class="ln">${T('soon', TF, 'mute')}</span></li>
</ol>` });


// the flip book: 12 leaves, page 2k+1 on the front, 2k+2 on the back; full screen, one spread at a time (one page on a phone)
const pg2 = n => String(n).padStart(2, '0');
const FLIP = `<section class="flipw" id="inside" aria-label="Issue 001, page through">
  <div class="book" id="book">${Array.from({ length: 12 }, (_, k) => `<div class="leaf" style="z-index:${12 - k}"><img class="fr" src="/img/issue-001/pages/p${pg2(2 * k + 1)}.webp" alt="Page ${2 * k + 1}"${k > 1 ? ' loading="lazy"' : ''}><img class="bk" src="/img/issue-001/pages/p${pg2(2 * k + 2)}.webp" alt="Page ${2 * k + 2}"${k > 1 ? ' loading="lazy"' : ''}></div>`).join('')}</div>
  <div class="fctl"><button class="rnd" id="bp" aria-label="Previous page">${ARL}</button><span class="f fl mute" id="bl" aria-live="polite" style="--h:${TF}">Cover</span><button class="rnd" id="bx" aria-label="Next page">${ARR}</button></div>
</section>`;
const FLIPJS = `{ const book = document.getElementById('book'), L = [...book.children], N = L.length, lab = document.getElementById('bl');
  const one = matchMedia('(max-width:699px)'); let f = 0, side = 'r';
  const z = () => L.forEach((l, k) => { if (!l.dataset.m) l.style.zIndex = k < f ? k + 1 : N - k; });
  const flip = (k, on) => { const l = L[k]; l.dataset.m = 1; l.style.zIndex = N + 2; l.classList.toggle('on', on);
    setTimeout(() => { delete l.dataset.m; z(); }, 950); };
  const draw = () => { const x = one.matches ? (side === 'r' ? -25 : 25) : (f === 0 ? -25 : f === N ? 25 : 0);
    book.style.translate = x + '% 0';
    lab.textContent = one.matches ? 'Page ' + (side === 'r' ? 2 * f + 1 : 2 * f) + ' of 24' : f === 0 ? 'Cover' : f === N ? 'Back cover' : 'Pages ' + 2 * f + ' and ' + (2 * f + 1); };
  const next = () => { if (one.matches) { if (side === 'r') { if (f < N) { flip(f, true); f++; side = 'l'; } } else if (f < N) side = 'r'; }
    else if (f < N) { flip(f, true); f++; } draw(); };
  const prev = () => { if (one.matches) { if (side === 'l') { f--; flip(f, false); side = 'r'; } else if (f > 0) side = 'l'; }
    else if (f > 0) { f--; flip(f, false); } draw(); };
  document.getElementById('bx').onclick = next; document.getElementById('bp').onclick = prev;
  let x0 = null; book.addEventListener('pointerdown', e => { x0 = e.clientX; });
  book.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) return dx < 0 ? next() : prev();
    const r = book.getBoundingClientRect(), mid = one.matches ? innerWidth / 3 : r.left + r.width / 2; e.clientX < mid ? prev() : next(); });
  addEventListener('keydown', e => { if (e.target.closest('input,textarea')) return; const b = document.getElementById('inside').getBoundingClientRect();
    if (b.top > innerHeight / 2 || b.bottom < innerHeight / 2) return; if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); });
  one.addEventListener('change', () => { side = 'r'; draw(); }); z(); draw(); }`;

// /issues/001/
const TOC1 = [['03', 'Letter', 'Julian Gigola'], ['04', 'Totem', 'Anya Fam'], ['08', 'Novocaine', 'Phoebe'], ['12', 'Nyx', '@anisajadee'], ['16', 'Light Play', 'Giselle'],
  ['18', 'Unknown', 'Ukiyosunknown'], ['20', 'Diesel', 'For Successful Living'], ['22', 'Artist', 'Julian Gigola'], ['23', 'Colophon', 'Credits']];
page({ url: '/issues/001/', js: FLIPJS, title: 'Issue 001', img: '/img/issue-001/cover.webp', desc: 'Issue 001. Totem on the cover. 24 pages, printed once, $25.', main: `${FLIP}
<div class="su">
  <div class="sp"><img src="/img/issue-001/pages/p24.webp" alt="Issue 001 back cover" loading="lazy"></div>
  <div class="sx">
    ${T('issl', TF, 'mute')}
    <h1 style="margin:0">${T('issue1', 'clamp(34px,5.4vw,92px)')}</h1>
    <p class="lede">Totem on the cover. 24 pages, printed once, sealed in chrome.</p><p class="lede">No reprints. The list gets first call.</p>
    <p class="buy">${T('buyline', TF)}</p>${form('getIssue')}
  </div>
</div>
<section class="blk" aria-labelledby="c1"><div class="hd"><h2 id="c1" style="margin:0">${T('pContents', 'clamp(22px,2.6vw,40px)')}</h2>${T('issue1', TF, 'mute')}</div>
  <ol class="toc w">${TOC1.map(([n, t, b]) => `<li><span class="row"><span class="nn">${n}</span><span class="tt"><span class="f ft" style="--h:clamp(12px,1.25vw,18px)">${esc(t)}</span></span><span class="ty">${esc(b)}</span></span></li>`).join('')}</ol></section>
<section class="blk" aria-labelledby="k1"><div class="hd"><h2 id="k1" style="margin:0">${T('pCredits', 'clamp(22px,2.6vw,40px)')}</h2></div>
  <div class="mast"><dl>
    <div><dt>Photography</dt><dd>Julian Gigola, all photographs</dd></div>
    <div><dt>Totem</dt><dd>Model Anya Fam <a href="${IG('rice666s')}" target="_blank" rel="noopener">@rice666s</a></dd></div>
    <div><dt>Novocaine</dt><dd>Model Phoebe <a href="${IG('phoebe2phly')}" target="_blank" rel="noopener">@phoebe2phly</a></dd></div>
    <div><dt>Nyx</dt><dd>Model <a href="${IG('anisajadee')}" target="_blank" rel="noopener">@anisajadee</a></dd></div>
    <div><dt>Light Play</dt><dd>Model Giselle <a href="${IG('_giselerivera')}" target="_blank" rel="noopener">@_giselerivera</a></dd></div>
    <div><dt>Unknown</dt><dd>Garments <a href="${IG('ukiyosunknown')}" target="_blank" rel="noopener">@ukiyosunknown</a> ${D} styling @tokio.arc ${D} in frame @xtc_ryan ${D} BTS @nxcoleramos</dd></div>
    <div><dt>Diesel (spec)</dt><dd>Creative director @lyn3ett3 ${D} art director @kianiixchel ${D} full credits on page 23</dd></div>
  </dl></div></section>` });

// /work/ and /work/<slug>/
const FR = json('frames.json');
const WORK = ISS.map(i => ({ id: i.id, slug: i.slug, n: i.n, ty: 'Photo', cap: i.cap, img: i.img }))
  .concat([{ id: 'diesel', slug: 'diesel', n: ISS.length + 1, ty: 'Campaign, spec', cap: STORIES.find(s => s.id === 'diesel').cap, img: 'diesel-03' }]);
page({ url: '/work/', title: 'Work', desc: 'Every PLCBO story, numbered. Photo, film and direction.', js: REELJS, main: `
${head('kWork', 'pWork', LEDE)}
<section class="blk"><ol class="toc w">${WORK.map(w => `<li><a href="/work/${w.slug}/"><span class="nn">${pad(w.n)}</span><span class="tt">${T(w.id, 'clamp(12px,1.25vw,18px)')}</span><span class="ty">${w.ty}</span><img class="th" src="/img/${w.img}.webp" alt="" loading="lazy"></a></li>`).join('')}</ol></section>
${filmSec}` });
WORK.forEach((w, k) => {
  const fr = FR[w.slug] || [], prev = WORK[(k + WORK.length - 1) % WORK.length], next = WORK[(k + 1) % WORK.length];
  const hero = `/img/${w.img}.webp`, gal = fr.filter(f => !w.img.endsWith('-' + f)).slice(0, 5); // hero is the cover frame its caption describes
  page({ url: `/work/${w.slug}/`, title: TI[w.id], img: hero, desc: w.cap, main: `
<div class="su">
  <div class="sp"><img src="${hero}" alt="${esc(w.cap)}"></div>
  <div class="sx">
    <span class="f fl mute" style="--h:${TF}">No. ${pad(w.n)} ${D} ${esc(w.ty)}</span>
    <h1 style="margin:0">${T(w.id, 'clamp(34px,5.4vw,92px)')}</h1>
    <p class="lede">${esc(w.cap)}</p>
    <div class="mast"><dl><div><dt>Photo, AD, direction</dt><dd>Julian Gigola</dd></div></dl></div>
    ${cta('/commission/', 'comm')}
  </div>
</div>
<div class="gal">${gal.map(f => `<figure><img src="/img/work/${w.slug}/${f}.webp" alt="" loading="lazy"><figcaption>${esc(TI[w.id])} ${f} ${D} photo Julian Gigola</figcaption></figure>`).join('')}</div>
<nav class="pn" aria-label="More work"><a href="/work/${prev.slug}/">${T('prev', TF, 'mute')} ${T(prev.id, TF)}</a><a href="/work/${next.slug}/">${T('next', TF, 'mute')} ${T(next.id, TF)}</a></nav>` });
});

// /objects/, /studio/, /commission/
page({ url: '/objects/', title: 'Objects 001', img: '/ai/hoodie.webp', desc: 'Hoodie, tee, chrome box. Small run, no restock.', main: `
${head('dropl', 'objects', 'Hoodie. Tee. Chrome box. Small run, no restock. The drop list gets the link first.')}
${objects.replace(/<h2 id="oh"[^]*?<\/h2>/, '').replace(/<figcaption>/g, (m => { let n = 0; return () => `<figcaption>Object 0${++n} ${D} `; })()).replace(/src="ai\//g, 'src="/ai/').replace(/<div class="ft">[^]*?<\/div>/, `<div class="ft">${form('drop')}</div>`)}` });
page({ url: '/studio/', title: 'Studio', desc: LEDE, main: `
${head('kStudio', 'pStudio', LEDE)}
${studio.replace(/<div class="hd">[^]*?<\/div>/, '').replace(/src="ai\//g, 'src="/ai/')}
${mastSec}` });
page({ url: '/commission/', title: 'Commission', img: '/img/vigil-01.webp', desc: 'Send the brief and the dates. contact@plcbo.co', main: commSec });

// old URLs keep working
const moved = to => `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>PLCBO</title><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">Moved here</a></html>\n`;
fs.writeFileSync(path.join(HERE, 'issue.html'), moved('/issues/001/'));
fs.writeFileSync(path.join(HERE, 'objects.html'), moved('/objects/'));
for (const [url, h] of PAGES) { const d = path.join(HERE, url); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'index.html'), h); }

// copy every image the home page references from the mock's folder, then check every page's images exist
const used = new Set([...html.matchAll(/(?:src|content)="img\/([^"]+)"/g)].map(m => m[1]).concat(ISS.map(i => `cover-${i.cv}.webp`), ['shot-ring.jpg']));
let miss = [];
for (const f of used) { const a = path.join(SRC, f); if (fs.existsSync(a)) fs.copyFileSync(a, path.join(HERE, 'img', f)); else if (!fs.existsSync(path.join(HERE, 'img', f))) miss.push(f); }
for (const [url, h] of PAGES) for (const m of h.matchAll(/(?:src|content)="(\/(?:img|ai|t)\/[^"]+)"/g)) if (!fs.existsSync(path.join(HERE, m[1]))) miss.push(url + ' ' + m[1]);
if (miss.length) { console.error('missing images:', [...new Set(miss)].join(', ')); process.exit(1); }
console.log(`index.html: ${ISS.length} issues, ${STORIES.length} spreads, ${used.size} images; ${PAGES.length} pages`);
