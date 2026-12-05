import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, stat } from 'node:fs/promises';
import { WEBSITE_COST_POST } from '../src/data/blog/cuanto-cuesta-una-pagina-web.ts';
import { BOOKING_SYSTEM_POST } from '../src/data/blog/sistema-de-reservas-y-citas-para-negocios.ts';
import { DIGITAL_MENU_POST } from '../src/data/blog/menu-digital-para-restaurantes.ts';
const posts=[WEBSITE_COST_POST,BOOKING_SYSTEM_POST,DIGITAL_MENU_POST];
const base=process.env.TEST_BASE_URL||'http://localhost:3000';
const decode=s=>s.replace(/<!--.*?-->/g,'').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&');
test('S5 seven isolated optimized illustrations',async()=>{
 const files=await readdir('public/images/blog'); assert.equal(files.filter(f=>f.endsWith('.webp')).length,7);
 for(const f of files) assert.ok((await stat('public/images/blog/'+f)).size<250000,f);
});
test('S1-S4 S7 SSR real editorial index and nonempty categories',async()=>{
 const html=await (await fetch(base+'/blog')).text();
 for(const text of ['Ideas claras para hacer avanzar tu negocio','Guía destacada','Encuentra respuestas para tu próximo paso','De la lectura a tu próximo proyecto','Imagen ilustrativa generada con IA']) assert.ok(html.includes(text),text);
 for(const p of posts) assert.ok(html.includes('href="/blog/'+p.slug+'"'));
 for(const c of ['Páginas web','Comercio electrónico','Guías prácticas']) assert.ok(html.includes(c));
 const routes=[...html.matchAll(/href="(\/blog\/[^"?#]+)"/g)].map(m=>m[1]);assert.deepEqual([...new Set(routes)].sort(),posts.map(p=>'/blog/'+p.slug).sort());
 assert.match(html,/aria-live="polite"/);
});
test('S6 S8 article content, anchors, calculated reading time, related needs',async()=>{
 for(const p of posts){
 const html=decode(await (await fetch(base+'/blog/'+p.slug)).text());
 const words=[p.summary,...p.sections.flatMap(s=>[s.heading,...s.blocks.flatMap(b=>'items'in b?b.items:[b.text])]),...p.faq.flatMap(f=>[f.question,f.answer])].join(' ').trim().split(/\s+/).length;
 assert.ok(html.includes(Math.max(1,Math.ceil(words/200))+' min de lectura'));
 assert.match(html,/width="1280" height="853"/);assert.match(html,/Imagen ilustrativa generada con IA/);
 for(const [i,s] of p.sections.entries()){
 assert.ok(html.includes('href="#seccion-'+(i+1)+'"'));assert.ok(html.includes('id="seccion-'+(i+1)+'"'));
 for(const b of s.blocks) for(const t of ('items'in b?b.items:[b.text])) assert.ok(html.includes(t),t);
 }
 assert.ok(!html.includes('href="/blog/'+p.slug+'"'),'no self related link');
 const expected=p.slug===DIGITAL_MENU_POST.slug?[WEBSITE_COST_POST,BOOKING_SYSTEM_POST]:[DIGITAL_MENU_POST];
 const related=[...html.matchAll(/href="(\/blog\/[^"?#]+)"/g)].map(m=>m[1]);
 assert.deepEqual([...new Set(related)].sort(),expected.map(x=>'/blog/'+x.slug).sort());
 assert.match(html,/Más guías para tu negocio/);assert.doesNotMatch(html,/"dateModified"/);
 }
});
