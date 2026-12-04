import test from 'node:test';
import assert from 'node:assert/strict';
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
async function page() { const response=await fetch(`${base}/nosotros`);assert.equal(response.status,200);return response.text(); }
const text=html=>html.replace(/<!-- -->/g,'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();

test('Nosotros has the full technological tree, team link and traceable access strip',async()=>{
  const html=await page();
  assert.equal(text(html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0]||''),'Somos las raíces detrás de tu próxima gran idea');
  assert.ok(html.includes('/images/mockup/tree.webp'));
  assert.match(html,/<a[^>]*href="\/equipo"[^>]*>[\s\S]*?Conocer al equipo/);
  const stats=text(html.match(/<ul[^>]*data-about-stats[\s\S]*?<\/ul>/)?.[0]||'');
  for(const value of ['Proyectos revisables','La Lupe · Ver desarrollo','Conoce al equipo'])assert.ok(stats.includes(value),value);
});

test('Nosotros consolidates three values without duplicate legacy purpose or member passions',async()=>{
  const html=await page();
  for(const heading of ['Acercar la tecnología','Simplificar el trabajo','Innovar con propósito'])assert.ok(text(html).includes(heading));
  const details=html.replace(/<script[\s\S]*?<\/script>/g,'');
  assert.ok(details.includes('id="sobre-nosotros"'));
  assert.ok(!details.includes('id="lo-que-nos-apasiona"'));
  assert.ok(!details.includes('data-about-purpose'));
  for(const name of ['Ronaldo Delgado Correa','Jorge Luis Puentes Brochero','María Alejandra Ortiz Páez','Jorge Luis Ramírez Trochez'])assert.ok(!text(details).includes(name),name);
});

test('Nosotros retains concrete process deliverables, scoped support and one integrated footer',async()=>{
  const html=await page();
  const process=html.match(/<section id="proceso"[\s\S]*?<\/section>/)?.[0]||'';
  assert.deepEqual([...process.matchAll(/<h3\b[^>]*>([^<]*)<\/h3>/g)].map(([,title])=>title),['Descubrimiento','Diseño','Desarrollo','Lanzamiento']);
  for(const original of ['Necesidades, propuesta y alcance.','Estructura y diseño para aprobación.','Avances revisables.','Publicación, entrega y capacitación según el alcance contratado.'])assert.ok(text(process).includes(original),original);
  assert.ok(text(process).includes('El soporte y las mejoras posteriores se acuerdan según el proyecto'));
  const footers=[...html.matchAll(/<footer\b[\s\S]*?<\/footer>/g)].map(([footer])=>footer);
  assert.equal(footers.length,1);
  // Same compact footer as the home page: no closing sphere section, real contact and legal links kept.
  assert.ok(!footers[0].includes('Lo que sigue,'));
  assert.ok(!footers[0].includes('data-talk-sphere'));
  for(const copy of ['mailto:treessetcorp@gmail.com','href="/politica-de-datos"','href="/blog"'])assert.ok(footers[0].includes(copy),copy);
  assert.ok(!footers[0].includes('site-footer'));
});
