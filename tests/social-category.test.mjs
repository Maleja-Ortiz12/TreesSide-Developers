import test from 'node:test';
import assert from 'node:assert/strict';
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const page = async () => {
  const response = await fetch(`${base}/servicios/redes-sociales`);
  const html = await response.text();
  return { status: response.status, html, rendered: html.replace(/<script\b[\s\S]*?<\/script>/g, '') };
};
const textOf = html => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, ' ').trim();
const WHATSAPP = 'Hola, quiero cotizar un servicio de redes sociales y marca. Mi negocio es ___ y necesito ___.';

test('social S1-S3 renders its updated mockup in order with one contextual closing', async () => {
  const {status, rendered} = await page();
  assert.equal(status,200);
  assert.equal((rendered.match(/<h1\b/g)||[]).length,1);
  assert.equal(textOf(rendered.match(/<h1\b[\s\S]*?<\/h1>/)[0]),'Haz que tu marca se reconozca. Y tenga algo que decir.');
  assert.deepEqual([...rendered.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(m=>textOf(m[1])),[
    'Tu marca, en cada punto de contacto.', 'Lo que podemos trabajar contigo.', 'Del producto a una historia visual.',
    'Una propuesta clara, desde el inicio.', 'Así construimos una presencia coherente.', 'Antes de comenzar.',
    'Conecta tu contenido con tu web o tienda.', 'Démosle una presencia clara a tu marca.',
  ]);
  for(const label of ['Hablemos de tu marca','Quiero una propuesta']) assert.ok(textOf(rendered).includes(label));
  assert.equal((rendered.match(/href="\/contacto\?servicio=redes-sociales"/g)||[]).length,2);
  assert.ok(rendered.includes(`href="https://wa.me/573057173986?text=${encodeURIComponent(WHATSAPP)}"`));
  const crumbs=rendered.match(/<nav[^>]*aria-label="Ruta de navegación"[\s\S]*?<\/nav>/)[0];
  for(const href of ['/','/servicios']) assert.ok(crumbs.includes(`href="${href}"`));
  assert.match(crumbs,/aria-current="page"[^>]*>Redes sociales y marca</);
  assert.equal((rendered.match(/data-service-closing/g)||[]).length,1);
  assert.ok(!rendered.includes('id="closing-title"'));
  assert.equal((rendered.match(/<footer\b/g)||[]).length,1);
  for(const anchor of [...rendered.matchAll(/href="#([^"]+)"/g)].map(m=>m[1])) assert.ok(rendered.includes(`id="${anchor}"`));
  for(const slug of ['sitios-web','ecommerce']) assert.ok(rendered.includes(`href="/servicios/${slug}"`));
});

test('social S4 FAQ schema mirrors visible questions and exact answers; qualifications remain',async()=>{
  const {html,rendered}=await page();
  const faq=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).filter(s=>s['@type']==='FAQPage');
  assert.equal(faq.length,1);
  const details=[...rendered.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(m=>m[0]);
  assert.deepEqual(faq[0].mainEntity.map(e=>[e.name,e.acceptedAnswer.text]),details.map(d=>[
    textOf(d.match(/<summary[^>]*>([\s\S]*?)<\/summary>/)[1]),textOf(d.match(/<p[^>]*>([\s\S]*?)<\/p>/)[1]),
  ]));
  assert.match(textOf(rendered),/No garantizamos seguidores ni ventas/);
  assert.match(textOf(rendered),/manejo de comunidad dentro del alcance acordado/);
  assert.match(textOf(rendered),/se define contigo y no forma parte de los honorarios/);
  assert.match(textOf(rendered),/RAÍZ es una marca ficticia/);
  assert.match(textOf(rendered),/no son videos reproducibles/);
  assert.ok(!/<video\b|data-tilt/.test(rendered));
  const plans=[...rendered.matchAll(/<a\b[^>]*href="\/planes"[^>]*>([\s\S]*?)<\/a>/g)].filter(m=>textOf(m[1])==='Ver planes');
  assert.equal(plans.length,1);
  assert.match(rendered,/data-plans-link/);
  for(const value of ['Consultar este plan','Por cotizar','Identidad y fotografía','Presencia en redes','Marca en crecimiento']) assert.ok(!textOf(rendered).includes(value),value);
  assert.ok(!/href="\/contacto\?[^"]*opcion=/.test(rendered));
});

test('social S5 five optimized illustrations load as WebP',async()=>{
  const {rendered}=await page();
  for(const n of [1,2,3,4,5]){
    const src=`/images/services/redes-sociales/redessociales-${n}.webp`;
    assert.ok(rendered.includes(`src="${src}"`));
    const response=await fetch(base+src);
    assert.equal(response.status,200,src);
    assert.match(response.headers.get('content-type'),/image\/webp/);
    const bytes=new Uint8Array(await response.arrayBuffer());
    assert.equal(String.fromCharCode(...bytes.slice(8,12)),'WEBP');
  }
});

test('social S1 preserves metadata and canonical',async()=>{
  const {html}=await page();
  assert.ok(html.includes('<title>Redes sociales, marketing y marca | TreesSet Developers</title>'));
  assert.ok(html.includes('rel="canonical" href="https://treesset.com/servicios/redes-sociales"'));
  assert.ok(html.includes('property="og:url" content="https://treesset.com/servicios/redes-sociales"'));
  assert.match(html,/<meta name="description" content="Gestión de redes sociales, marketing digital[^"]{60,}"/);
});
