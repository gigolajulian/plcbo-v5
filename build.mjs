// Builds the site from the approved mock (../plan-flow/mock.html, artifact W3kMFovDi5KiE1wXMp4VMp).
// The mock is the one source: edit it, then run  node build.mjs  (MODE=tease for the launch tease, CF_BEACON=<token>
// for Cloudflare Web Analytics). It strips the mock's chrome (tool bar, view switch, note box, saved state), swaps hash
// routes for real paths, posts forms to Kit, writes one page per route with its own share card, the icons and 404.html,
// and copies the images and type the pages use into m/ and t/. Fails loudly if the mock moved.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const HERE = path.dirname(fileURLToPath(import.meta.url)), SRC = path.join(HERE, '..', 'plan-flow');
const MODE = process.env.MODE === 'tease' ? 'tease' : 'full', CF = process.env.CF_BEACON ?? 'a1d6ca77671245f5b497c2cf9acca9ab', SITE = 'https://plcbo.co';
const KIT = 'https://app.kit.com/forms/10321171/subscriptions'; // Kit form "PLCBO site signup": double opt-in, confirmed land on /?subscribed=1
let src = fs.readFileSync(path.join(SRC, 'mock.html'), 'utf8');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('mock moved: ' + a); return s.slice(i + a.length, j); };
const rep = (s, a, b) => { if (!s.includes(a)) throw new Error('mock moved: ' + a.slice(0, 70)); return s.split(a).join(b); };

// css: drop the tool bar, note box and toast; the frame is the whole screen
let css = cut(src, '<style>\n', '</style>');
css = css.replace(/\/\* tool bar:[\s\S]*?\.toast\.on\{opacity:1\}\n/, m => { if (!m.includes('.tb{')) throw new Error('mock moved: toolbar css'); return ''; });
css = rep(css, '#frame{position:fixed;left:0;top:44px;width:100vw;height:calc(100vh - 44px);', '#frame{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;');
css = rep(css, '#frame.fx{outline:1px solid #232326}\n', '');
css = rep(css, '.ok{font:500 12px "IBM Plex Mono",monospace;color:#A99CF0}', '.ok{font-size:13px;color:#f4f4f3}');
if (/IBM Plex|A99CF0|\.tb\b/.test(css)) throw new Error('mock chrome left in css');

// js: flags come from the url only, nothing is saved, no mock controls
let js = cut(src, '<script>\n{', '\n}\n</script>');
js = rep(js, "try{Object.assign(S,JSON.parse(localStorage.getItem('plcbo-mock-v1'))||{})}catch(e){}\n", '');
js = rep(js, "if(q.get('view'))S.v=q.get('view');\n", '');
js = rep(js, 'cov:Math.random()<.5?0:1', 'cov:window.PCOV||0'); // the head picks the cover so it can preload it
js = rep(js, "if(q.get('launch'))S.launch=q.get('launch');", `S.launch='${MODE}';`);
js = js.replace(/const save=\(\)=>\{[^\n]*\n/, '');
js = rep(js, " $('#pgSel').value=ITEMS[h]?h:page;\n", '');
js = rep(js, " document.title='PLCBO mock: '+(R.find(r=>r[0]===page)[3]);", " document.title=page==='home'?'plcbo':'plcbo: '+(R.find(r=>r[0]===page)[3]);");
js = js.slice(0, js.indexOf('// view: fit, or a true 390')) + js.slice(js.indexOf('function press(){'));
// routes are real paths (/issue-001/), so a shared link opens the right page; old #hash links still land
js = rep(js, "const vp=$('#vp');", "const vp=$('#vp');\nconst ROUTE=()=>decodeURIComponent(location.pathname.split('/').filter(Boolean)[0]||'')||location.hash.slice(1)||'home';\nconst URLOF=h=>h==='home'?'/':'/'+h+'/';");
js = rep(js, " if(location.hash.slice(1)!==h){try{history.pushState(null,'','#'+h)}catch(e){location.hash=h}}", " if(location.pathname!==URLOF(h))history.pushState(null,'',URLOF(h));");
js = rep(js, "const a=e.target.closest('a[href^=\"#\"]');if(!a||a.closest('.tb'))return;\n const h=a.getAttribute('href').slice(1);", "const a=e.target.closest('a[data-r],a[href^=\"#\"]');if(!a)return;\n const h=a.dataset.r||a.getAttribute('href').slice(1);");
js = rep(js, "addEventListener('popstate',()=>render(location.hash.slice(1)||'home'));", "addEventListener('popstate',()=>render(ROUTE()));");
js = rep(js, " ringify(vp);bindForms(vp);", " vp.querySelectorAll('a[href^=\"#\"]').forEach(a=>{const t=a.getAttribute('href').slice(1);if(t&&!t.startsWith('s-')&&t!=='get'){a.dataset.r=t;a.href=URLOF(t)}});\n ringify(vp);bindForms(vp);");
js = rep(js, 'view();render(location.hash.slice(1)||\'home\');', "addEventListener('resize',()=>{const rg=vp.querySelector('#rg');if(rg)ringHero(rg)});\nrender(ROUTE());");
js = rep(js, "const page=ITEMS[h]?", "if(h==='index.html')h='home';\n const page=ITEMS[h]?");
// forms: Kit's plain form endpoint, no Kit script. Kit sends the confirmation email (double opt-in).
js = rep(js, "function bindForms(root){root.querySelectorAll('form[data-mock]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('.ok').hidden=false}))}",
`function bindForms(root){root.querySelectorAll('form[data-mock]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
 const b=f.querySelector('button[type=submit]'),ok=f.querySelector('.ok'),sz=f.querySelector('input[name=sz]:checked'),fd=new URLSearchParams();
 fd.set('email_address',f.querySelector('input[type=email]').value.trim());fd.set('fields[source]',f.dataset.source+(sz?' '+sz.value:''));
 b.disabled=true;fetch('${KIT}',{method:'POST',mode:'no-cors',body:fd}).then(()=>{ok.textContent='Check your inbox to confirm.';ok.hidden=false;f.reset()})
  .catch(()=>{ok.textContent='That did not send. Email contact@plcbo.co instead.';ok.hidden=false}).finally(()=>b.disabled=false)}))}`);
js = rep(js, '<span class="ok" role="status" hidden>Mock, not sent.</span>', '<span class="ok" role="status" hidden></span>');
js = rep(js, '<span class="ok" hidden>Mock, not sent.</span>', '<span class="ok" role="status" hidden></span>');
js = js.split('data-mock').join('data-list').split("form[data-list]").join('form[data-list]');
if (/Mock|mock|#pgSel|#noteBtn|localStorage|claude\.use/.test(js)) throw new Error('mock chrome left in js');

// every asset from the site root, so plcbo.co/ and /issue-001/ load the same files
const rooted = s => s.replace(/(["'(`])(m|t)\//g, '$1/$2/');
fs.writeFileSync(path.join(HERE, 'plcbo.css'), rooted(css));
fs.writeFileSync(path.join(HERE, 'plcbo.js'), '{\n' + rooted(js) + '\n}\n');
execFileSync(process.execPath, ['--check', path.join(HERE, 'plcbo.js')]); // fail the build on a syntax error

// copy what the pages use: every m/ id in IM, and all rendered type
const IM = Function('return ' + cut(src, 'const IM=', ';\n'))();
let n = 0;
for (const d of ['m', 't', 'og']) fs.mkdirSync(path.join(HERE, d), { recursive: true });
for (const id of Object.keys(IM)) { fs.copyFileSync(path.join(SRC, 'm', id + '.webp'), path.join(HERE, 'm', id + '.webp')); n++; }
for (const f of fs.readdirSync(path.join(SRC, 't'))) if (/\.(webp|svg)$/.test(f)) { fs.copyFileSync(path.join(SRC, 't', f), path.join(HERE, 't', f)); n++; }
const out = fs.readFileSync(path.join(HERE, 'plcbo.js'), 'utf8');
for (const [, id] of out.matchAll(/src="\/t\/([\w-]+)\.webp"/g)) if (!fs.existsSync(path.join(HERE, 't', id + '.webp'))) throw new Error('missing t/' + id);
if (/ai\/flyer|banner-3/.test(out)) throw new Error('a rejected generated image is referenced');

// icons: the P on black
const mk = (...a) => execFileSync('magick', a);
const P = path.join(HERE, 't', 'mark.svg');
mk('-size', '180x180', 'xc:#000', '(', '-background', 'none', '-density', '600', P, '-resize', '112x112', ')', '-gravity', 'center', '-composite', path.join(HERE, 'apple-touch-icon.png'));
mk('-size', '64x64', 'xc:#000', '(', '-background', 'none', '-density', '300', P, '-resize', '44x44', ')', '-gravity', 'center', '-composite', path.join(HERE, 'favicon.png'));

// one page per route: same app, its own title, description and share card (1200x630, the cover whole on black)
const PAGES = {
  home: ['plcbo', 'A magazine and a collective from the Bay Area. Issue 001 is in print: four stories and two covers.', 'totem-final'],
  'issue-001': ['plcbo: Issue 001', 'Issue 001, in print. Totem and Diesel covers, four stories: Novocaine, Nyx, Light Play, Unknown.', 'totem-final'],
  issues: ['plcbo: Issues', 'One issue at a time. Issue 001 is in print, Issue 002 is in production.', 'diesel-final'],
  artists: ['plcbo: Artists', 'The artists who make plcbo: Julian Gigola and NIKX Designs.', 'vigil-05'],
  'julian-gigola': ['plcbo: Julian Gigola', 'Julian Gigola, photographer and creative director. Photo, AD, direction.', 'vigil-05'],
  nikx: ['plcbo: NIKX Designs', 'NIKX Designs, Nikoo Sheybani. 3D, CG and creative direction.', 'aera-wraith-01'],
  film: ['plcbo: Film', "The director's reel and eight films: music videos and commercials.", 'vimeo-895502238'],
  shop: ['plcbo: Shop', 'Objects 001, made in small runs. The drop list hears first.', 'hoodie-flat'],
  hoodie: ['plcbo: Hoodie', 'Black hoodie. The wordmark on the chest, the P across the back.', 'hoodie-flat'],
  tee: ['plcbo: Tee', 'Black tee, folded into a printed box.', 'clothing-pack'],
  box: ['plcbo: Chrome box', 'Chrome box with the P pressed into the lid. It holds the issue.', 'box'],
  'issue-print': ['plcbo: Issue 001 in print', 'Four stories and two covers, printed once and sealed in a chrome case.', 'mag-pack'],
  masthead: ['plcbo: Masthead', 'What plcbo is, who makes it, and how to commission us. contact@plcbo.co', 'totem-final'],
};
const OPEN = ['home', 'issue-001'];
// the first photo each page shows (home picks its cover in the head); none where the first screen is type
const LEAD = { 'issue-001': 'totem-final', issues: 'totem-final', artists: 'vigil-05', 'julian-gigola': 'vigil-05', nikx: 'aera-wraith-01', shop: 'mag-pack', hoodie: 'hoodie-flat', tee: 'clothing-pack', box: 'box', 'issue-print': 'mag-pack' };
const head = (k, [t, d, img]) => `<title>${t}</title>
<meta name="description" content="${d}">
<link rel="canonical" href="${SITE}${k === 'home' ? '/' : '/' + k + '/'}">
<meta property="og:type" content="website"><meta property="og:site_name" content="plcbo">
<meta property="og:title" content="${t}"><meta property="og:description" content="${d}">
<meta property="og:url" content="${SITE}${k === 'home' ? '/' : '/' + k + '/'}">
<meta property="og:image" content="${SITE}/og/${img}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${SITE}/og/${img}.jpg">`;
const body = cut(src, '<div id="frame">', '<div class="toast"');
const page = (k, meta) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#000000">
${head(k, meta)}
<link rel="icon" type="image/png" href="/favicon.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="https://use.typekit.net/ikr5goc.css" media="print" onload="this.media='all'">
<link rel="stylesheet" href="/plcbo.css">
${k === 'home' ? `<script>window.PCOV=Math.random()<.5?0:1;document.write('<link rel="preload" as="image" fetchpriority="high" href="/m/'+(PCOV?'diesel':'totem')+'-final.webp">')</script>` : (LEAD[k] ? `<link rel="preload" as="image" href="/m/${LEAD[k]}.webp" fetchpriority="high">` : '')}
</head>
<body>
<div id="frame">${body}<noscript><p style="padding:24px;color:#f4f4f3">plcbo is a magazine and a collective. Issue 001 is in print. Write to contact@plcbo.co.</p></noscript>
<script src="/plcbo.js"></script>${CF ? `\n<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${CF}"}'></script>` : ''}
</body>
</html>
`;
for (const [k, meta] of Object.entries(PAGES)) {
  if (MODE === 'tease' && !OPEN.includes(k)) { fs.rmSync(path.join(HERE, k), { recursive: true, force: true }); continue; }
  const file = k === 'home' ? path.join(HERE, 'index.html') : path.join(HERE, k, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, page(k, meta));
  const og = path.join(HERE, 'og', meta[2] + '.jpg');
  mk('-size', '1200x630', 'xc:#000', '(', path.join(HERE, 'm', meta[2] + '.webp'), '-resize', '1120x570', ')', '-gravity', 'center', '-composite', '-quality', '85', og);
}
fs.writeFileSync(path.join(HERE, '404.html'), page('home', ['plcbo: Not found', 'This page is not in the issue.', 'totem-final']).replace(/<link rel="canonical"[^>]*>\n/, ''));
console.log(`${MODE}: pages written; ${n} assets copied${CF ? '; analytics on' : '; analytics off (no CF_BEACON)'}`);
