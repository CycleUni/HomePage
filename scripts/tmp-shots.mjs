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
const LIVE='https://cycleuni.com';
const errors=[];const om=ws.onmessage;ws.onmessage=(m)=>{const d=JSON.parse(m.data);if(d.method==='Runtime.exceptionThrown'||(d.method==='Log.entryAdded'&&d.params.entry.level==='error'))errors.push(JSON.stringify(d.params).slice(0,300));om(m);};
await send('Runtime.enable');await send('Log.enable');
const P=['','products/','team/','contact/','faq/','brand/','changelog/','unibooks/','unicou/'];
const ALL=[...P.map(p=>'/'+p),...P.map(p=>'/en/'+p),'/404.html'];
for(const width of [320,390,768,1326])for(const p of ALL){await open(BASE+p,width,900,'light');const r=JSON.parse(await js('JSON.stringify({over:document.documentElement.scrollWidth-innerWidth,h:document.documentElement.scrollHeight,h1:document.querySelectorAll("h1").length,broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)})'));if(r.over>0||r.h1!==1||r.broken.length||width===390)console.log('M',width,p,JSON.stringify(r));}
// Menu, theme, copy, keyboard
const key=async(k,code,shift)=>{for(const type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,key:k,code:k,windowsVirtualKeyCode:code,modifiers:shift?8:0,...(k==='Enter'&&type==='keyDown'?{text:'\r'}:{})});await sleep(80);};
const F='(()=>{const e=document.activeElement;return e.tagName+"#"+e.id+" "+(e.getAttribute("aria-label")||e.textContent.trim()).slice(0,40)+" exp="+document.getElementById("menu-button").getAttribute("aria-expanded")})()';
for(const p of ['/','/en/','/404.html']){await open(BASE+p,390,844,'light');
  await key('Tab',9);console.log('T',p,'tab1',await js(F));await key('Tab',9);console.log('T',p,'tab2',await js(F));
  await key('Enter',13);console.log('T',p,'enter',await js(F),await js('getComputedStyle(document.getElementById("site-menu")).display'));
  await key('Tab',9);console.log('T',p,'tab3',await js(F));await key('Escape',27);console.log('T',p,'esc',await js(F),await js('getComputedStyle(document.getElementById("site-menu")).display'));
  await js('document.getElementById("theme-switch").click()');console.log('T',p,'theme',await js('document.documentElement.outerHTML.slice(0,120)+" "+getComputedStyle(document.body).backgroundColor'));await js('localStorage.clear()');}
await send('Browser.grantPermissions',{permissions:['clipboardReadWrite','clipboardSanitizedWrite'],origin:BASE});
await open(BASE+'/contact/',1326,900,'light');console.log('T copy',await js('(async()=>{const b=[...document.querySelectorAll("main button")].filter(x=>!x.hidden);const o=b.length+" "+b[0]?.textContent.trim();b[0]?.click();await new Promise(r=>setTimeout(r,300));return o+" -> "+b[0]?.textContent.trim()+" | "+await navigator.clipboard.readText().catch(e=>String(e))})()'));
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
await send('Page.navigate',{url:BASE+'/unicou/'});await sleep(1500);await js('document.querySelector(".is-demo").scrollIntoView({block:"center"})');
const D='(()=>{const d=document.querySelector(".is-demo");return [...d.querySelectorAll("button")].map(b=>(b.getAttribute("aria-label")||b.textContent.trim()).slice(0,22)+":"+(b.getAttribute("aria-current")||b.getAttribute("aria-pressed"))).join(" | ")})()';
for(const s of [500,3500,4000]){await sleep(s);console.log('T demo',await js(D));}
console.log('ERRORS',JSON.stringify(errors));
const SHOTS=[];
const add=(tag,b,l,p,name,d,th,sel,full)=>SHOTS.push([[tag,name,l,d,th].join('-'),b+p,d==='mobile'?390:1326,d==='mobile'?844:900,th,sel,full]);
for(const [tag,b] of [['before',LIVE],['after',BASE]]){
  for(const [d,th] of [['desktop','light'],['mobile','dark']]){add(tag,b,'zh',tag==='before'?'/no-such-page':'/404.html','404',d,th);
    for(const [l,x] of [['zh',''],['en','en/']]){add(tag,b,l,'/'+x+'unicou/','unicou-features',d,th,'.features-rest');add(tag,b,l,'/'+x+'unibooks/','unibooks-features',d,th,'.features-rest');}}
  add(tag,b,'zh','/faq/','faq-account','desktop','light','#group-4');add(tag,b,'en','/en/changelog/','changelog','desktop','light');
}
for(const p of ['unibooks','team','contact','faq','brand'])add('after',BASE,'en','/en/'+p+'/','full-'+p,'desktop','light',null,true);
add('after',BASE,'zh','/changelog/','full-changelog','desktop','light',null,true);add('after',BASE,'zh','/faq/','full-faq','mobile','light',null,true);
for(const [name,url,width,height,theme,sel,full] of SHOTS){
  await open(url,width,height,theme);
  if(sel){await js(`(()=>{document.documentElement.style.scrollBehavior='auto';const e=document.querySelector('${sel}');if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY-innerHeight*0.15)})()`);await sleep(300);}
  const r=await send('Page.captureScreenshot',{format:'webp',quality:full?60:80,captureBeyondViewport:!!full,...(full?{clip:{x:0,y:0,width,height:await js('document.documentElement.scrollHeight'),scale:full&&width>700?0.7:0.6}}:{})});
  const b=r.result.data;console.log('SHOT-BEGIN '+name);for(let i=0;i<b.length;i+=4000)console.log('B64 '+b.slice(i,i+4000));console.log('SHOT-END '+name);
}
chrome.kill();process.exit(0);
