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

const navFor = (pre = '') => [['issue.html', 'nIssue', ''], [pre + '#top', 'nIssues', 'xs'], [pre + '#film', 'nFilm', ''], [pre + '#masthead', 'nMast', 'xs'], [pre + '#commission', 'nComm', '']]
  .map(([h, id, c]) => `<li class="${c}"><a href="${h}">${T(id, 'clamp(10px,.85vw,12px)')}</a></li>`).join('');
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
    <a class="cv" href="issue.html" tabindex="-1" aria-hidden="true"><img src="ai/totem.webp" alt=""></a>
    <a class="cv sq" href="issue.html" tabindex="-1" aria-hidden="true"><img src="ai/diesel.webp" alt=""></a>
  </div>
  <div class="dt">
    ${T('print', TF, 'mute')}
    <h2 id="ih" style="margin:0">${T('issue1', 'clamp(30px,5vw,84px)')}</h2>
    <p class="lede">Two covers. Totem and Diesel. Printed once, sealed in chrome. The list gets first call.</p>
    ${cta('issue.html', 'getIssue')}
    <img class="pk" src="ai/mag-pack.webp" alt="Issue 001 half out of a chrome slipcase with the P mark pressed into it" loading="lazy">
  </div>
</section>
<section class="film inside" id="inside" aria-labelledby="xh">
  <div class="hd"><h2 id="xh" style="margin:0">${T('inside', 'clamp(22px,2.6vw,40px)')}</h2>${T('issue1', TF, 'mute')}</div>
  <div class="reel sp">${SPREADS.map(([f, n, a, c]) => `<a href="issue.html"><div class="po"><img src="ai/${f}.webp" alt="${esc(a)}" loading="lazy"></div><span class="by">${esc(c ? `${n} ${D} ${c}` : n)}</span></a>`).join('')}</div>
</section>`;
const objects = `
<section class="obj" id="objects" aria-labelledby="oh">
  <div class="hd"><h2 id="oh" style="margin:0">${T('objects', 'clamp(22px,2.6vw,40px)')}</h2>${T('small', TF, 'mute')}</div>
  <div class="og">
    <figure><img src="ai/hoodie.webp" alt="Washed black hoodie, plcbo on the chest, P mark on the cuff, under one hard spot" loading="lazy"><figcaption>Hoodie</figcaption></figure>
    <figure><img src="ai/clothing-pack.webp" alt="Black tee in black tissue, orange seal, chrome lid with the P mark" loading="lazy"><figcaption>Tee</figcaption></figure>
    <figure><img src="ai/box.webp" alt="Chrome box with the P mark pressed into the lid and an orange issue label" loading="lazy"><figcaption>Chrome box</figcaption></figure>
  </div>
  <div class="ft">${cta('objects.html', 'drop')}</div>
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

const body = ring + drop + contents + STORIES.map(spread).join('') + objects + `
<section class="film" id="film" aria-labelledby="fh">
  <div class="hd"><h2 id="fh" style="margin:0">${T('onscreen', 'clamp(22px,2.6vw,40px)')}</h2>
    <span class="ctl"><button class="rnd" id="fp" aria-label="Previous film">${ARL}</button><button class="rnd" id="fn" aria-label="Next film">${ARR}</button></span></div>
  <div class="reel" id="reel">${FILMS.map(f => `
    <a href="${f.u}" target="_blank" rel="noopener"><div class="po"><img src="img/${f.id}.webp" alt="" loading="lazy"></div>
      ${T(f.t, 'clamp(12px,1.1vw,16px)')}<span class="by">${esc([f.c, f.s].filter(Boolean).join(', '))}</span></a>`).join('')}</div>
</section>
${studio}
<section class="spread c" id="masthead" aria-labelledby="mh" style="margin-top:clamp(80px,10vw,0px)">
  <div class="pg l"><h2 id="mh" style="margin:0">${T('masthead', 'clamp(22px,2.6vw,40px)')}</h2></div>
  <div class="pg r mast"><dl>
    <div><dt>Photo, AD, direction</dt><dd>Julian Gigola</dd></div>
    <div><dt>Work</dt><dd>Photography, film and direction. Stylists, models and art directors brought in per shoot.</dd></div>
    <div><dt>Based</dt><dd>San Francisco Bay Area. Shoots in SF, NY and LA.</dd></div>
    <div><dt>Commissioned by</dt><dd>${CLIENTS.map(c => c[0] === "Ukiyo's Unknown" ? `<a href="${IG('ukiyosunknown')}" target="_blank" rel="noopener">${esc(c[0])}</a>` : esc(c[0])).join(', ')}</dd></div>
  </dl></div>
</section>
<section class="back" id="commission" aria-labelledby="bh">
  <div class="ph"><img src="img/vigil-01.webp" alt="Kneeling in a black top and lace skirt, a long jagged sword held upright, eyes on the lens" loading="lazy"></div>
  <div class="fade"></div>
  <div class="top">${NAME('auto', 'name')}<h2 id="bh" style="margin:clamp(10px,1.6vw,22px) 0 0">${T('commissions', TT)}</h2></div>
  <div class="lock">
    <p class="ask">Send the brief and the dates. Tell me what the frames are for.</p>
    <a class="mail" href="mailto:contact@plcbo.co">contact@plcbo.co</a>
    <div class="lab">${T('cities', TL)}${T('credit', TL)}</div>
  </div>
</section>
<footer class="colo"><span>&copy; 2026 PLCBO</span><a href="${IG('plcbo')}" target="_blank" rel="noopener">Instagram</a><span>Photo, AD, direction: Julian Gigola</span></footer>`;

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

// sign-up pages: both post to the PLCBO Kit form (double opt-in; the confirm link lands on ?subscribed=1)
const FORM = 'https://app.kit.com/forms/10321171/subscriptions';
const signup = ({ file, title, kicker, head, lines, img, alt, btn, done }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | PLCBO</title>
<meta name="description" content="${esc(lines.join(' '))}">
<meta property="og:title" content="${esc(title)} | PLCBO"><meta property="og:image" content="${img}">
<link rel="icon" href="img/mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://use.typekit.net" crossorigin>
<link rel="stylesheet" href="https://use.typekit.net/ikr5goc.css">
<link rel="stylesheet" href="site.css">
${BEACON}
</head>
<body class="sub">
<a class="skip" href="#join">Skip to the form</a>
<header class="nav">
  <a href="index.html" aria-label="PLCBO, home"><img class="p" src="img/mark.svg" alt=""></a>
  <nav aria-label="Main"><ul>${navFor('index.html')}</ul></nav>
</header>
<main class="su">
  <div class="sp"><img src="${img}" alt="${esc(alt)}"></div>
  <div class="sx">
    ${T(kicker, TF, 'mute')}
    <h1 style="margin:0">${T(head, 'clamp(34px,5.4vw,92px)')}</h1>
    ${lines.map(l => `<p class="lede">${esc(l)}</p>`).join('')}
    <form id="join" class="join" action="${FORM}" method="post" target="sink">
      <label><span>Email</span><input type="email" name="email_address" required autocomplete="email" placeholder="you@domain.com"></label>
      <label><span>Name <em>optional</em></span><input type="text" name="fields[first_name]" autocomplete="name"></label>
      <button class="open" type="submit">${T(btn, 'clamp(9px,.8vw,11px)')}${ARR}</button>
      <p class="ok" role="status" aria-live="polite" hidden>${esc(done)}</p>
    </form>
    <iframe name="sink" title="" hidden></iframe>
  </div>
</main>
<footer class="colo"><span>&copy; 2026 PLCBO</span><a href="${IG('plcbo')}" target="_blank" rel="noopener">Instagram</a><span>Photo, AD, direction: Julian Gigola</span></footer>
<script>
const f = document.getElementById('join');
f.addEventListener('submit', e => { e.preventDefault(); const b = f.querySelector('button'); b.disabled = true;
  fetch(f.action, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(f)) })
    .then(() => { f.classList.add('sent'); f.querySelector('.ok').hidden = false; f.reset(); })
    .catch(() => { b.disabled = false; f.submit(); }); });
${SUBOK}
</script>
</body>
</html>
`;
LA.thelist = 'The list'; LA.dropl = `Objects 001 ${D} drop list`; LA.issl = `Issue 001 ${D} in print`;
fs.writeFileSync(path.join(HERE, 'issue.html'), signup({ file: 'issue', title: 'Issue 001', kicker: 'issl', head: 'issue1',
  lines: ['Totem on the cover. Printed once, sealed in chrome.', 'No reprints. The list gets first call.'],
  img: 'ai/totem.webp', alt: 'Issue 001 cover: a white painted face, a black disc between the eyes, plcbo in silver', btn: 'getIssue', done: 'Check your inbox to confirm.' }));
fs.writeFileSync(path.join(HERE, 'objects.html'), signup({ file: 'objects', title: 'Objects 001', kicker: 'dropl', head: 'objects',
  lines: ['Hoodie. Tee. Chrome box.', 'Small run, no restock. The drop list gets the link first.'],
  img: 'ai/hoodie.webp', alt: 'Washed black hoodie, plcbo on the chest, P mark on the cuff, under one hard spot', btn: 'drop', done: 'Check your inbox to confirm.' }));


// copy every image the page references, from the mock's folder
const used = new Set([...html.matchAll(/(?:src|content)="img\/([^"]+)"/g)].map(m => m[1]).concat(ISS.map(i => `cover-${i.cv}.webp`), ['shot-ring.jpg']));
let miss = [];
for (const f of used) { const a = path.join(SRC, f); if (fs.existsSync(a)) fs.copyFileSync(a, path.join(HERE, 'img', f)); else if (!fs.existsSync(path.join(HERE, 'img', f))) miss.push(f); }
if (miss.length) { console.error('missing images:', miss.join(', ')); process.exit(1); }
console.log(`index.html: ${ISS.length} issues, ${STORIES.length} spreads, ${used.size} images`);
