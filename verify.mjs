// Real Chromium at 390 and 1440 on every page: errors, failed requests, overflow, broken or cropped photos
// (each frame must keep its own ratio), soft rendered type. Start  node serve.mjs  first. BASE=https://plcbo.co/ for live.
// Shots stitched to D:/PLCBO-shots/v5.
import { pathToFileURL } from 'node:url'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(pathToFileURL('C:/Users/Julian/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright/index.mjs').href);
const OUT='D:/PLCBO-shots/v5'; (await import('node:fs')).mkdirSync(OUT,{recursive:true}); const b = await chromium.launch({args:['--enable-gpu','--use-angle=d3d11']});
const url = process.env.BASE || 'http://localhost:4176/';
const routes=process.env.ROUTES?process.env.ROUTES.split(','):['home','issues','issue-001','artists','julian-gigola','nikx','film','shop','hoodie','masthead','not-a-page'];
const extra=process.argv.slice(2);
let bad=0;
for (const [w,h] of [[390,844],[1440,900]]) {
 for (const r of routes) {
  const p = await b.newPage({ viewport: { width: w, height: h } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && !/cloudflareinsights|ERR_FAILED/.test(m.text()) && errs.push(m.text())); p.on('requestfailed', q => !q.url().includes('cloudflareinsights') && errs.push('fail ' + q.url())); // the beacon only posts from plcbo.co p.on('response', q => q.status()>=400 && !(r==='not-a-page'&&q.url().endsWith('/not-a-page/')) && errs.push(q.status()+' '+q.url()));
  await p.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
  await p.goto(url + (r==='home'?'':r+'/') + (extra[0]?'?'+extra[0]:'')); await p.waitForTimeout(400);
  await p.evaluate(async()=>{const vp=document.querySelector('#vp');for(let y=0;y<vp.scrollHeight;y+=400){vp.scrollTop=y;await new Promise(r=>setTimeout(r,30))}vp.scrollTop=0;document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.race([Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))),new Promise(r=>setTimeout(r,4000))])});
  await p.waitForTimeout(300);
  const res = await p.evaluate(()=>{const vp=document.querySelector('#vp');const out={ov:[vp.scrollWidth,vp.clientWidth],sh:vp.scrollHeight,img:[]};
   const all=[...document.querySelectorAll('#vp img,#sheet img')];
   for(const i of all){const cs=getComputedStyle(i);const r=i.getBoundingClientRect();if(!r.width){if(i.closest('.fr')&&i.offsetParent)out.img.push('zero '+i.src.split('/').pop());continue}
    if(i.naturalWidth===0)out.img.push('broken '+i.src.split('/').pop());
    if(cs.objectFit==='cover')out.img.push('cover '+i.src.split('/').pop());
    if(i.closest('.acov')&&i.classList.contains('ph'))continue;if(i.closest('.rg'))continue; // the ring is 3D: projected boxes are not the photo's ratio
    const nr=i.naturalWidth/i.naturalHeight,rr=r.width/r.height;if(i.naturalWidth&&Math.abs(nr-rr)/nr>0.01)out.img.push('ratio '+i.src.split('/').pop()+' '+nr.toFixed(3)+' vs '+rr.toFixed(3));
    const dpr=1.5;if(i.src.includes('/t/')&&i.src.endsWith('.webp')&&i.naturalWidth<r.width*dpr)out.img.push('soft '+i.src.split('/').pop()+' '+i.naturalWidth+'<'+Math.round(r.width*dpr));}
   return out});
  const n=Math.min(6,Math.ceil(res.sh/h)); const parts=[];
  for(let k=0;k<n;k++){await p.evaluate(y=>document.querySelector('#vp').scrollTop=y,k*h);await p.waitForTimeout(120);const f=`${OUT}/_${w}-${r}-${k}.png`;await p.screenshot({path:f});parts.push(f)}
  execFileSync('magick',[...parts,'-append','-resize','50%',`${OUT}/${w}-${r}${extra[0]?"-"+extra[0].replace(/[^a-z]/g,""):""}.jpg`]);
  const prob=[...errs,...res.img,...(res.ov[0]>res.ov[1]?['OVERFLOW '+res.ov]:[])];if(prob.length)bad++;
  console.error(w,r,'h',res.sh,prob.length?prob.join(' | '):'ok'); await p.close(); }
}
await b.close(); process.exit(bad?1:0);
