import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Optional local public-UI check for /equipo (odd/tasks/team-redesign.md S9): uses an installed Chromium/Edge, not an extra package.
const browserPath = process.env.BROWSER_EXECUTABLE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const output = await mkdtemp(path.join('C:/Windows/Temp', 'team-browser-'));
console.log(`SCREENSHOTS ${output}`);
const browser = spawn(browserPath, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0',
  `--user-data-dir=${path.join(output, 'profile')}`, 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });
const deadline = setTimeout(() => { console.error('BROWSER_CHECK_TIMEOUT'); browser.kill(); process.exit(1); }, 240000);
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
let ws;
try {
  const address = await new Promise((resolve, reject) => {
    let log = '';
    browser.stderr.on('data', data => {
      log += data;
      const found = log.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (found) resolve(found[1]);
    });
    browser.once('error', reject);
    browser.once('exit', code => reject(new Error(`Browser exited before DevTools was ready: ${code}`)));
  });
  ws = new WebSocket(address);
  await new Promise((resolve, reject) => { ws.addEventListener('open', resolve, { once: true }); ws.addEventListener('error', reject, { once: true }); });
  let sequence = 0;
  const pending = new Map();
  ws.addEventListener('message', event => {
    const message = JSON.parse(String(event.data));
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(JSON.stringify(message.error))); else resolve(message.result);
    }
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
  const key = async (keyName, code, keyCode, modifiers = 0) => {
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: keyName, code, windowsVirtualKeyCode: keyCode, modifiers }, sessionId);
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: keyName, code, windowsVirtualKeyCode: keyCode, modifiers }, sessionId);
  };
  const focusState = `(()=>{const a=document.activeElement,s=getComputedStyle(a);return {tag:a.tagName,text:a.textContent.trim(),href:a.getAttribute('href'),outline:s.outlineStyle,width:s.outlineWidth}})()`;
  const sections = ['#equipo-portada', '#equipo', '#equipo-capacidades', '#equipo-experiencia', '#equipo-cierre', 'footer'];

  for (const width of [390, 768, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: false }, sessionId);
    for (const motion of ['no-preference', 'reduce']) {
      await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: motion }] }, sessionId);
      await send('Page.navigate', { url: base + '/equipo' }, sessionId);
      await wait(1800);
      await evaluate(`document.fonts.ready.then(()=>true)`);
      for (const selector of sections) {
        await evaluate(`document.querySelector('${selector}').scrollIntoView({behavior:'instant',block:'center'})`);
        await wait(700);
      }
      await evaluate(`Promise.all([...document.querySelectorAll('main img')].map(i=>i.complete?1:new Promise(r=>{i.addEventListener('load',r,{once:true});i.addEventListener('error',r,{once:true});setTimeout(r,4000)})))`);
      await evaluate(`scrollTo({top:0,behavior:'instant'})`);
      await wait(300);
      const metrics = await evaluate(`(() => {
        const imgs=[...document.querySelectorAll('main img')].filter(i=>i.getClientRects().length>0);
        return {width:innerWidth,scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,h1:document.querySelectorAll('h1').length,
          images:imgs.map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0})),
          badControls:[...document.querySelectorAll('main a, main button')].filter(a=>{const r=a.getBoundingClientRect();return r.width>0&&(r.left<0||r.right>innerWidth+1)}).map(a=>a.textContent.trim()),
          headings:[...document.querySelectorAll('main h2')].map(e=>e.textContent),
          cards:[...document.querySelectorAll('[data-member-card]')].map(c=>{const r=c.getBoundingClientRect();return {left:Math.round(r.left),top:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)}}),
          hidden:[...document.querySelectorAll('main h1,main h2,main h3')].filter(e=>{for(let p=e;p;p=p.parentElement)if(getComputedStyle(p).opacity==='0')return true;return false}).length
        };
      })()`);
      console.log('LAYOUT_' + width + '_' + motion, JSON.stringify({ ...metrics, images: metrics.images.length }));
      assert.equal(metrics.scroll, metrics.client, 'no horizontal overflow');
      assert.equal(metrics.h1, 1);
      assert.deepEqual(metrics.badControls, []);
      assert.equal(metrics.hidden, 0);
      assert.ok(metrics.images.every(i => i.loaded), JSON.stringify(metrics.images.filter(i => !i.loaded)));
      assert.equal(metrics.cards.length, 4);
      const columns = new Set(metrics.cards.map(card => card.left)).size;
      assert.equal(columns, width >= 900 ? 2 : 1, `member columns at ${width}`);
      if (width >= 900) assert.equal(new Set(metrics.cards.map(card => card.h)).size, 1, 'balanced cards');

      const visual = await evaluate(`(() => {
        const tree=document.querySelector('#equipo-portada img'),style=getComputedStyle(tree);
        const captures=[...document.querySelectorAll('#equipo-experiencia figure img')];
        return {treeFit:style.objectFit,treeMask:style.maskImage||style.webkitMaskImage,
          captures:captures.map(i=>({src:i.getAttribute('src'),ratio:Math.abs(i.width/i.height-i.naturalWidth/i.naturalHeight)<.02,fit:getComputedStyle(i).objectFit})),
          summaryMedia:[...document.querySelectorAll('[data-summary-media]')].map(e=>({text:e.textContent.trim(),images:e.querySelectorAll('img').length})),
          serif:[...document.querySelectorAll('main *')].some(e=>/(^|,)\\s*serif|georgia|times/i.test(getComputedStyle(e).fontFamily.replace(/sans-serif/gi,''))),
          footers:document.querySelectorAll('footer').length,footerLinks:[...document.querySelectorAll('footer a')].map(a=>a.getAttribute('href')),
          sphere:!!document.querySelector('footer [data-talk-sphere]')};
      })()`);
      assert.equal(visual.treeFit, 'cover');
      assert.match(visual.treeMask, /radial-gradient/);
      assert.equal(visual.captures.length, 4);
      assert.ok(visual.captures.every(c => c.ratio && c.fit === 'contain'), JSON.stringify(visual.captures));
      assert.ok(visual.captures.every(c => !c.src.includes('concept')));
      assert.deepEqual(visual.summaryMedia, ['RD','JP','MA','JR'].map(text=>({text,images:1})));
      const portraits = await evaluate(`[...document.querySelectorAll('[data-summary-media] img')].map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0,fit:getComputedStyle(i).objectFit,position:getComputedStyle(i).objectPosition,width:i.width,height:i.height}))`);
      assert.deepEqual(portraits.map(i=>i.src), ['/images/team/ronaldo-delgado.webp','/images/team/jorge-puentes.webp','/images/team/maria-alejandra-ortiz.webp','/images/team/jorge-ramirez.webp']);
      assert.ok(portraits.every((i,index)=>i.loaded&&i.fit===(index===1?'contain':'cover')&&i.position==='50% 22%'&&i.width===98&&i.height===98));
      console.log('SUMMARY_PORTRAITS', JSON.stringify(portraits));
      assert.equal(visual.serif, false, 'no serif typography');
      assert.equal(visual.footers, 1);
      assert.equal(visual.sphere, false, '/equipo uses the compact footer');
      for (const href of ['/contacto', '/proyectos', '/equipo', '/politica-de-datos']) assert.ok(visual.footerLinks.includes(href), href);
      console.log('CAPTURE_DIMENSIONS', JSON.stringify(await evaluate(`[...document.querySelectorAll('#equipo-experiencia img')].map(i=>({src:i.getAttribute('src'),width:i.naturalWidth,height:i.naturalHeight}))`)));
      console.log('VISUAL', JSON.stringify({ ...visual, footerLinks: visual.footerLinks.length }));

      // In-page anchors land on the members section below the fixed header.
      for (const selector of ['#equipo-portada a[href="#equipo"]', '#equipo-experiencia a[href="#equipo"]']) {
        await evaluate(`document.querySelector('${selector}').scrollIntoView({behavior:'instant',block:'center'})`);
        await wait(200);
        await evaluate(`document.querySelector('${selector}').click()`);
        await wait(1400);
        const anchor = await evaluate(`({hash:location.hash,top:Math.round(document.querySelector('#equipo').getBoundingClientRect().top)})`);
        assert.equal(anchor.hash, '#equipo');
        assert.ok(anchor.top >= 0 && anchor.top <= 120, `${selector} lands on members: ${anchor.top}`);
      }

      // Real keyboard Tab with a visible focus ring: hero actions and a card's profile button.
      await evaluate(`scrollTo({top:0,behavior:'instant'});document.querySelector('#equipo-portada a[href="#equipo"]').focus()`);
      await key('Tab', 'Tab', 9);
      const heroFocus = await evaluate(focusState);
      assert.equal(heroFocus.href, '/proyectos');
      assert.notEqual(heroFocus.outline, 'none'); assert.notEqual(heroFocus.width, '0px');
      await evaluate(`[...document.querySelectorAll('[data-member-card]')][0].querySelectorAll('[data-member-projects] a')[0].closest('ul').lastElementChild.querySelector('a').focus()`);
      await key('Tab', 'Tab', 9);
      const cardFocus = await evaluate(focusState);
      assert.equal(cardFocus.text, 'Ver perfil');
      assert.notEqual(cardFocus.outline, 'none'); assert.notEqual(cardFocus.width, '0px');
      console.log('FOCUS', JSON.stringify({ heroFocus, cardFocus }));

      // Every profile opens in place and returns focus to its own button (Escape for even, "Volver al equipo" for odd).
      for (let index = 0; index < 4; index++) {
        await evaluate(`[...document.querySelectorAll('[data-member-card] button[aria-controls]')][${index}].click()`);
        await wait(900);
        await evaluate(`Promise.all([...document.querySelectorAll('#team-profile-${index + 1} img')].map(i=>i.complete?1:new Promise(r=>{i.onload=r;i.onerror=r;setTimeout(r,4000)})))`);
        const open = await evaluate(`(() => {
          const cards=[...document.querySelectorAll('[data-member-card]')],profile=document.getElementById('team-profile-${index + 1}');
          return {visible:cards.filter(c=>!c.hidden).length,profile:!profile.hidden&&profile.offsetHeight>0,
            photo:(()=>{const i=profile.querySelector('img');return {src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0,fit:getComputedStyle(i).objectFit}})(),text:profile.textContent,active:document.activeElement.textContent.trim(),expanded:cards[${index}].querySelector('button[aria-controls]').getAttribute('aria-expanded'),
            overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth};
        })()`);
        assert.equal(open.visible, 1); assert.equal(open.profile, true); assert.equal(open.expanded, 'true');
        assert.ok(open.photo.loaded, 'full profile portrait loads');
        assert.equal(open.photo.src, ['/images/team/ronaldo-delgado.webp','/images/team/jorge-puentes.webp','/images/team/maria-alejandra-ortiz.webp','/images/team/jorge-ramirez.webp'][index]);
        assert.equal(open.photo.fit, index === 1 ? 'contain' : 'cover');
        assert.equal(open.active, 'Volver al equipo'); assert.equal(open.overflow, 0);
        for (const heading of ['Biografía', 'Tecnologías', 'Áreas de aporte', 'Formación', 'Proyectos del portafolio', 'Enlaces externos']) assert.ok(open.text.includes(heading), heading);
        if (motion === 'reduce' && index === 1) {
          const { cssContentSize } = await send('Page.getLayoutMetrics', {}, sessionId);
          const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: cssContentSize.height, scale: 1 } }, sessionId);
          await writeFile(path.join(output, `${width}-profile.png`), Buffer.from(shot.data, 'base64'));
        }
        if (index % 2 === 0) await key('Escape', 'Escape', 27);
        else await evaluate(`document.activeElement.click()`);
        await wait(700);
        const closed = await evaluate(`(() => {
          const cards=[...document.querySelectorAll('[data-member-card]')],trigger=cards[${index}].querySelector('button[aria-controls]');
          return {visible:cards.filter(c=>!c.hidden).length,returned:document.activeElement===trigger,hidden:document.getElementById('team-profile-${index + 1}').hidden};
        })()`);
        assert.deepEqual(closed, { visible: 4, returned: true, hidden: true }, `profile ${index + 1}`);
      }
      console.log('PROFILES_PASS');

      const links = await evaluate(`[...document.querySelectorAll('main a')].map(a=>a.getAttribute('href')).filter(h=>h.startsWith('/'))`);
      for (const href of [...new Set(links)]) { const response = await fetch(new URL(href, base)); assert.equal(response.status, 200, href); }
      const external = await evaluate(`[...document.querySelectorAll('main a[target="_blank"]')].every(a=>a.rel.includes('noopener'))`);
      assert.equal(external, true);

      if (motion === 'reduce') {
        await evaluate(`(()=>{const style=document.createElement('style');style.textContent='*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}';document.head.append(style);scrollTo({top:0,behavior:'instant'});})()`);
        await wait(300);
        const { cssContentSize } = await send('Page.getLayoutMetrics', {}, sessionId);
        const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: cssContentSize.height, scale: 1 } }, sessionId);
        await writeFile(path.join(output, width + '-full.png'), Buffer.from(shot.data, 'base64'));
        if (width === 1440) {
          const clip = await evaluate(`(()=>{const r=document.querySelector('#equipo-capacidades').getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scale:1}})()`);
          const crop = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip }, sessionId);
          await writeFile(path.join(output, '1440-capabilities.png'), Buffer.from(crop.data, 'base64'));
        }
      }
    }
    if (width === 390) {
      await evaluate(`document.querySelector('.mobile-toggle').click()`);
      await wait(400);
      assert.ok(await evaluate(`[...document.querySelectorAll('header a')].some(a=>a.getAttribute('href')==='/contacto'&&a.getBoundingClientRect().width>0)`));
      await evaluate(`document.querySelector('.mobile-toggle').click()`);
      console.log('MOBILE_MENU_PASS');
    }
  }
  console.log('BROWSER_CHECK_PASS');
  console.log(`SCREENSHOTS ${output}`);
  await send('Browser.close');
} finally { clearTimeout(deadline); ws?.close(); browser.kill(); }
