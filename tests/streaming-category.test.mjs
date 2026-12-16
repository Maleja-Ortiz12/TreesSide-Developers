import test from 'node:test';
import assert from 'node:assert/strict';
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const site = 'https://treesset.com';
const path = '/servicios/streaming';
// Rendered markup only: React Flight payloads in <script> tags repeat every string.
const page = async () => {
  const response = await fetch(`${base}${path}`);
  const html = await response.text();
  return { status: response.status, html, rendered: html.replace(/<script\b[\s\S]*?<\/script>/g, '') };
};
// React's <!-- --> text separators and inline tags join text without a space; block tags separate it.
const textOf = markup => markup.replace(/<!--[\s\S]*?-->|<\/?(?:strong|em|b|span|small)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const section = (html, id) => html.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?<\\/section>`))?.[0] ?? '';
const closingOf = html => html.match(/<section[^>]*data-service-closing[\s\S]*?<\/section>/)?.[0] ?? '';


test('streaming updated hero, contextual actions and compact footer',async()=>{
 const {status,rendered}=await page();assert.equal(status,200);
 assert.equal((rendered.match(/<h1\b/g)||[]).length,1);
 assert.equal(textOf(rendered.match(/<h1\b[\s\S]*?<\/h1>/)[0]),'Tu contenido merece un lugar propio.');
 for(const copy of ['AUDIO Y VIDEO EN TU PROPIA WEB.','Cotizar mi proyecto','Explorar opciones','Interfaz ilustrativa · Contenido de ejemplo']) assert.ok(textOf(rendered).includes(copy),copy);
 assert.ok(rendered.includes('href="/contacto?servicio=streaming"'));
 assert.ok(rendered.includes('href="#opciones"')); assert.ok(rendered.includes('id="opciones"'));
 assert.equal((rendered.match(/data-service-closing/g)||[]).length,1);
 assert.ok(!textOf(rendered).includes('Lo que sigue'));
});
test('streaming scope, plans, real projects and three FAQ answers',async()=>{
 const {html,rendered}=await page();
 for(const copy of ['La transmisión sigue a cargo de tu proveedor.','Requiere desarrollo e infraestructura adicional.','Costos externos y derechos de contenido se revisan en la propuesta.','No son trabajos realizados para clientes.','Radio Navidad','Emisoras Latinas','audiencia estimada']) assert.ok(textOf(rendered).includes(copy),copy);
 assert.equal((rendered.match(/data-plans-link/g)||[]).length,1);
 assert.equal([...rendered.matchAll(/<a\b[^>]*href="\/planes"[^>]*>([\s\S]*?)<\/a>/g)].filter(m=>textOf(m[1])==='Ver planes').length,1);
 for(const href of ['/casos/emisoras-latinas','/proyectos#equipo-radio-navidad','/servicios/sitios-web','/servicios/infraestructura']) assert.ok(rendered.includes('href="'+href+'"'),href);
 const faq=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).filter(s=>s['@type']==='FAQPage'); assert.equal(faq.length,1);
 assert.deepEqual(faq[0].mainEntity.map(n=>n.name),['¿Puedo usar mi proveedor actual?','¿Puedo reservar contenido para usuarios registrados?','¿Qué costos externos debo considerar?']);
 assert.doesNotMatch(rendered,/<(?:audio|video|iframe)\b/);
});
test('streaming metadata remains unchanged',async()=>{
 const {html}=await page();assert.ok(html.includes('<title>Webs y plataformas de streaming | TreesSet Developers</title>'));
 assert.ok(html.includes('rel="canonical" href="'+site+path+'"'));
 assert.ok(html.includes('property="og:url" content="'+site+path+'"'));
});

test('streaming sections retain the new mockup order, process and quotation criteria',async()=>{
 const {rendered}=await page();
 const headings=[...rendered.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(m=>textOf(m[1]));
 assert.deepEqual(headings.slice(0,10),[
 'Fácil de encontrar. Cómodo de reproducir.','Dos caminos para llevar tu contenido a la web.',
 'Una experiencia completa alrededor de tu contenido.','Del estudio a la pantalla de tu audiencia.',
 'La plataforma y la transmisión tienen alcances distintos.','Proyectos de nuestro equipo',
 'Primero revisamos tu señal y tus objetivos.','Preguntas frecuentes','Enlaces relacionados','Demos una plataforma a tu contenido.']);
 const process=section(rendered,'proceso');
 for(const copy of ['Fuente y objetivos','Experiencia','Desarrollo e integración','Pruebas de reproducción'])assert.ok(textOf(process).includes(copy),copy);
 const closing=closingOf(rendered);
 for(const copy of ['qué proveedor usas hoy','audiencia estimada','controlar el acceso','Cotizar mi proyecto de streaming'])assert.ok(textOf(closing).includes(copy),copy);
 assert.ok(closing.includes('href="https://wa.me/573057173986?text='+encodeURIComponent('Hola, quiero cotizar una solución de streaming. Mi proyecto es ___, transmito con ___ y necesito ___.')+'"'));
 assert.doesNotMatch(textOf(rendered),/15\.000|visitas diarias|24\/7|Pago único|Consultar este plan/);
});
test('streaming eight derived illustrations are served as WebP, never substituted for real projects',async()=>{
 const {rendered}=await page();
 for(const name of ['hero','senal','programacion','movil','integrado','personalizada','portal','estudio']){
 const src='/images/services/streaming/'+name+'.webp';
 assert.ok(rendered.includes(src),name);
 const response=await fetch(base+src);assert.equal(response.status,200,src);assert.match(response.headers.get('content-type'),/image\/webp/);
 }
 for(const old of ['streaming-y-redes-hero.webp','streaming-y-redes-concept.webp'])assert.ok(!rendered.includes(old));
});
