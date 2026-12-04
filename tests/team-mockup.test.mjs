import test from 'node:test';
import assert from 'node:assert/strict';
const base=process.env.TEST_BASE_URL||'http://localhost:3000';
async function page(){const response=await fetch(`${base}/equipo`);assert.equal(response.status,200);return response.text();}
const text=html=>html.replace(/<!-- -->/g,'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();

// odd/tasks/team-redesign.md replaced the S21 tree-with-cards stage with the updated team mockup.
test('team hero uses the technological tree and the updated mockup heading',async()=>{
  const html=await page();
  assert.equal(text(html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0]||''),'Distintas mentes. Un mismo propósito');
  assert.ok(!html.includes('data-team-stage'));
  assert.match(html,/<section id="equipo-portada"[\s\S]*?<img[^>]*src="\/images\/mockup\/tree.webp"/);
  assert.match(html,/<a[^>]*href="\/proyectos"[^>]*>[\s\S]*?Ver proyectos/);
});

test('four member cards show initials and short summary, with complete accessible profiles',async()=>{
  const html=await page();
  const section=html.match(/<section id="equipo"[\s\S]*?<\/section>/)?.[0]||'';
  const cards=[...section.matchAll(/<article\b[\s\S]*?<\/article>/g)].map(([card])=>card);
  assert.equal(cards.length,4);
  const initials=[];
  for(const card of cards){
    const fallback=card.match(/<span[^>]*initialsFallback[^>]*>([^<]+)<\/span>/)?.[1]||'';
    assert.ok(fallback);initials.push(fallback);
    assert.match(card,/<img[^>]*src="\/images\/team\//,'real photo in the card');
    assert.match(card,/<p[^>]*contribution[^>]*>[^<]{40,}<\/p>/,'short member summary');
    assert.match(card,/<button[^>]*aria-expanded="false"[^>]*aria-controls="team-profile-[1-4]"/);
    for(const copy of ['Ver perfil','Ver portafolio','Tecnologías','Áreas de aporte','Formación','Proyectos del portafolio'])assert.ok(card.includes(copy),copy);
  }
  assert.deepEqual(initials,['RD','JP','MA','JR']);
});

test('team keeps work attribution and ends with its closing and one integrated footer',async()=>{
  const html=await page();
  const copy=text(html);
  for(const phrase of ['Proyecto personal del equipo','Experiencia laboral','no se presentan como proyectos de TreesSet Developers.','Tu próxima idea la construimos contigo'])assert.ok(copy.includes(phrase),phrase);
  const footers=[...html.matchAll(/<footer\b[\s\S]*?<\/footer>/g)].map(([footer])=>footer);
  assert.equal(footers.length,1);
  assert.ok(!footers[0].includes('Lo que sigue,'));
  assert.ok(!footers[0].includes('data-talk-sphere'));
  for(const copy of ['mailto:treessetcorp@gmail.com','href="/contacto"','Política de datos'])assert.ok(footers[0].includes(copy),copy);
});
