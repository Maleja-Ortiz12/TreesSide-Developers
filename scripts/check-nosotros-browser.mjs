import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Optional local public-UI check: uses an installed Chromium/Edge, not an extra package.
const browserPath = process.env.BROWSER_EXECUTABLE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const output = await mkdtemp(path.join('C:/Windows/Temp', 'nosotros-browser-'));
console.log(`SCREENSHOTS ${output}`);
const browser = spawn(browserPath, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0',
  `--user-data-dir=${path.join(output, 'profile')}`, 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });
const deadline = setTimeout(() => { console.error('BROWSER_CHECK_TIMEOUT'); browser.kill(); process.exit(1); }, 120000);
let ws;
try {
  const address = await new Promise((resolve, reject) => {
    let output = '';
    browser.stderr.on('data', data => {
      output += data;
      const found = output.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (found) resolve(found[1]);
    });
    browser.once('error', reject);
    browser.once('exit', code => reject(new Error(`Browser exited before DevTools was ready: ${code}`)));
  });
  ws = new WebSocket(address);
  await new Promise((resolve, reject) => { ws.addEventListener('open', resolve, { once: true }); ws.addEventListener('error', reject, { once: true }); });
  let sequence = 0;
  const pending = new Map(), events = new Map();
  ws.addEventListener('message', event => {
    const message = JSON.parse(String(event.data));
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(JSON.stringify(message.error))); else resolve(message.result);
    }
    const key = `${message.sessionId || ''}:${message.method}`;
    if (events.has(key)) { events.get(key)(message.params); events.delete(key); }
  });
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
  });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Page.enable', {}, sessionId);
  const evaluate = async expression => {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, sessionId);
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };

  for (const width of [390,768,1440]) {
    await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:false},sessionId);
    for(const motion of ['no-preference','reduce']) {
      await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:motion}]},sessionId);
      await send('Page.navigate',{url:base+'/nosotros'},sessionId);
      await new Promise(r=>setTimeout(r,1800));
      await evaluate(`document.fonts.ready.then(()=>true)`);
      for(const selector of ['#nosotros-intro','#sobre-nosotros','#mision-vision','#proceso','[data-about-projects="trust"]','footer']) {
        await evaluate(`document.querySelector('${selector}').scrollIntoView({behavior:'instant',block:'center'})`);
        await new Promise(r=>setTimeout(r,700));
      }
      await evaluate(`scrollTo({top:0,behavior:'instant'})`);
      await new Promise(r=>setTimeout(r,300));
      const metrics=await evaluate(`(() => {
        const imgs=[...document.querySelectorAll('main img')];
        const controls=[...document.querySelectorAll('main a')];
        return {width:innerWidth,scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,h1:document.querySelectorAll('h1').length,
          images:imgs.map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0,fit:getComputedStyle(i).objectFit})),
          badControls:controls.filter(a=>{const r=a.getBoundingClientRect();return r.width>0&&(r.left<0||r.right>innerWidth+1)}).length,
          headings:[...document.querySelectorAll('main h2')].map(e=>e.textContent),
          projects:Object.fromEntries(['intro','trust'].map(block=>[block,[...document.querySelectorAll('[data-about-projects="'+block+'"] [data-about-project]')].map(card=>{const img=card.querySelector('img'),r=card.getBoundingClientRect();return {id:card.dataset.aboutProject,loaded:img.complete&&img.naturalWidth>0,fit:getComputedStyle(img).objectFit,inside:r.left>=0&&r.right<=innerWidth+1}})])),
          hidden:[...document.querySelectorAll('main h1,main h2')].filter(e=>{for(let p=e;p;p=p.parentElement)if(getComputedStyle(p).opacity==='0')return true;return false}).length
        };
      })()`);
      console.log('LAYOUT_'+width+'_'+motion,JSON.stringify(metrics));
      assert.equal(metrics.scroll,metrics.client);assert.equal(metrics.h1,1);assert.equal(metrics.badControls,0);assert.equal(metrics.hidden,0);
      assert.ok(metrics.images.every(i=>i.loaded));
      for(const block of ['intro','trust']){const cards=metrics.projects[block];assert.ok(new Set(cards.map(c=>c.id)).size>=3,block);assert.ok(cards.every(c=>c.loaded&&c.fit==='contain'&&c.inside),block);}
      const visual=await evaluate(`(() => {
        const color=s=>getComputedStyle(document.querySelector(s)).color;
        const tree=document.querySelector('main img');
        return {access:color('[data-about-stats] a'),trust:color('main article h3 a'),case:color('figcaption a'),treeFit:getComputedStyle(tree).objectFit,treeMask:getComputedStyle(tree).maskImage||getComputedStyle(tree).webkitMaskImage,
          treeVisible:Math.min(1,(tree.width/tree.height)/(tree.naturalWidth/tree.naturalHeight)),
          uncropped:[...document.querySelectorAll('main img')].filter(i=>i!==tree).every(i=>getComputedStyle(i).objectFit==='contain'||Math.abs(i.width/i.height-i.naturalWidth/i.naturalHeight)<.02),
          footers:document.querySelectorAll('footer').length,footerLinks:[...document.querySelectorAll('footer a')].map(a=>a.getAttribute('href'))};
      })()`);
      assert.equal(visual.access,'rgb(226, 246, 233)');assert.equal(visual.trust,'rgb(9, 39, 31)');assert.equal(visual.case,'rgb(20, 84, 55)');
      // The hero tree fills its column and fades into the background (cover + radial mask); keep most of the artwork visible.
      assert.equal(visual.treeFit,'cover');assert.match(visual.treeMask,/radial-gradient/);assert.ok(visual.treeVisible>=.5,`tree visible fraction ${visual.treeVisible}`);assert.equal(visual.uncropped,true);assert.equal(visual.footers,1);
      for(const href of ['/contacto','/proyectos','/equipo','/politica-de-datos'])assert.ok(visual.footerLinks.includes(href));
      console.log('COLORS_IMAGES_FOOTER',JSON.stringify(visual));
      // Real keyboard Tab, not just programmatic focus.
      await evaluate(`document.querySelector('#nosotros-intro a').focus()`);
      await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9},sessionId);
      await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9},sessionId);
      const focus=await evaluate(`(()=>{const a=document.activeElement,s=getComputedStyle(a);return {href:a.getAttribute('href'),outline:s.outlineStyle,width:s.outlineWidth}})()`);
      assert.equal(focus.href,'/proyectos');assert.notEqual(focus.outline,'none');assert.notEqual(focus.width,'0px');console.log('FOCUS',focus);
      const links=await evaluate(`[...document.querySelectorAll('main a')].map(a=>a.getAttribute('href'))`);
      for(const href of [...new Set(links)]){const r=await fetch(new URL(href,base));assert.equal(r.status,200,href);}
      if(motion==='reduce'){
        await evaluate(`(()=>{const style=document.createElement('style');style.textContent='*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}';document.head.append(style);scrollTo({top:0,behavior:'instant'});})()`);
        const {cssContentSize}=await send('Page.getLayoutMetrics',{},sessionId);
        const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width,height:cssContentSize.height,scale:1}},sessionId);
        await writeFile(path.join(output,width+'-full.png'),Buffer.from(shot.data,'base64'));
      }
    }
    if(width===390){
      await evaluate(`document.querySelector('.mobile-toggle').click()`);
      await new Promise(r=>setTimeout(r,400));
      assert.ok(await evaluate(`[...document.querySelectorAll('header a')].some(a=>a.getAttribute('href')==='/contacto'&&a.getBoundingClientRect().width>0)`));
      await evaluate(`document.querySelector('.mobile-toggle').click()`);
      console.log('MOBILE_MENU_PASS');
    }
  }
  console.log('BROWSER_CHECK_PASS');
  await send('Browser.close');
} finally {clearTimeout(deadline);ws?.close();browser.kill();}
