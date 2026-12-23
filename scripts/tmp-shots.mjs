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
const MEASURE=`JSON.stringify({over:document.documentElement.scrollWidth-innerWidth,height:document.documentElement.scrollHeight,line:(()=>{const e=document.querySelector('.account-line');if(!e)return null;return [...e.children].map(c=>{const r=c.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top+scrollY),Math.round(r.width),Math.round(r.height)]})})(),h2:[...document.querySelectorAll('h2')].map(h=>h.textContent)})`;
const LIVE='https://cycleuni.com';
for(const [b,ws] of [[LIVE,[390,1326]],[BASE,[320,390,768,860,1326]]])for(const width of ws)for(const p of ['/','/en/']){await open(b+p,width,900,'light');console.log('M',b,width,p,await js(MEASURE));}
const SHOTS=[];
for(const [tag,b] of [['before',LIVE],['after',BASE]])for(const [l,p] of [['zh','/'],['en','/en/']])for(const [d,w,h] of [['desktop',1326,900],['mobile',390,844]])for(const th of ['light','dark'])SHOTS.push([[tag,l,d,th].join('-'),b+p,w,h,th,tag==='before'?'#account':'.account-line']);
for(const [name,p,width,height,theme,sel] of SHOTS){
  await open(p,width,height,theme);
  if(sel){await js(`(()=>{document.documentElement.style.scrollBehavior='auto';const e=document.querySelector('${sel}');scrollTo(0,e.getBoundingClientRect().top+scrollY-innerHeight*${name.startsWith('before')?0.15:0.45})})()`);await sleep(400);}
  const r=await send('Page.captureScreenshot',{format:'webp',quality:82});
  const b=r.result.data;console.log('SHOT-BEGIN '+name);for(let i=0;i<b.length;i+=4000)console.log('B64 '+b.slice(i,i+4000));console.log('SHOT-END '+name);
}
chrome.kill();process.exit(0);
