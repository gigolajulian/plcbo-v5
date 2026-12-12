{

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D='⟡';
// Eurostile strings rendered to t/*.webp (tools/type.mjs); ratio = width/height
const SZ={"issue001":5.754,"issues":4.1714,"artists":4.9758,"film":2.5806,"shop":3.1895,"masthead":6.6452,"julian":8.7722,"nikx":8.2762,"totem":4.0121,"diesel":4.004,"novocaine":6.9254,"nyx":2.5161,"lightplay":6.5081,"unknown":6.2581,"hoodie":4.3831,"tee":2.1048,"box":7.8367,"inprint":11.1512,"after":11.0706,"contents":6.3427,"issue002":5.9214,"aera":8.2621,"valgur":4.6512,"meta":10.3508,"reel":10.0806,"crave":3.8911,"wrapped":7.8105,"credits":4.9738,"order":7.6613,"inprintT":4.8609,"nIssues":4.31,"nArtists":5.0392,"nFilm":2.67,"nShop":3.2353,"nMast":6.82,"lIssue":12.4706,"cover1":8.0294,"cover2":8.19,"read":9.549,"scroll":10.28,"jDisc":14.598,"nDisc":18.2745,"next":7.88,"jSite":11.8431,"nSite":12.96,"drop":11.8922,"soon":8.5196,"prod":9.53,"back":7.8529,"withp":7.52,"contrib":9.4118,"story":3.9804,"credit":14.1,"i1":10.5,"artist":4.33,"onscreen":6.8137,"commissions":8.6569,"cities":7.16,"frames":4.8922,"get":8.74,"clients":11.451,"open":3.24,"switch":3.24,"watch":4.1863,"ordform":8,"quote":8.7157,"colophon":6.73,"about":4.1176,"aYear":8.5882,"nCred":20.64,"nikoo":10.1275,"films":3.52,"size":2.5294,"p2":9.549,"reelL":10.59,"allFilms":5.9706,"print":8.96};
const TX={issue001:'Issue 001',issues:'Issues',artists:'Artists',film:'Film',shop:'Shop',masthead:'Masthead',julian:'Julian Gigola',nikx:'NIKX Designs',totem:'Totem',diesel:'Diesel',novocaine:'Novocaine',nyx:'Nyx',lightplay:'Light Play',unknown:'Unknown',hoodie:'Hoodie',tee:'Tee',box:'Chrome box',inprint:'Issue 001 in print',contents:'Contents',issue002:'Issue 002',aera:'Aera:Wraith',valgur:'Valgur',meta:'Metamorphosis',reel:"Director's Reel",crave:'Crave',wrapped:'Wrapped Up',credits:'Credits',order:'Order form',inprintT:'In print',nIssues:'Issues',nArtists:'Artists',nFilm:'Film',nShop:'Shop',nMast:'Masthead',lIssue:`Issue 001 ${D} in print`,cover1:'Cover 1 of 2',cover2:'Cover 2 of 2',read:'Read issue 001',scroll:'Scroll to open',jDisc:`Photo ${D} AD ${D} direction`,nDisc:`3D ${D} CG ${D} creative direction`,next:'Next artist',jSite:'juliangigola.com',nSite:'nikoosheybani.xyz',drop:'Join the drop list',soon:'Coming soon',prod:'In production',back:'Back issues',withp:'With plcbo',contrib:'Contributors',story:'Story',credit:'Photo: Julian Gigola',i1:`Issue 001 ${D} 2026`,artist:'Artist',onscreen:'On screen',commissions:'Commissions',cities:`SF ${D} NY ${D} LA`,frames:'Frames',get:'Get issue 001',clients:'Commissioned by',open:'Open',watch:'Watch',ordform:'Order form',quote:'In her words',colophon:'Colophon',about:'About',aYear:`Artist ${D} 2026`,nCred:`Photo: Julian Gigola ${D} 3D: NIKX`,nikoo:'Nikoo Sheybani',films:'Films',size:'Size',reelL:"Director's reel",allFilms:'All films',print:'Printed once'};
// photos: native size, so every box takes the frame's own ratio
const IM={totem:[1200,1560],diesel:[1600,1540],'spread-1':[1600,1074],'spread-2':[1600,1074],'spread-3':[1600,1074],'spread-4':[1600,1074],hoodie:[1600,2142],box:[1600,2142],'clothing-pack':[1600,2142],'mag-pack':[1600,2142],'hoodie-flat':[2000,1000],'totem-final':[1080,1440],'cov-rouge':[1080,1440],'cov-info':[1080,1440],'cov-aera':[1080,1440],'cov-valgur':[1080,1440],'cov-astral':[1080,1440],'cov-meta':[1080,1440],'diesel-final':[1080,1440],'vigil-01':[1600,2136],'vigil-05':[1602,2136],'hua-06':[1602,2136],'hua-16':[1200,1600],'entangled-03':[1709,2136],'cyber1a-cover':[600,750],'dark-matter-12':[1709,2136],'frostbite-06':[1709,2136],'aera-wraith-01':[1602,2136],'aera-wraith-04':[1600,2000],'valgur-02':[1602,2136],'valgur-04':[1600,2134],'metamorphosis-02':[1280,1600],'metamorphosis-12':[1709,2136],'vimeo-895502238':[1000,563],'vimeo-895734192':[1000,563],'youtube-lmR6-qjutn0':[1000,563],'youtube-E7N7HDnQjfI':[1000,563],'youtube-9QGO20Jgz7s':[1000,563],'youtube-pwzi7LKu-_I':[1000,563],'youtube-ym7xEK50OT0':[1000,563],'youtube-bqw03DYQavM':[1000,563],'youtube-1e1fYalqTJs':[1000,563]};
const ARW='<svg viewBox="0 0 20 13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M1 6.5h17M13 1.5l5 5-5 5"/></svg>';
const RING='<svg class="ring" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M52 4C82 3 98 14 97 30C96 49 74 57 47 56C21 55 3 46 4 29C5 13 26 4 58 7"/></svg>';

const L=(id,h=11,cls='lb')=>`<img class="${cls}" src="/t/${id}.webp" alt="${esc(TX[id])}" style="--h:${h}px;--a:${SZ[id]}" width="${Math.round(h*SZ[id])}" height="${h}">`;
const T=(id,cls='ti')=>`<img class="${cls}" src="/t/${id}.webp" alt="${esc(TX[id])}" style="--a:${SZ[id]}">`;
const F=(id,num,alt,extra='')=>{const [w,h]=IM[id];const c=(extra.match(/class="([^"]*)"/)||[0,'fr'])[1];return `<figure class="${c}" style="--r:${(w/h).toFixed(4)}"><img src="/m/${id}.webp" width="${w}" height="${h}" alt="${esc(alt)}" ${/\blead\b/.test(c)?`fetchpriority="high"`:`loading="lazy"`} data-n="${id}">${num?`<b>${esc(num)}</b>`:''}</figure>`};
const GO=(href,id,h=12,ext)=>`<a class="go ri" href="${href}"${ext?' target="_blank" rel="noopener"':''} data-ring>${L(id,h)}${ARW}</a>`;
const crops='<i class="crop a"></i><i class="crop b"></i><i class="crop c"></i><i class="crop d"></i>';
const ACOV=(img,title,cred,alt)=>`<div class="acov"><img class="ph" src="/m/${img}.webp" alt="${esc(alt)}" loading="lazy" data-n="${img}"><img class="pk" src="/t/mark.svg" alt=""><div class="lk"><img class="nm" src="/t/name.svg" alt="plcbo"><img class="tt" src="/t/${title}.webp" alt="${esc(TX[title])}"><div class="lr"><img src="/t/aYear.webp" alt="${esc(TX.aYear)}"><img src="/t/${cred}.webp" alt="${esc(TX[cred])}"></div></div></div>`;

// routes: hash, nav label, page number. One table drives nav, folio and foot
const R=[['home',null,'01','Cover'],['issues','nIssues','02','Issues'],['issue-001',null,'03','Issue 001'],['artists','nArtists','16','Artists'],['julian-gigola',null,'18','Julian Gigola'],['nikx',null,'20','NIKX Designs'],['film','nFilm','22','Film'],['shop','nShop','24','Shop'],['masthead','nMast','26','Masthead'],['notfound',null,'00','Not found']];
const NAVOF={'issue-001':'issues','julian-gigola':'artists',nikx:'artists'};
const ITEMS={'issue-print':{t:'inprint',img:'mag-pack',line:'Four stories and two covers, printed once and sealed in a chrome case.',alt:'Issue 001 half out of a chrome slipcase with the P pressed into it',sz:0},hoodie:{t:'hoodie',img:'hoodie-flat',ls:1,line:'Black hoodie. The wordmark on the chest, the P across the back. Made in a small run.',alt:'Black hoodie, front and back: the wordmark on the chest, a large P across the back',sz:1},tee:{t:'tee',img:'clothing-pack',line:'Black tee, folded into a printed box. Made in a small run.',alt:'A black tee folded in an open box beside its lid',sz:1},box:{t:'box',img:'box',line:'Chrome box with the P pressed into the lid. It holds the issue.',alt:'A chrome box on concrete, the P pressed into the lid',sz:0}};

const S={v:'fit',hero:'cover',launch:'full',fx:{},cov:window.PCOV||0,note:''};
const q=new URLSearchParams(location.search);
if(q.get('fx'))q.get('fx').split(',').forEach(f=>S.fx[f]=true);
if(q.get('hero'))S.hero=q.get('hero');
S.launch='full';
const OPEN=['home','issue-001','notfound'];
const HELD=h=>S.launch==='tease'&&!OPEN.includes(h);

function header(cur){
 const on=NAVOF[cur]||cur;
 const a=(h,id)=>`<a href="#${h}" class="ri">${L(id,11)}${on===h?RING:''}</a>`;
 const nav=R.filter(r=>r[1]&&!HELD(r[0])).map(r=>a(r[0],r[1])).join('');
 const nav4=R.filter(r=>r[1]&&r[0]!=='masthead'&&!HELD(r[0])).map(r=>a(r[0],r[1])).join('');
 return `<header class="fol">${L('lIssue',11,'lb is')}<nav aria-label="Main">${nav}</nav><a href="#home" aria-label="plcbo, home"><img class="pm" src="/t/mark.svg" alt=""></a></header><nav class="nr" aria-label="Main">${nav4}</nav>`;
}
function footer(cur){
 const r=R.find(x=>x[0]===cur);
 return `<footer class="colo"><div><p class="cap"><b>plcbo</b>A magazine and a collective. We print one issue at a time and publish the artists who make it. Bay Area.</p></div>
 <div><p class="cap"><b>Current issue</b>Issue 001, in print. Two covers, four stories.</p></div>
 <div><p class="cap"><b>Contributors</b><a href="#julian-gigola">Julian Gigola</a><br><a href="#nikx">NIKX Designs</a></p><p class="cap"><b>Follow</b><a href="https://www.instagram.com/plcbo/" target="_blank" rel="noopener">Instagram @plcbo</a></p></div>
 <div><p class="cap"><b>Set in</b>Eurostile Extended and Neue Haas Grotesk.<br><a href="mailto:contact@plcbo.co">contact@plcbo.co</a><br>&copy; 2026 PLCBO</p><p class="cap mm"><a href="#masthead">Masthead</a></p></div>
 ${SIGN('footer')}<div class="foot">${L('colophon',10)}<span class="pg-n">${r[2]}</span></div></footer>`;
}

const SIGN=(src,cls='')=>`<form class="sign ${cls}" data-list data-source="${src}"><label class="f">Email<input type="email" name="email_address" required autocomplete="email" placeholder="you@example.com"></label><button class="go ri" type="submit" data-ring>${L('drop',12)}${ARW}</button><p class="cap">New issues, drops and films, first. One email when there is news. Your address stays with us; unsubscribe any time.</p><span class="ok" role="status" hidden></span></form>`;
const P={};
const RINGHERO=(wm=1)=>`<section class="rg-wrap${wm?'':' mh'}">${wm?'<img class="wmk" src="/t/name.svg" alt="plcbo">':''}<div class="rg-st" id="rgst"><div class="rg" id="rg">${[
   ['a','#issue-001',F('totem-final','','Issue 001, Totem cover')],['a','#issue-001',F('spread-1','','Novocaine spread')],['a','#julian-gigola',ACOV('vigil-05','julian','credit','Hair across the face, a spiked steel gauntlet raised in front')],['a','#issue-001',F('spread-2','','Nyx spread')],['a','#issue-001',F('cov-rouge','','Rouge cover')],['a','#julian-gigola',F('cov-info','','Info Overload cover')],['a','#nikx',F('cov-aera','','Aera:Wraith cover')],
   ['a','#issue-001',F('diesel-final','','Issue 001, Diesel cover')],['a','#issue-001',F('spread-3','','Light Play spread')],['a','#nikx',ACOV('aera-wraith-01','nikx','nCred','Hooded figure in chainmail in blue light')],['a','#issue-001',F('spread-4','','Unknown spread')],['a','#nikx',F('cov-valgur','','Valgur cover')],['a','#julian-gigola',F('cov-astral','','Astral Allure cover')],['a','#nikx',F('cov-meta','','Metamorphosis cover')]
  ].map(([,h,x])=>`<a href="${h}">${x}</a>`).join('')}</div></div><div class="cv bar" style="min-height:0;padding:0">${L('lIssue',11)}<span class="cap">Drag to turn. Eight covers, four spreads, two artists.</span></div></section>`;
P.home=()=>{
 const cv=S.cov?'diesel-final':'totem-final';
 const cvAlt=S.cov?'Issue 001, Diesel cover: denim, a chain and a belt buckle in front, the crew on a sofa behind':'Issue 001, Totem cover: white face paint, a black disc over one eye';
 const flip=`<button class="go ri" type="button" id="flip" data-ring>${L(S.cov?'cover2':'cover1',11)}<svg viewBox="0 0 20 13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 4h14l-3-3M17 9H3l3 3"/></svg></button>`;
 const hero=S.hero==='ring'?RINGHERO()
 :`<section class="cv"><div>${F(cv,S.cov?'B':'A',cvAlt,'class="fr lead"')}</div><div class="bar">${flip}${L('scroll',11)}</div></section>
 <section class="stg"><div class="in"><div class="under">${F('spread-1','06','Novocaine set huge in black beside a bob caught mid swing')}</div><div class="lid" id="lid">${F(cv,S.cov?'B':'A',cvAlt)}</div><div class="hint">${flip.replace('id="flip"','id="flip2"')}${L('scroll',11)}</div></div></section>`;
 return `<div class="${S.fx.turn&&S.hero!=='ring'?'turn':''}">${hero}
 <section class="sp ls nov"><div class="ph">${F('spread-1','06','Novocaine set huge in black beside a bob caught mid swing')}</div><div class="tx">${crops}<span class="num">01 ${D} Inside</span>${T('novocaine')}<p class="body">The first story in Issue 001.</p>${L('credit',11)}<span class="pn l">06</span><span class="pn r">07</span></div></section>
 <section class="pg join" aria-label="The list">${q.get('subscribed')?'<p class="ok">You’re on the list.</p>':''}<p class="pull">The list hears first.</p>${SIGN('home')}</section>
 <section class="doors" aria-label="Where to go">
  <a href="#issue-001" class="ri" data-ring><span class="num">03</span>${F('totem-final','01','')}${T('issue001')}<span class="go">${L('read',12)}${ARW}</span></a>
  <a href="#artists" class="ri" data-ring><span class="num">16</span>${F('vigil-05','02','')}${T('artists')}<span class="go">${L('open',12)}${ARW}</span></a>
  <a href="#film" class="ri" data-ring><span class="num">22</span>${F('vimeo-895502238','03','')}${T('film')}<span class="go">${L('open',12)}${ARW}</span></a>
 </section></div>`;
};
P.issues=()=>`<section class="pg h">${crops}<span class="num">02</span>${T('issues')}<p class="body">We print one issue at a time. Issue 002 is in production.</p></section>
 <section class="stand" aria-label="The stand">
  <div class="sti"><a href="#issue-001" class="one ri" data-ring>${F('totem-final','001','Issue 001, Totem cover','class="fr front"')}${F('diesel-final','002','Issue 001, Diesel cover','class="fr back"')}</a><figcaption>${L('issue001',13)}<span class="cap">Totem and Diesel covers ${D} printed once</span>${GO('#issue-001','open',11)}</figcaption></div>
  <div class="sti"><div class="slot">${L('issue002',13)}${L('prod',10)}</div><figcaption><span class="cap">Next in the run.</span></figcaption></div>
 </section>
 <section class="covs" aria-label="Covers">${COVS.map(([id,t,n,h],i)=>`<a href="${h}">${F('cov-'+id,String(i+1).padStart(2,'0'),t+' cover, issue '+n)}<span class="cap">${t} ${D} Issue ${n}</span></a>`).join('')}</section>`;
const COVS=[['rouge','Rouge','001','#issue-001'],['aera','Aera:Wraith','003','#nikx'],['info','Info Overload','004','#julian-gigola'],['valgur','Valgur','005','#nikx'],['astral','Astral Allure','006','#julian-gigola'],['meta','Metamorphosis','020','#nikx']];
const SCRED={novocaine:'Model: Phoebe',nyx:'Anisa and Julian Gigola',lightplay:'Model: Giselle',unknown:'Brand work for <a href="https://www.instagram.com/ukiyosunknown/" target="_blank" rel="noopener">@ukiyosunknown</a>. Photo: Julian Gigola'};
const STORIES=[['novocaine','spread-1','Novocaine set huge in black beside a bob caught mid swing','06'],['nyx','spread-2','Nyx running the full page height beside a redhead on the studio floor','08'],['lightplay','spread-3','Light Play broken across the page beside a figure doubled by her own shadow','10'],['unknown','spread-4','Unknown set vertical beside a crouched figure and a CRT','12']];
P['issue-001']=()=>`<section class="sp"><div class="ph"><div class="pair">${F('totem-final','A','Issue 001, Totem cover','class="fr lead"')}${F('diesel-final','B','Issue 001, Diesel cover')}</div></div>
  <div class="tx top">${crops}<span class="num">03 ${D} ${TX.lIssue}</span>${T('issue001')}<p class="body">Four stories and two covers, printed once.</p>${L('contents',11)}
  <div class="rows">${STORIES.map(([t,,,p],i)=>`<a class="row" href="#s-${t}" data-jump="s-${t}"><span class="n">0${i+1}</span><span class="t">${TX[t]}</span><span class="d">p. ${p}</span></a>`).join('')}</div>${GO('#get','get',12)}<span class="pn l">02</span><span class="pn r">03</span></div></section>
 ${STORIES.map(([t,img,alt,p],i)=>`<section class="sp ls${i%2?' rev':''}" id="s-${t}"><div class="ph">${F(img,p,alt)}</div><div class="tx">${crops}<span class="num">0${i+1} ${D} Story</span>${T(t)}${L('credit',11)}<p class="cap">${SCRED[t]}</p><span class="pn l">${p}</span><span class="pn r">${String(+p+1).padStart(2,'0')}</span></div></section>`).join('')}
 <section class="pg">${L('credits',13)}<div class="rows">
  <div class="row"><span class="n">01</span><span class="t">Photo, AD, direction</span><a class="d" href="#julian-gigola">Julian Gigola</a></div>
  <div class="row"><span class="n">02</span><span class="t">Covers</span><span class="d">Totem, Diesel</span></div>
  <div class="row"><span class="n">03</span><span class="t">Run</span><span class="d">Printed once</span></div>
  <div class="row"><span class="n">04</span><span class="t">Totem cover</span><span class="d">Model: Anya Fam</span></div>
  <div class="row"><span class="n">05</span><span class="t">Diesel cover</span><span class="d">Creative direction @lyn3ett3. Styling @dumb_texan, @faridaxatta. Models @mattiasblanco, @to.shma, @reshusaur, @halenalotus, @comradepiss. HMUA @laeliella. Art direction @kianiixchel</span></div>
  <div class="row"><span class="n">06</span><span class="t">Novocaine, Light Play</span><span class="d">Models: Phoebe, Giselle</span></div>
  <div class="row"><span class="n">07</span><span class="t">Nyx</span><span class="d">Anisa and Julian Gigola</span></div>
  <div class="row"><span class="n">08</span><span class="t">Unknown</span><span class="d">Brand work for @ukiyosunknown</span></div></div></section>
 <section class="pg" id="get" style="display:grid;gap:18px;--th:6cqh">${T('get')}<p class="body">Printed once. The list hears first when copies are ready.</p>
  ${SIGN('issue')}</section>
 <section class="pg">${L('contrib',11)}<div class="rows"><a class="row" href="#julian-gigola"><span class="n">18</span><span class="t">Julian Gigola</span><span class="d">Photo, AD, direction</span></a></div></section>`;
const ROW=(h,img,cov,name,line,disc,pg,alt,cred)=>`<section class="sp rev"><div class="ph"><a href="#${h}">${ACOV(img,name,cred,alt)}</a></div><div class="tx">${crops}<span class="num">${pg} ${D} Artist</span>${T(name)}<p class="body">${line}</p>${L(disc,11)}${GO('#'+h,'open',12)}</div></section>`;
P.artists=()=>`<section class="pg h">${crops}<span class="num">16</span>${T('artists')}<p class="body">The people who make the issue. Each runs their own practice. We print what they make together.</p></section>
 ${ROW('julian-gigola','vigil-05',1,'julian','Photographs and directs.','jDisc','18','Hair across the face, a spiked steel gauntlet raised in front','credit')}
 ${ROW('nikx','aera-wraith-01',1,'nikx','Nikoo Sheybani, designer and creative director. 3D characters, visuals and direction.','nDisc','20','Hooded figure in chainmail in blue light','nCred')}`;
const STRIP=(fr)=>`<div class="sh">${L('frames',11)}<span class="ctl"><button type="button" data-st="-1" aria-label="Previous frame"><svg viewBox="0 0 20 13" width="20" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path transform="rotate(180 10 6.5)" d="M1 6.5h17M13 1.5l5 5-5 5"/></svg></button><button type="button" data-st="1" aria-label="Next frame">${ARW}</button></span></div>
 <div class="strip" tabindex="0" aria-label="Frames">${fr.map(([id,n,alt,c])=>`<div>${F(id,n,alt)}<figcaption class="cap">${esc(c)}</figcaption></div>`).join('')}</div>`;
P['julian-gigola']=()=>`<section class="sp"><div class="ph">${ACOV('vigil-05','julian','credit','Hair across the face, a spiked steel gauntlet raised in front')}</div>
  <div class="tx">${crops}<span class="num">18 ${D} Artist</span>${T('julian')}<p class="body">Photographs and directs. One hard light, a cold grade, one subject. Shot Totem and Novocaine for Issue 001.</p>${L('jDisc',11)}<span class="pn l">18</span><span class="pn r">19</span></div></section>
 <section class="pg">${L('withp',11)}<div class="rows">
  ${[['03','Issue 001, Totem and Diesel covers','Covers','#issue-001'],['06','Novocaine','Story','#issue-001'],['08','Nyx','Story','#issue-001'],['10','Light Play','Story','#issue-001'],['12','Unknown','Story','#issue-001'],['22',"Director's reel and 8 films",'Film','#film']].map(([n,t,d,h])=>`<a class="row" href="${h}"><span class="n">${n}</span><span class="t">${t}</span><span class="d">${d}</span></a>`).join('')}</div></section>
 ${STRIP([['vigil-01','01','Kneeling in black armour in the dark','Vigil ⟡ Photo: Julian Gigola'],['hua-16','02','Gas mask and bunny ears under a ringed vent','Hua ⟡ Photo: Julian Gigola'],['entangled-03','03','Kneeling with one hand raised through red cords','Entangled ⟡ Photo: Julian Gigola'],['cyber1a-cover','04','Chin on a hand, leaning on a CRT in a cyan beam','Cyber1a ⟡ Photo: Julian Gigola'],['dark-matter-12','05','On hands and knees in a spill of black liquid','Dark Matter ⟡ Photo: Julian Gigola'],['frostbite-06','06','Head tilted, eyes closed, draped rhinestone chains','Frostbite ⟡ Photo: Julian Gigola']])}
 <section class="pg">${L('clients',11)}<p class="body" style="max-width:60ch;margin-top:14px;font-size:20px;line-height:1.45;color:#f4f4f3">Google, WIRED, Aurora Solar, JUBO, Ukiyo's Unknown, SAGO, Jojo's Hot Chicken</p></section>
 <a class="big ri" href="https://juliangigola.com" target="_blank" rel="noopener" data-ring><span class="num">Julian's own site</span><span style="display:flex;align-items:center;gap:18px">${L('jSite',40)}${ARW}</span></a>
 <section class="pg">${GO('#nikx','next',12)}<span class="cap">NIKX Designs, p. 20</span></section>`;
P.nikx=()=>`<section class="sp"><div class="ph">${ACOV('aera-wraith-01','nikx','nCred','Hooded figure in chainmail in blue light')}</div>
  <div class="tx">${crops}<span class="num">20 ${D} Artist</span>${T('nikx')}${L('nikoo',11)}<p class="pull">Industrial design training, carried from the first idea to the final direction.</p><p class="body">Nikoo Sheybani is a multidisciplinary designer and creative director working as NIKX. She trained in industrial design and builds worlds, characters and objects the way a product is built, from the structure up.</p><p class="body">She spent three years as graphic designer at IDI Center, an interior design studio, then worked as content creator and creative director at Bar Bar Costume and as a graphic designer at 01 Creative House. Today she makes 3D characters and visuals, graphic design and creative direction for brands, musicians and studios. For PLCBO she built the 3D and CG worlds in Aera:Wraith and Valgur.</p>${L('nDisc',11)}<span class="pn l">20</span><span class="pn r">21</span></div></section>
 <section class="pg">${L('withp',11)}<div class="rows">${[['Aera:Wraith','3D'],['Valgur','CG'],['Metamorphosis','GFX'],['Crave','3D'],['Wrapped Up','3D']].map(([t,d],i)=>`<div class="row"><span class="n">0${i+1}</span><span class="t">${t}</span><span class="d">${d}</span></div>`).join('')}</div></section>
 ${STRIP([['aera-wraith-04','01','Chainmail hood, sword planted, blue light','Aera:Wraith ⟡ Photo: Julian Gigola ⟡ 3D: NIKX'],['valgur-02','02','Two musicians in armour in fog under one shaft of light','Valgur ⟡ Photo: Julian Gigola ⟡ CG: NIKX'],['valgur-04','03','A knight raising a glowing sword under a storm sky','Valgur ⟡ Photo: Julian Gigola ⟡ CG: NIKX'],['metamorphosis-02','04','Seated in a sculpted headpiece in teal light','Metamorphosis ⟡ Photo: Julian Gigola ⟡ GFX: NIKX'],['metamorphosis-12','05','Standing in front of a chrome 3D sculpture','Metamorphosis ⟡ Photo: Julian Gigola ⟡ GFX: NIKX']])}
 <p class="cap" style="padding:0 var(--m)">Instagram <a href="https://www.instagram.com/nikxdesigns/" target="_blank" rel="noopener">@nikxdesigns</a></p>
 <a class="big ri" href="https://nikoosheybani.xyz" target="_blank" rel="noopener" data-ring><span class="num">Her own site</span><span style="display:flex;align-items:center;gap:18px">${L('nSite',40)}${ARW}</span></a>
 <section class="pg">${GO('#julian-gigola','next',12)}<span class="cap">Julian Gigola, p. 18</span></section>`;
const FILMS=[['youtube-lmR6-qjutn0','Clean','CAMR, music video','https://www.youtube.com/watch?v=lmR6-qjutn0'],['youtube-E7N7HDnQjfI','The Description','Sammy Shiblaq, music video','https://www.youtube.com/watch?v=E7N7HDnQjfI'],['youtube-9QGO20Jgz7s','Wonderland','Nic at Night, music video','https://www.youtube.com/watch?v=9QGO20Jgz7s'],['youtube-pwzi7LKu-_I','Dide O Del','Imanemun, music video','https://www.youtube.com/watch?v=pwzi7LKu-_I'],['vimeo-895734192','Ladera Granola','Commercial','https://vimeo.com/895734192'],['youtube-ym7xEK50OT0','Pear VC Campaign','Commercial','https://www.youtube.com/watch?v=ym7xEK50OT0'],['youtube-bqw03DYQavM','Iranian Americans of Silicon Valley','Immigrant Stories, commercial','https://www.youtube.com/watch?v=bqw03DYQavM'],['youtube-1e1fYalqTJs','Purgation','After Dark Fashion, commercial','https://www.youtube.com/watch?v=1e1fYalqTJs']];
P.film=()=>`<section class="pg h">${crops}<span class="num">22</span>${T('film')}<p class="body">Music videos and commercials. Direction: Julian Gigola.</p></section>
 <section class="sp ls"><div class="ph">${F('vimeo-895502238','00','Aerial over a freeway interchange, from the reel','class="fr lead"')}</div><div class="tx">${crops}<span class="num">Reel</span>${T('reel')}<p class="cap">Direction: Julian Gigola</p>${GO('https://vimeo.com/895502238','watch',12,1)}<span class="pn l">22</span><span class="pn r">23</span></div></section>
 <div class="sh">${L('films',11)}<span class="cap">8 films</span></div>
 <section class="films">${FILMS.map(([id,t,c,u],i)=>`<a href="${u}" target="_blank" rel="noopener">${F(id,'0'+(i+1),t+' poster frame')}<span style="display:flex;justify-content:space-between;gap:12px"><span><span style="display:block;font-size:17px">${t}</span><span class="cap">${c} ${D} Direction: Julian Gigola</span></span>${L('watch',10)}</span></a>`).join('')}</section>`;
P.shop=()=>`<section class="pg h">${crops}<span class="num">24</span>${T('shop')}<p class="body">Each object is made in a small run, and the drop list hears first. Nothing is for sale yet.</p></section>
 ${Object.entries(ITEMS).map(([k,it],i)=>`<section class="sp${i%2?' rev':''}${it.ls?' ls':''}" id="i-${k}"><div class="ph"><a href="#${k}" aria-label="${esc(TX[it.t])}, order form">${F(it.img,'0'+(i+1),it.alt)}</a></div><div class="tx">${crops}<span class="num">0${i+1} ${D} ${k==='issue-print'?'Issue 001':'Objects 001'}</span>${T(it.t)}<p class="body">${it.line}</p>${L('soon',11)}${GO('#'+k,'ordform',12)}</div></section>`).join('')}`;
P.notfound=()=>`<section class="pg h">${crops}<span class="num">00</span><p class="pull">This page is not in the issue.</p>${GO('#issue-001','read',12)}${GO('#home','open',12)}</section>`;
P.masthead=()=>`<section class="pg h">${crops}<span class="num">26</span>${T('masthead')}<p class="body">plcbo is a magazine and a collective. We print one issue at a time and publish the artists who make it. Bay Area.</p></section>
 ${RINGHERO(0)}
 <section class="pg">${L('contrib',11)}<div class="rows"><a class="row" href="#julian-gigola"><span class="n">18</span><span class="t">Julian Gigola</span><span class="d">Photo, AD, direction</span></a><a class="row" href="#nikx"><span class="n">20</span><span class="t">NIKX Designs, Nikoo Sheybani</span><span class="d">3D, CG, creative direction</span></a></div></section>
 <section class="pg" style="display:grid;gap:16px">${L('commissions',11)}<p class="body" style="font-size:20px;color:#f4f4f3">Commissions go through us. Send the brief and the dates.</p><a class="go ri" href="mailto:contact@plcbo.co" data-ring><span style="font-size:clamp(22px,5cqw,48px);letter-spacing:-.01em">contact@plcbo.co</span>${ARW}</a><p class="cap">Press and collaborations: <a href="mailto:press@plcbo.co">press@plcbo.co</a></p></section>`;

function sheet(k){
 const it=ITEMS[k],sh=$('#sheet');
 if(!it){sh.classList.remove('on');sh.innerHTML='';return}
 sh.innerHTML=`<div class="cpn"><button class="x" type="button" aria-label="Close">&times;</button><span class="tear">CUT ALONG THE LINE ${D} PLCBO ${D} ${k==='issue-print'?'ISSUE 001':'OBJECTS 001'}</span>${L('ordform',12)}
 <div class="it">${F(it.img,'01',it.alt)}<div style="display:grid;gap:10px">${T(it.t)}<p class="cap">${it.line}</p></div></div>
 <form data-list data-source="shop-${k}">${it.sz?`<div class="f" style="display:grid;gap:8px"><span class="cap">Size</span><div class="sizes">${['S','M','L','XL'].map((s,i)=>`<label><input type="radio" name="sz" value="${s}"${i==1?' checked':''}><span>${s}</span></label>`).join('')}</div></div>`:''}
 <label class="f">Email<input type="email" name="email_address" required autocomplete="email" placeholder="you@example.com"></label>
 <p class="cap">No price until there is stock. Nothing is charged here. One email when it drops. Your address stays with us; unsubscribe any time.</p>
 <button class="go ri" type="submit" data-ring>${L('drop',12)}${ARW}</button><span class="ok" role="status" hidden></span></form></div>`;
 sh.classList.add('on');
 sh.querySelector('.x').onclick=()=>go('shop',{keep:1});
 sh.onclick=e=>{if(e.target===sh)go('shop',{keep:1})};
 bindForms(sh);ringify(sh);sh.querySelector('.x').focus();
}

const vp=$('#vp');
const ROUTE=()=>decodeURIComponent(location.pathname.split('/').filter(Boolean)[0]||'')||location.hash.slice(1)||'home';
const URLOF=h=>h==='home'?'/':'/'+h+'/';
let cur='';
function render(h,opt={}){
 if(h==='index.html')h='home';
 const page=ITEMS[h]?(HELD('shop')?'home':'shop'):(!h?'home':HELD(h)?'home':P[h]?h:'notfound');
 if(page!==cur||!opt.keep){vp.innerHTML=header(page)+`<main>${P[page]()}</main>`+footer(page);if(!opt.keep)vp.scrollTop=0;
  wire();}
 cur=page;
 sheet(ITEMS[h]&&page==='shop'?h:null);
 if(ITEMS[h]&&!opt.keep){const el=vp.querySelector('#i-'+h);if(el)vp.scrollTop=el.offsetTop}
 document.title=page==='home'?'plcbo':'plcbo: '+(R.find(r=>r[0]===page)[3]);
}
function go(h,opt={}){
 if(location.pathname!==URLOF(h))history.pushState(null,'',URLOF(h));
 const run=()=>render(h,opt);
 if(S.fx.cut&&document.startViewTransition&&!opt.keep){
  const src=opt.from&&opt.from.querySelector('img[data-n]');
  if(src)src.style.viewTransitionName='lead';
  document.startViewTransition(()=>{run();const l=vp.querySelector('.lead img')||vp.querySelector('.ph img');if(l)l.style.viewTransitionName='lead'});
 }else run();
}
// links route by click, the hash only mirrors
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-r],a[href^="#"]');if(!a)return;
 const h=a.dataset.r||a.getAttribute('href').slice(1);
 if(a.dataset.jump||h.startsWith('s-')||h==='get'){e.preventDefault();const el=vp.querySelector('#'+h);if(el)vp.scrollTo({top:el.offsetTop,behavior:'smooth'});return}
 e.preventDefault();if(a.closest('.rg-st')&&dragMoved)return;go(h||'home',{from:a});
});
addEventListener('hashchange',()=>{const h=location.hash.slice(1)||'home';if(h!==cur&&!(ITEMS[h]&&cur==='shop'&&$('#sheet').classList.contains('on')))render(h)});
addEventListener('popstate',()=>render(ROUTE()));

function ringify(root){
 root.querySelectorAll('[data-ring]').forEach(el=>{
  const add=()=>{if(el.querySelector('.ring'))return;el.insertAdjacentHTML('beforeend',RING);if(S.fx.ringdraw)el.lastElementChild.classList.add('draw')};
  const rm=()=>{const r=el.querySelector(':scope>.ring');if(r)r.remove()};
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')add()});el.addEventListener('pointerleave',rm);
  el.addEventListener('focus',add);el.addEventListener('blur',rm);
 });
 if(S.fx.ringdraw)root.querySelectorAll('.fol .ring,.nr .ring').forEach(r=>r.classList.add('draw'));
}
function bindForms(root){root.querySelectorAll('form[data-list]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
 const b=f.querySelector('button[type=submit]'),ok=f.querySelector('.ok'),sz=f.querySelector('input[name=sz]:checked'),fd=new URLSearchParams();
 fd.set('email_address',f.querySelector('input[type=email]').value.trim());fd.set('fields[source]',f.dataset.source+(sz?' '+sz.value:''));
 b.disabled=true;fetch('https://app.kit.com/forms/10321171/subscriptions',{method:'POST',mode:'no-cors',body:fd}).then(()=>{ok.textContent='Check your inbox to confirm.';ok.hidden=false;f.reset()})
  .catch(()=>{ok.textContent='That did not send. Email contact@plcbo.co instead.';ok.hidden=false}).finally(()=>b.disabled=false)}))}
let dragMoved=false,turnTick=null;
function wire(){
 vp.querySelectorAll('a[href^="#"]').forEach(a=>{const t=a.getAttribute('href').slice(1);if(HELD(ITEMS[t]?'shop':t)&&!t.startsWith('s-')&&t!=='get'){const s=document.createElement('span');s.className=a.className.replace(/\bri\b/,'');s.innerHTML=a.innerHTML;a.replaceWith(s)}});
 vp.querySelectorAll('.doors>span').forEach(s=>s.remove());
 vp.querySelectorAll('a[href^="#"]').forEach(a=>{const t=a.getAttribute('href').slice(1);if(t&&!t.startsWith('s-')&&t!=='get'){a.dataset.r=t;a.href=URLOF(t)}});
 ringify(vp);bindForms(vp);vp.classList.toggle('xh',!!S.fx.crosshair);
 const fl=()=>{S.cov=S.cov?0:1;const y=vp.scrollTop;render(cur);vp.scrollTop=y};
 ['#flip','#flip2'].forEach(s=>{const b=vp.querySelector(s);if(b)b.onclick=fl});
 // turn: the cover hinges on its left edge as the page scrolls
 const lid=vp.querySelector('#lid'),stg=vp.querySelector('.turn .stg');
 vp.onscroll=null;
 if(lid&&stg){const under=vp.querySelector('.stg .under');
  const upd=()=>{const p=Math.min(1,Math.max(0,(vp.scrollTop-stg.offsetTop)/(stg.offsetHeight-vp.clientHeight)));
   lid.style.transform=`rotateY(${-178*Math.min(1,p*1.25)}deg)`;lid.style.opacity=p>.78?String(Math.max(0,1-(p-.78)*6)):'1';under.style.opacity=String(Math.min(1,.15+p*1.6))};
  vp.onscroll=upd;upd();}
 // ring hero
 const rg=vp.querySelector('#rg');if(rg)ringHero(rg);
 // strips
 vp.querySelectorAll('.strip').forEach(st=>{
  const sh=st.previousElementSibling;
  const step=d=>{const w=st.firstElementChild?st.firstElementChild.offsetWidth+12:300;st.scrollBy({left:d*w,behavior:'smooth'})};
  sh.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>step(+b.dataset.st));
  st.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}};
  let x0=0,s0=0,down=false;
  st.onpointerdown=e=>{if(e.pointerType!=='mouse')return;down=true;x0=e.clientX;s0=st.scrollLeft;st.classList.add('dragging');st.setPointerCapture(e.pointerId)};
  st.onpointermove=e=>{if(down)st.scrollLeft=s0-(e.clientX-x0)};
  st.onpointerup=st.onpointercancel=()=>{if(!down)return;down=false;st.classList.remove('dragging');step(0)};
 });
}
let rgRAF=0;
function ringHero(rg){
 cancelAnimationFrame(rgRAF);
 const kids=[...rg.children];const st=vp.querySelector('#rgst');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let ang=0,vel=reduce?0:-.06,R=0,ws=[];
 const lay=()=>{ws=kids.map(k=>k.firstElementChild.getBoundingClientRect().width/((st.closest('#frame').getBoundingClientRect().width/st.closest('#frame').offsetWidth)||1));
  const sum=ws.reduce((a,b)=>a+b,0);R=sum*1.08/(2*Math.PI);let a=0;
  kids.forEach((k,i)=>{const w=ws[i],th=w*1.08/R*180/Math.PI;a+=th/2;k.dataset.a=a;a+=th/2;k.style.transform=`translate(-50%,-50%) rotateY(${k.dataset.a}deg) translateZ(${R}px)`});
  rg.style.transform=`translateZ(${-R*.45}px) rotateY(${ang}deg)`};
 lay();
 let dn=false,x0=0,a0=0;
 st.onpointerdown=e=>{dn=true;dragMoved=false;x0=e.clientX;a0=ang;st.setPointerCapture(e.pointerId)};
 st.onpointermove=e=>{if(!dn)return;const dx=e.clientX-x0;if(Math.abs(dx)>4)dragMoved=true;ang=a0+dx*.25;vel=0};
 st.onpointerup=st.onpointercancel=()=>{dn=false;if(!reduce)vel=-.06;setTimeout(()=>dragMoved=false,0)};
 const tick=()=>{if(!vp.contains(rg))return;ang+=vel;rg.style.transform=`translateZ(${-R*.45}px) rotateY(${ang}deg)`;rgRAF=requestAnimationFrame(tick)};tick();
 rg.querySelectorAll('img').forEach(i=>{if(!i.complete)i.addEventListener('load',lay,{once:true})});
}

function press(){
 const el=document.getElementById('press');if(!S.fx.press||matchMedia('(prefers-reduced-motion: reduce)').matches){el.className='press';return}
 const cv=S.cov?'diesel-final':'totem-final',[w,hh]=IM[cv];
 el.innerHTML='<div class="pl" style="--r:'+(w/hh).toFixed(4)+'">'+[['pY',''],['pM',''],['pC',''],['','k']].map(([f,c])=>'<img class="'+c+'" src="/m/'+cv+'.webp" alt=""'+(f?' style="filter:url(#'+f+')"':'')+'>').join('')+'<span id="pass">Printing</span></div>';
 el.className='press on';const im=[...el.querySelectorAll('img')],lab=['Yellow','Magenta','Cyan','Black'];
 const go=()=>im.forEach((x,i)=>setTimeout(()=>{x.classList.add('in');el.querySelector('#pass').textContent='Pass '+(i+1)+' of 4 \u27E1 '+lab[i]},120+i*420));
 im[0].complete?go():im[0].addEventListener('load',go,{once:true});
 setTimeout(()=>el.classList.add('out'),120+4*420+500);setTimeout(()=>el.className='press',120+4*420+1000);
}
addEventListener('resize',()=>{const rg=vp.querySelector('#rg');if(rg)ringHero(rg)});
render(ROUTE());press();
}
