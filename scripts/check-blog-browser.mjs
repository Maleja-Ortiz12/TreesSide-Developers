import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import path from 'node:path';
// Usage: node scripts/check-blog-browser.mjs --serve --width=390 (also 768/1440).
// --serve owns/stops next start on 3136; --verify additionally runs focused/full tests.
// Without either flag use an already-running TEST_BASE_URL. Screenshots stay in Windows Temp.
const base=process.env.TEST_BASE_URL||'http://localhost:3136';
const output=await mkdtemp('C:/Windows/Temp/blog-browser-');
console.log('SCREENSHOTS',output);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let server,browser,ws;
const run=async args=>{
 console.log('COMMAND node '+args.join(' '));
 const proc=spawn(process.execPath,args,{env:{...process.env,TEST_BASE_URL:base},stdio:['ignore','pipe','pipe']});let log='';
 proc.stdout.on('data',d=>{log+=d});proc.stderr.on('data',d=>{log+=d});
 const code=await new Promise((r,j)=>{proc.on('exit',r);proc.on('error',j)});
 console.log(code===0?log.split('\n').filter(l=>/^# (tests|suites|pass|fail|cancelled|skipped|todo|duration_ms)/.test(l)).join('\n'):log);
 console.log('EXIT',code);return code;
};
const timer=setTimeout(()=>{browser?.kill();server?.kill();console.error('TIMEOUT');process.exit(1)},240000);
try{
 if(process.argv.includes('--verify') || process.argv.includes('--serve')){
  server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-p','3136'],{stdio:['ignore','pipe','pipe']});
  await new Promise((resolve,reject)=>{let log='';server.stdout.on('data',d=>{log+=d;console.log(String(d).trim());if(log.includes('Ready'))resolve()});server.stderr.on('data',d=>console.error(String(d)));server.on('error',reject);server.on('exit',c=>reject(new Error('next start exit '+c)))});
  if(process.argv.includes('--verify')) {
   assert.equal(await run(['--test','--test-reporter=tap','tests/blog.test.mjs','tests/blog-redesign.test.mjs']),0,'focused tests');
   assert.equal(await run(['--test','--test-reporter=tap','tests/*.test.mjs']),0,'full suite');
  }
 }
 browser=spawn(process.env.BROWSER_EXECUTABLE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port=0',`--user-data-dir=${path.join(output,'profile')}`,'about:blank'],{stdio:['ignore','ignore','pipe']});
 const address=await new Promise((r,j)=>{let log='';browser.stderr.on('data',d=>{log+=d;const m=log.match(/DevTools listening on (ws:\/\/[^\s]+)/);if(m)r(m[1])});browser.on('error',j);browser.on('exit',c=>j(new Error('browser exit '+c)))});
 ws=new WebSocket(address);await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true});ws.addEventListener('error',j,{once:true})});
 let seq=0;const pending=new Map();ws.addEventListener('message',e=>{const m=JSON.parse(String(e.data));if(pending.has(m.id)){const {resolve,reject}=pending.get(m.id);pending.delete(m.id);m.error?reject(new Error(JSON.stringify(m.error))):resolve(m.result)}});
 const send=(method,params={},sessionId)=>new Promise((resolve,reject)=>{const id=++seq;const timeout=setTimeout(()=>{pending.delete(id);reject(new Error('CDP timeout: '+method))},12000);pending.set(id,{resolve:r=>{clearTimeout(timeout);resolve(r)},reject:e=>{clearTimeout(timeout);reject(e)}});ws.send(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})}))});
 const {targetId}=await send('Target.createTarget',{url:'about:blank'});const {sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
 const cdp=(m,p={})=>send(m,p,sessionId);await cdp('Page.enable');
 const evaluate=async expression=>{const r=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails));return r.result.value};
 const key=async(key,code,n)=>{for(const type of ['keyDown','keyUp'])await cdp('Input.dispatchKeyEvent',{type,key,code,windowsVirtualKeyCode:n})};
 const click=async text=>{assert.equal(await evaluate(`(()=>{const b=[...document.querySelectorAll('main button')].find(b=>b.textContent.trim().replace(/ ↗$/, '')===${JSON.stringify(text)});b?.click();return !!b})()`),true,text);await wait(120)};
 const search=async q=>{await evaluate(`document.getElementById('blog-search').focus()`);await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'a',code:'KeyA',windowsVirtualKeyCode:65,modifiers:2});await cdp('Input.dispatchKeyEvent',{type:'keyUp',key:'a',code:'KeyA',windowsVirtualKeyCode:65,modifiers:2});await key('Backspace','Backspace',8);if(q)await cdp('Input.insertText',{text:q});await wait(160)};
 const slugs=['cuanto-cuesta-una-pagina-web','menu-digital-para-restaurantes','sistema-de-reservas-y-citas-para-negocios'];
 const cards=()=>evaluate(`[...document.querySelectorAll('[data-blog-card]')].map(c=>c.dataset.blogCard)`);
 const navigate=async route=>{await cdp('Page.navigate',{url:base+route});await wait(1100);await evaluate('document.fonts.ready.then(()=>true)')};
 const screenshot=async name=>{const {data}=await cdp('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});const file=path.join(output,name+'.png');await writeFile(file,Buffer.from(data,'base64'));console.log('SCREENSHOT',file)};
 const checkPage=async()=>{
  await evaluate(`Promise.all([...document.querySelectorAll('main img')].map(async i=>{i.loading='eager';try{await i.decode()}catch{}}))`);
  const m=await evaluate(`({scroll:document.documentElement.scrollWidth,width:innerWidth,images:[...document.querySelectorAll('main img')].map(i=>({src:i.src,loaded:i.complete&&i.naturalWidth>0})),links:[...document.querySelectorAll('main a[href]')].map(a=>a.getAttribute('href'))})`);
  assert.ok(m.scroll<=m.width+1,JSON.stringify(m));assert.ok(m.images.every(i=>i.loaded),JSON.stringify(m.images));
  for(const href of new Set(m.links.filter(l=>l.startsWith('/')&&!l.startsWith('//')))){assert.equal((await fetch(base+href)).status,200,href)}
 };
 const requestedWidth=process.argv.find(a=>a.startsWith('--width='))?.split('=')[1];
 const widths=requestedWidth?[Number(requestedWidth)]:[390,768,1440];
 assert.ok(widths.every(w=>[390,768,1440].includes(w)),'supported widths');
 for(const width of widths)for(const motion of ['no-preference','reduce']){
  await cdp('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:false});await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:motion}]});
  await navigate('/blog');await checkPage();assert.equal((await cards()).length,3);
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('[data-blog-grid]')).gridTemplateColumns.split(' ').length`),width===390?1:width===768?2:3);
  const before=await evaluate(`['header','form','[aria-label="Categorías"]','#featured-title','.unused'].slice(0,4).map(s=>{const r=document.querySelector('main '+s).getBoundingClientRect();return [r.x+scrollX,r.y+scrollY,r.width,r.height]})`);
  const lowerBefore=await evaluate(`(()=>{const r=document.getElementById('blog-resultados').nextElementSibling.getBoundingClientRect();return r.top+scrollY})()`);
  await search('COMISIONES');assert.deepEqual(await cards(),[slugs[0]]);
  const lowerAfter=await evaluate(`(()=>{const r=document.getElementById('blog-resultados').nextElementSibling.getBoundingClientRect();return r.top+scrollY})()`);assert.ok(Math.abs(lowerAfter-lowerBefore)<0.01,`closing sections stable during filtering (subpixel rounding only): ${lowerBefore} -> ${lowerAfter}`); // body-only word, not title/summary
  await click('Guías prácticas');assert.deepEqual(await cards(),[]);assert.ok(await evaluate(`document.querySelector('[role="status"]').textContent.includes('0')`));
  await click('Limpiar filtros');await search('MENÚ DIGITAL');assert.deepEqual(await cards(),[slugs[1]]);
  await search('menu digital');assert.deepEqual(await cards(),[slugs[1]]);
  await search('zzzx-no-match');assert.deepEqual(await cards(),[]);await click('Ver todas las guías');assert.equal((await cards()).length,3);
  for(const [label,expected]of [['Quiero vender online',[slugs[0]]],['Quiero mejorar mi web',[slugs[0],slugs[1]]],['Quiero organizar mi operación',[slugs[2]]]]){await click(label);assert.deepEqual((await cards()).sort(),expected.sort())}
  await click('Limpiar filtros');
  for(const q of ['Colombia','caso real: La Lupe','Inasistencias','implementación por etapas']){await search(q);assert.ok((await cards()).length>0,q)}
  await click('Limpiar filtros');
  const after=await evaluate(`['header','form','[aria-label="Categorías"]','#featured-title'].map(s=>{const r=document.querySelector('main '+s).getBoundingClientRect();return [r.x+scrollX,r.y+scrollY,r.width,r.height]})`);assert.deepEqual(after,before,'layout outside results stable');
  assert.equal(await evaluate(`document.getElementById('blog-search').labels.length`),1);
  await evaluate(`document.getElementById('blog-search').focus()`);await key('Tab','Tab',9);assert.equal(await evaluate('document.activeElement.textContent'),'Buscar');assert.notEqual(await evaluate('getComputedStyle(document.activeElement).outlineStyle'),'none');
  await evaluate('scrollTo(0,0)');await screenshot(`index-${width}-${motion}`);
  await evaluate(`document.getElementById('blog-resultados').scrollIntoView({block:'start',behavior:'instant'})`);await screenshot(`index-results-${width}-${motion}`);
  await evaluate(`document.querySelector('main a[href="/blog/${slugs[0]}"]').click()`);await wait(850);assert.equal(await evaluate('location.pathname'),'/blog/'+slugs[0]);
  await evaluate(`document.querySelector('main a[href="/blog/menu-digital-para-restaurantes"]').click()`);await wait(850);assert.equal(await evaluate('location.pathname'),'/blog/'+slugs[1]);
  await evaluate(`document.querySelector('main a[href="/blog"]').click()`);await wait(850);assert.equal(await evaluate('location.pathname'),'/blog');
  for(const slug of slugs){await navigate('/blog/'+slug);await checkPage();assert.ok(await evaluate(`document.querySelector('nav[aria-label="Índice de contenidos"] a').hash.startsWith('#seccion-')`));await screenshot(`${slug}-${width}-${motion}`);
   await evaluate(`document.querySelector('main figure').scrollIntoView({block:'center',behavior:'instant'})`);await screenshot(`${slug}-cover-${width}-${motion}`);
   if(slug===slugs[0])for(const index of [1,2]){await evaluate(`document.querySelectorAll('main figure')[${index}].scrollIntoView({block:'center',behavior:'instant'})`);await screenshot(`${slug}-support-${index}-${width}-${motion}`)}
   await evaluate(`document.querySelector('nav[aria-label="Índice de contenidos"] a').click()`);assert.equal(await evaluate('location.hash'),'#seccion-1')}
  console.log('PASS',width,motion,'columns/images/links/query+category/reset/shortcuts/keyboard/layout/TOC/navigation');
 }
 await cdp('Emulation.setScriptExecutionDisabled',{value:true});await navigate('/blog');assert.equal(await evaluate(`new Set([...document.querySelectorAll('main a[href^="/blog/"]')].map(a=>a.getAttribute('href'))).size`),3);console.log('PASS SSR no-JS three real article anchors');
}catch(e){console.error(e);process.exitCode=1}finally{clearTimeout(timer);ws?.close();browser?.kill();server?.kill();console.log('STOPPED owned browser/server; temp artifacts',output)}
