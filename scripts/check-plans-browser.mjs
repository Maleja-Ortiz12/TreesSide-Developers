import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';

// Optional local public-UI check: uses an installed Chromium/Edge, not an extra package.
const browserPath = process.env.BROWSER_EXECUTABLE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const output = await mkdtemp(path.join(process.env.PLANS_BROWSER_OUTPUT_ROOT || tmpdir(), 'plans-browser-'));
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
  // Check actual ancestor visibility, not merely DOM presence, in ordinary and reduced motion.
  for (const motion of ['no-preference', 'reduce']) {
    await send('Emulation.setDeviceMetricsOverride', { width:1440, height:1000, deviceScaleFactor:1, mobile:false }, sessionId);
    await send('Emulation.setEmulatedMedia', { features:[{name:'prefers-reduced-motion',value:motion}] }, sessionId);
    await send('Page.navigate', {url:`${base}/planes`}, sessionId);
    await new Promise(resolve => setTimeout(resolve, 4000));
    for (const selector of ['#plans-title', '[data-plan-preview] h3']) {
      const visibility = await evaluate(`(() => { const el=document.querySelector('${selector}'); el.scrollIntoView({behavior:'instant',block:'center'}); let opacity=1,visible=true; for(let p=el;p;p=p.parentElement){const s=getComputedStyle(p);opacity*=Number(s.opacity);visible &&= s.visibility==='visible' && s.display!=='none';}const r=el.getBoundingClientRect();return {opacity,visible,height:r.height,width:r.width,text:el.textContent};})()`);
      assert.ok(visibility.visible && visibility.opacity > .95 && visibility.height > 0 && visibility.width > 0, JSON.stringify(visibility));
      console.log(`VISIBLE_${motion} ${JSON.stringify(visibility)}`);
    }
    const shot=await send('Page.captureScreenshot',{format:'png'},sessionId);
    await writeFile(path.join(output, `visibility-${motion}.png`),Buffer.from(shot.data,'base64'));
  }
  for (const width of [390, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: false }, sessionId);
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] }, sessionId);
    const loaded = new Promise(resolve => events.set(`${sessionId}:Page.loadEventFired`, resolve));
    await send('Page.navigate', { url: `${base}/planes` }, sessionId);
    await loaded;
    await evaluate(`document.fonts.ready.then(() => Promise.all(document.getAnimations().filter(a => Number.isFinite(a.effect.getComputedTiming().endTime)).map(a => a.finished.catch(() => {})))).then(() => true)`);
    const metrics = await evaluate(`(() => {
      const main = document.querySelector('main');
      const rect = el => { const r=el.getBoundingClientRect(); return {left:r.left,right:r.right,width:r.width}; };
      return {
        width: innerWidth, client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth,
        main: rect(main), desktop: getComputedStyle(document.querySelector('.desktop-nav')).display,
        menu: getComputedStyle(document.querySelector('.mobile-toggle')).display,
        // Decorative art is deliberately clipped, and the comparison scrolls within its own region.
        // Actual controls must still remain inside the viewport.
        overflowing: [...main.querySelectorAll('a, button, summary')].filter(el => {const r=el.getBoundingClientRect(); return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1);}).slice(0,12).map(el=>({tag:el.tagName,class:el.className,...rect(el)})),
        plans: [...document.querySelectorAll('[data-plan]')].map(el=>el.dataset.plan),
      };
    })()`);
    console.log(`LAYOUT_${width} ${JSON.stringify(metrics)}`);
    const screenshot = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
    await writeFile(path.join(output, `${width}.png`), Buffer.from(screenshot.data, 'base64'));
    assert.equal(metrics.width, width, 'real viewport width');
    assert.equal(metrics.scroll, metrics.client, 'the comparison scroll stays inside its region, not the whole page');
    assert.equal(metrics.overflowing.length, 0, 'plan controls fit viewport');
    assert.deepEqual(metrics.plans, ['impulso-web', 'catalogo-administrable', 'vende-online', 'automatiza-tu-negocio']);
    for (const id of metrics.plans) {
      await evaluate(`document.querySelector('[data-plan-preview="${id}"] a[href="#${id}"]').focus(); document.querySelector('[data-plan-preview="${id}"] a[href="#${id}"]').click()`);
      const state = await evaluate(`(() => { const d=document.getElementById('${id}');return {open:d.open,focus:d.contains(document.activeElement),locked:document.body.style.overflow==='hidden',fits:d.getBoundingClientRect().width<=innerWidth};})()`);
      assert.deepEqual(state,{open:true,focus:true,locked:true,fits:true});
      const scopeLayout = await evaluate(`(() => { const d=document.getElementById('${id}'); const article=d.querySelector('article'); const header=article.firstElementChild; return {body:getComputedStyle(d).backgroundColor,header:getComputedStyle(header).backgroundColor,noOverflow:d.scrollWidth===d.clientWidth,groups:d.querySelectorAll('[data-scope-block]').length}; })()`);
      assert.deepEqual(scopeLayout,{body:'rgb(245, 244, 237)',header:'rgb(6, 45, 33)',noOverflow:true,groups:5});
      if (['impulso-web','automatiza-tu-negocio'].includes(id)) {
        for (const position of ['top','bottom']) {
          await evaluate(`document.getElementById('${id}').scrollTop=${position === 'top' ? '0' : 'document.getElementById('+JSON.stringify(id)+').scrollHeight'}`);
          const shot=await send('Page.captureScreenshot',{format:'png'},sessionId);
          await writeFile(path.join(output, `${width}-${id}-${position}-normal.png`),Buffer.from(shot.data,'base64'));
        }
      }
      await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27},sessionId);
      await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27},sessionId);
      await evaluate(`new Promise(r=>setTimeout(r,100))`);
      assert.equal(await evaluate(`!document.getElementById('${id}').open && document.body.style.overflow!=='hidden' && document.activeElement.getAttribute('href')==='#${id}'`),true);
    }
    await send('Page.navigate',{url:`${base}/planes#vende-online`},sessionId);
    await new Promise(r=>setTimeout(r,4000));
    assert.equal(await evaluate(`document.getElementById('vende-online').open`),true,'direct hash opens dialog');
    await evaluate(`location.hash='catalogo-administrable'`);
    await new Promise(r=>setTimeout(r,200));
    assert.equal(await evaluate(`document.getElementById('catalogo-administrable').open`),true,'hashchange opens dialog');
    await evaluate(`document.querySelector('#catalogo-administrable [data-plan-close]').click()`);
    await new Promise(r=>setTimeout(r,200));
    assert.equal(await evaluate(`!document.querySelector('dialog[open]') && document.body.style.overflow!=='hidden'`),true,'close button unlocks');
    await evaluate(`document.querySelector('[data-plan-preview="automatiza-tu-negocio"] a[href="#automatiza-tu-negocio"]').click(); document.querySelector('#automatiza-tu-negocio a[href="#vende-online"]').click()`);
    assert.equal(await evaluate(`document.getElementById('vende-online').open && !document.getElementById('automatiza-tu-negocio').open`),true,'inheritance link opens the previous scope');
    await send('Input.dispatchMouseEvent',{type:'mousePressed',x:1,y:1,button:'left',clickCount:1},sessionId);
    await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:1,y:1,button:'left',clickCount:1},sessionId);
    assert.equal(await evaluate(`!document.querySelector('dialog[open]') && document.body.style.overflow!=='hidden'`),true,'backdrop closes and unlocks');
    console.log(`PLAN_SCOPE_LINKS_${width}_PASS`);
    if (width < 600) {
      assert.equal(metrics.desktop, 'none', 'desktop links hidden on mobile');
      assert.notEqual(metrics.menu, 'none', 'mobile menu toggle visible');
      assert.equal(await evaluate(`(() => {document.querySelector('.mobile-toggle').click(); return true;})()`), true);
      const mobileLinks = await evaluate(`new Promise(resolve => requestAnimationFrame(() => resolve([...document.querySelectorAll('header a')].filter(el=>getComputedStyle(el).display!=='none' && el.getBoundingClientRect().width>0).map(el=>el.getAttribute('href')))))`);
      assert.ok(mobileLinks.includes('/planes') && mobileLinks.includes('/contacto'), 'mobile drawer preserves navigation');
    }
  }
  console.log('BROWSER_CHECK_PASS');
  await send('Browser.close');
} finally {
  clearTimeout(deadline);
  ws?.close();
  browser.kill();
}
