import test from 'node:test';
import assert from 'node:assert/strict';
const base=process.env.TEST_BASE_URL||'http://localhost:3000';
test('S1-S9 Nosotros redesign has ordered truthful content and accessible destinations',async()=>{
 const r=await fetch(base+'/nosotros');assert.equal(r.status,200);
 const html=(await r.text()).replace(/<script[\s\S]*?<\/script>/g,'').replace(/<!-- -->/g,'');
 const text=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
 const ordered=['Somos las raíces','Creamos soluciones digitales para negocios que quieren avanzar. Acordamos contigo objetivos, entregables y etapas','Tecnología creada en Colombia para negocios que quieren avanzar','Ayudamos a restaurantes, comercios y emprendimientos a presentar su oferta, recibir consultas, vender por internet y organizar su operación','Lo que nos mueve','Acercar la tecnología','Soluciones ajustadas a la etapa de cada negocio.','Simplificar el trabajo','Procesos claros y menos tareas repetitivas.','Innovar con propósito','Tecnología útil para necesidades reales.','Desde Colombia, con visión global','Misión','Crear software a medida, útil y accesible para ayudar a los negocios a atraer clientes, organizar su operación y automatizar tareas','Visión','Crecer como estudio de software colombiano y llevar nuestras soluciones a nuevos mercados','Así trabajamos contigo','Descubrimiento','Diseño','Desarrollo','Lanzamiento','El soporte y las mejoras posteriores se acuerdan según el proyecto','La confianza se construye con trabajo que puedes revisar','Cada proyecto identifica su autoría y la participación del equipo','Conozcamos el próximo paso de tu negocio','Cuéntanos qué necesitas y exploremos una solución'];
 let from=0;for(const copy of ordered){const at=text.indexOf(copy,from);assert.ok(at>=from,copy);from=at+copy.length;}
 for(const [label,href] of [['Conocer al equipo','/equipo'],['Ver nuestro trabajo','/proyectos'],['Proyectos revisables','/proyectos'],['La Lupe · Ver desarrollo','/casos/la-lupe'],['Conoce al equipo','/equipo'],['Explora los proyectos','/proyectos'],['Conoce a quienes construyen contigo','/equipo'],['Hablemos de tu proyecto','/contacto']]){
 assert.ok([...html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)].some(([a])=>a.includes('href="'+href+'"')&&a.replace(/<[^>]+>/g,' ').includes(label)),label);}
 assert.equal((html.match(/<h1\b/g)||[]).length,1);assert.equal((html.match(/<footer\b/g)||[]).length,1);
 for(const asset of ['/images/mockup/tree.webp','/images/projects/la-lupe.webp'])assert.ok(html.includes(asset));
 for(const id of ['nosotros-intro','sobre-nosotros','mision-vision','proceso'])assert.ok(html.includes('id="'+id+'"'));
 assert.match(text,/Los proyectos personales y los realizados como empleados de otras empresas no se presentan como contratos de TreesSet Developers/);
 assert.doesNotMatch(text,/clientes internacionales|presencia internacional|clientes satisfechos|garantizado|Nuestro propósito y lo que nos apasiona|Cómo queremos impulsar/);
 assert.ok(!html.includes('/images/team/'));assert.ok(!html.includes('data-about-purpose'));
});

const clean=html=>html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<!-- -->/g,'');
const strip=html=>html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
test('S10 Nosotros intro and trust blocks show several real catalog projects with their provenance and working detail links',async()=>{
 const [page,catalogPage]=await Promise.all([fetch(base+'/nosotros'),fetch(base+'/proyectos')]);
 assert.equal(page.status,200);assert.equal(catalogPage.status,200);
 const html=clean(await page.text()),catalog=clean(await catalogPage.text());
 const between=(start,end)=>{const from=html.indexOf(start),to=html.indexOf(end,from);assert.ok(from>=0&&to>from,start);return html.slice(from,to);};
 const blocks={intro:between('id="sobre-nosotros"','Lo que nos mueve'),trust:between('id="about-trust-title"','Conoce a quienes construyen contigo')};
 const checked=new Set();
 for(const [block,source] of Object.entries(blocks)){
  const cards=[...source.matchAll(/<li\b[^>]*data-about-project="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)].map(([,id,card])=>({id,card,
   src:card.match(/<img\b[^>]*\bsrc="([^"]+)"/)?.[1],alt:card.match(/<img\b[^>]*\balt="([^"]*)"/)?.[1],href:card.match(/<a\b[^>]*\bhref="([^"]+)"/)?.[1]}));
  for(const key of ['id','src','href'])assert.ok(new Set(cards.map(card=>card[key])).size>=3,`${block}: at least 3 distinct project ${key}s`);
  assert.ok(cards.filter(card=>!card.src.includes('la-lupe')).length>=2,`${block}: La Lupe is not the only project`);
  for(const {id,card,src,alt,href} of cards){
   // Name and provenance come from the published /proyectos catalog card with the same id.
   const source=catalog.match(new RegExp(`data-project="${id}"[\\s\\S]*?class="[^"]*\\bcard-title\\b[^"]*"[^>]*>([^<]+)<[\\s\\S]*?class="[^"]*\\bcard-experience\\b[^"]*"[^>]*>([^<]+)<`));
   assert.ok(source,`${id} is a published catalog project`);
   const [,title,label]=source,copy=strip(card);
   assert.ok(copy.includes(title),`${block} ${id} name`);assert.ok(copy.includes(label),`${block} ${id} provenance ${label}`);
   assert.match(src,/^\/images\/projects\/[^/]+\.webp$/);assert.ok(alt&&alt.includes(title),`${id} descriptive alt`);
   assert.ok(href===`/proyectos#${id}`||/^\/casos\/[a-z0-9-]+$/.test(href),`${id} detail link ${href}`);
   for(const url of [src,href])if(!checked.has(url)){checked.add(url);const r=await fetch(new URL(url,base));assert.equal(r.status,200,url);
    if(url.startsWith('/casos/'))assert.ok(strip(clean(await r.text())).includes(title),`${url} is the ${title} case`);else await r.arrayBuffer();}
  }
 }
 assert.ok(strip(blocks.trust).includes('Ver proyectos'));assert.match(blocks.trust,/<a\b[^>]*href="\/proyectos"[^>]*>[\s\S]*?Ver proyectos/);
});

test('S2 the hero tree blends into the dark background instead of reading as a pasted box', async () => {
  const { readFile } = await import('node:fs/promises');
  const css = await readFile('src/components/about/About.module.css', 'utf8');
  const rule = css.match(/\.tree\s*\{[^}]*\}/)?.[0] ?? '';
  assert.match(rule, /mask-image:\s*radial-gradient/, 'edges fade out with a radial mask');
  assert.match(rule, /-webkit-mask-image:\s*radial-gradient/, 'WebKit mask for Safari');
  assert.match(rule, /object-fit:\s*cover/, 'fills its column without a visible frame');
  assert.doesNotMatch(rule, /border-radius|box-shadow|border:/, 'no frame around the tree');
});
