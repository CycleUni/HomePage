import { spawn } from 'node:child_process';
const BASE='http://localhost:4321';
const chrome=spawn('google-chrome',['--headless=new','--no-sandbox','--remote-debugging-port=9333','--hide-scrollbars','--force-prefers-reduced-motion','--user-data-dir=/tmp/c','about:blank'],{stdio:'ignore'});
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
let t;for(let i=0;i<40&&!t;i++){await sleep(500);try{t=(await(await fetch('http://127.0.0.1:9333/json')).json()).find(x=>x.type==='page');}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const w=new Map();ws.onmessage=(m)=>{const d=JSON.parse(m.data);if(d.id){w.get(d.id)(d);w.delete(d.id);}};
const send=(method,params={})=>new Promise(r=>{w.set(++id,r);ws.send(JSON.stringify({id,method,params}));});
const js=async(e)=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result.exceptionDetails)console.log('ERR',JSON.stringify(r.result.exceptionDetails).slice(0,300));return r.result.result?.value;};
await send('Page.enable');await send('Network.enable');await send('Network.setBlockedURLs',{urls:['*googletagmanager*','*google-analytics*','*cloudflareinsights*']});
async function open(url,width,height,theme){
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:width<700?2:1,mobile:width<700});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:theme},{name:'prefers-reduced-motion',value:'reduce'}]});
  await send('Page.navigate',{url});for(let i=0;i<60;i++){await sleep(100);if(await js(`location.href===${JSON.stringify(url)}&&document.readyState==='complete'`))break;}
  await js(`(async()=>{await document.fonts.ready;document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));})()`);await sleep(120);
}
const MEASURE=`JSON.stringify({over:document.documentElement.scrollWidth-innerWidth,boxes:[...document.querySelectorAll('.methods li')].map(li=>{const r=document.createRange();r.selectNodeContents(li);const a=li.getBoundingClientRect(),b=r.getBoundingClientRect();return [Math.round(a.height),Math.round(b.top-a.top),Math.round(a.bottom-b.bottom)]}),foot:(()=>{const f=document.querySelector('.foot-legal').getBoundingClientRect(),s=document.querySelector('.foot-main').getBoundingClientRect(),g=parseFloat(getComputedStyle(document.querySelector('.foot-main')).paddingLeft);return [Math.round(f.left-s.left-g),Math.round(s.right-g-f.right)]})()})`;
await open('https://cycleuni.com/unibooks/',1326,1000,'dark');console.log('LIVE /unibooks/',await js(MEASURE));
for(const width of [320,390,768,960,1326])for(const p of ['/','/en/','/unibooks/','/en/unibooks/','/unicou/','/en/unicou/','/products/','/en/products/','/faq/','/en/faq/','/team/','/en/team/']){await open(BASE+p,width,900,'light');console.log('M',width,p,await js(MEASURE));}
const SHOTS=[
 ['unicou-top-zh-desktop','/unicou/',1326,820,'light',''],['unicou-top-zh-desktop-dark','/unicou/',1326,820,'dark',''],
 ['unicou-top-en-mobile-dark','/en/unicou/',390,1250,'dark',''],['unicou-top-zh-mobile','/unicou/',390,1250,'light',''],['unicou-top-en-desktop','/en/unicou/',1326,820,'light',''],
 ['platform-unibooks-zh-desktop-dark','/unibooks/',1326,960,'dark','#platforms-title'],['platform-unicou-zh-desktop','/unicou/',1326,960,'light','#platforms-title'],
 ['platform-unicou-en-mobile-dark','/en/unicou/',390,844,'dark','#platforms-title'],['platform-unibooks-en-mobile','/en/unibooks/',390,844,'light','#platforms-title'],['footer-zh-mobile','/unibooks/',390,844,'light','footer.site .foot-legal'],
 ['products-zh-desktop','/products/',1326,900,'light',''],['products-en-mobile-dark','/en/products/',390,844,'dark',''],['products-compare-zh-desktop-dark','/products/',1326,900,'dark','#compare-title'],['products-compare-en-mobile','/en/products/',390,844,'light','#compare-title'],
 ['home-products-zh-desktop','/',1326,900,'light','#products-title'],['home-products-en-mobile-dark','/en/',390,844,'dark','#products-title'],['home-row-zh-mobile','/',390,844,'light','#unicou'],
];
for(const [name,p,width,height,theme,sel] of SHOTS){
  await open(BASE+p,width,height,theme);
  if(sel){await js(`(()=>{document.documentElement.style.scrollBehavior='auto';const e=document.querySelector('${sel}');scrollTo(0,e.getBoundingClientRect().top+scrollY-130)})()`);await sleep(400);}
  const r=await send('Page.captureScreenshot',{format:'webp',quality:82});
  const b=r.result.data;console.log('SHOT-BEGIN '+name);for(let i=0;i<b.length;i+=4000)console.log('B64 '+b.slice(i,i+4000));console.log('SHOT-END '+name);
}
chrome.kill();process.exit(0);
