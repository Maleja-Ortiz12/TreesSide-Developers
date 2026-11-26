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

// Layout and art from Images/Plataformas de streaming a tu medida-1 mockup actualizado.png; commercial copy from
// service-pages-remaining S5 (web with an existing provider's player vs custom platform) hosted in the shared sections.
// S1 (services-without-plans): the plan cards moved to /planes; a short block links there instead.
const H1 = 'Webs y plataformas de streaming. Tu señal, tu audiencia.';
const LEAD = 'Creamos webs que integran el reproductor de tu proveedor actual y, cuando el proyecto lo requiere, plataformas de streaming a medida para audio y video en vivo o bajo demanda.';
const HEADINGS = ['¿Para quién es?', 'Tu contenido, fácil de encontrar y reproducir', '¿Web con reproductor o plataforma propia?', '¿Qué podemos desarrollar?', 'Vista conceptual', '¿Buscas un plan?', 'Proyectos de nuestro equipo', 'Nuestro proceso de trabajo', 'Preguntas frecuentes', 'Servicios relacionados', 'Demos una plataforma a tu contenido.'];
const OPTIONS = ['Web con reproductor integrado', 'Plataforma de streaming personalizada'];
const WHATSAPP = 'Hola, quiero cotizar una solución de streaming. Mi proyecto es ___, transmito con ___ y necesito ___.';
const PLANS = [
  ['Reproductor esencial', 'Página de streaming y reproductor conectado a una fuente acordada.'],
  ['Plataforma administrable', 'Reproductor, directorio o programación y panel para gestionar contenidos según alcance.'],
  ['Streaming a medida', 'Roles, múltiples fuentes e integraciones adaptadas a tu operación.'],
];
const SUPPORT = 'Acompañamiento recurrente: mantenimiento, seguimiento y ajustes por cotizar.';
const EXTERNAL = 'Alojamiento, ancho de banda, proveedores y derechos de contenido se definen según contratación.';
const STEPS = [
  ['Fuente y objetivos', 'Revisamos tu proveedor o señal actual, el tipo de contenido y lo que esperas de la web.'],
  ['Experiencia', 'Definimos si basta con integrar un reproductor o si conviene una plataforma propia, y diseñamos la navegación.'],
  ['Desarrollo e integración', 'Construimos la solución e integramos los servicios acordados, con avances revisables.'],
  ['Pruebas de reproducción', 'Validamos la reproducción en los navegadores y dispositivos acordados antes de la entrega.'],
];
const CONCEPT = 'Ejemplo de portal de streaming con directorio de emisoras, reproductor en vivo, programación y contenido a la carta.';
const ART = { hero: ['hero-ai.webp', 2160, 992], concept: ['concept-ai.webp', 2772, 1328] };

test('streaming hero follows its mockup: one h1, lead and no hero CTA', async () => {
  const { status, rendered } = await page();
  assert.equal(status, 200);
  assert.equal((rendered.match(/<h1\b/g) || []).length, 1);
  assert.equal(textOf(rendered.match(/<h1\b[\s\S]*?<\/h1>/)[0]), H1);
  const hero = rendered.match(/<header[^>]*aria-labelledby="streaming-title"[\s\S]*?<\/header>/)?.[0] ?? '';
  assert.ok(hero.includes('id="streaming-title"'), 'hero labelled by its h1');
  assert.ok(textOf(hero).includes(LEAD), 'lead');
  assert.ok(!/<a\b/.test(hero) && !hero.includes('btn'), 'no hero CTA');
  const crumbs = rendered.match(/<nav[^>]*aria-label="Ruta de navegación"[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.ok(crumbs.includes('href="/"') && crumbs.includes('href="/servicios"'), 'breadcrumb links');
  assert.match(crumbs, /aria-current="page"[^>]*>Streaming</);
  assert.ok(!rendered.includes('aria-label="Otras categorías"'), 'no extra sector-category row');
});

test('streaming sections keep the mockup order, labels and copy around the shared commercial sections', async () => {
  const { html, rendered } = await page();
  const h2s = [...rendered.matchAll(/<h2\b[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(([, id, inner]) => ({ id, text: textOf(inner) }));
  assert.deepEqual(h2s.map(({ text }) => text).filter(text => HEADINGS.includes(text)), HEADINGS, 'headings in mockup order');
  for (const { id, text } of h2s.filter(({ text }) => HEADINGS.includes(text))) {
    assert.match(rendered, new RegExp(`<section[^>]*aria-labelledby="${id}"`), `${text} labels its section`);
  }
  const order = ['streaming-title', ...h2s.filter(({ text }) => HEADINGS.includes(text)).map(({ id }) => id), 'closing-title'].map(id => rendered.indexOf(`id="${id}"`));
  assert.deepEqual([...order].sort((a, b) => a - b), order, 'hero, sections, then the shared closing');
  const options = section(rendered, 'opciones');
  assert.deepEqual([...options.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)].map(([, inner]) => textOf(inner)), OPTIONS);
  assert.ok(textOf(section(rendered, 'vista-conceptual')).includes(CONCEPT), 'concept description');
  const process = section(rendered, 'proceso');
  assert.deepEqual([...process.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)].map(([, inner]) => textOf(inner)), STEPS.map(([title]) => title));
  for (const [, text] of STEPS) assert.ok(textOf(process).includes(text), text);
  const cta = closingOf(rendered);
  assert.match(cta, /<a\b[^>]*href="\/contacto\?servicio=streaming"[^>]*>[\s\S]*?Cotizar mi proyecto de streaming[\s\S]*?<\/a>/, 'quote CTA links to contact');
  assert.ok(cta.includes(`href="https://wa.me/573057173986?text=${encodeURIComponent(WHATSAPP)}"`), 'page WhatsApp message');
  const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1])).filter(data => data['@type'] === 'FAQPage');
  assert.equal(faq.length, 1, 'one FAQPage');
  assert.deepEqual(faq[0].mainEntity.map(entry => entry.name), [...rendered.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)].map(([, inner]) => textOf(inner)));
  for (const slug of ['sitios-web', 'infraestructura']) assert.ok(rendered.includes(`href="/servicios/${slug}"`), slug);
  for (const href of ['/casos/emisoras-latinas', '/proyectos#equipo-radio-navidad']) assert.ok(rendered.includes(`href="${href}"`), href);
  assert.ok(!/15\.000|miles de|visitas diarias|24\/7/.test(textOf(rendered)), 'no unverified project figures');
  assert.equal((rendered.match(/id="closing-title"/g) || []).length, 1, 'one shared closing footer');
  for (const anchor of [...rendered.matchAll(/href="#([^"]+)"/g)].map(match => match[1])) assert.ok(rendered.includes(`id="${anchor}"`), anchor);
});

test('streaming shows no plan cards and links to /planes with "Ver planes"', async () => {
  const { rendered } = await page();
  for (const id of ['planes', 'planes-title']) assert.ok(!rendered.includes(`id="${id}"`), `no #${id}`);
  const text = textOf(rendered);
  for (const [name, summary] of PLANS) assert.ok(!text.includes(name) && !text.includes(summary), name);
  for (const value of ['Consultar este plan', 'Por cotizar', 'Pago único', SUPPORT, EXTERNAL]) assert.ok(!text.includes(value), value);
  assert.ok(!/href="\/contacto\?[^"]*opcion=/.test(rendered), 'no plan enquiry links');
  const block = section(rendered, 'ver-planes');
  assert.match(block, /aria-labelledby="/, 'labelled plans link block');
  const links = [...rendered.matchAll(/<a\b[^>]*href="\/planes"[^>]*>[\s\S]*?<\/a>/g)].map(([link]) => link).filter(link => textOf(link) === 'Ver planes');
  assert.equal(links.length, 1, 'one "Ver planes" link');
  assert.ok(block.includes(links[0]), 'link inside its block');
  assert.ok(!/\$\s?\d/.test(textOf(block)), 'no invented prices');
});

test('streaming keeps the actual mockup art on tilting 3D stages', async () => {
  const { rendered } = await page();
  for (const [stage, [file, width, height]] of Object.entries(ART)) {
    const markup = rendered.match(new RegExp(`<div[^>]*data-art-3d="${stage}"[^>]*>[\\s\\S]*?<\\/div>`))?.[0] ?? '';
    assert.match(markup, /data-tilt/, `${stage} tilts`);
    const img = markup.match(/<img\b[^>]*>/)?.[0] ?? '';
    assert.ok(img.includes(`src="/images/services/streaming/${file}"`), `${stage} image`);
    assert.ok(img.includes(`width="${width}"`) && img.includes(`height="${height}"`), `${stage} intrinsic size`);
    const response = await fetch(`${base}/images/services/streaming/${file}`);
    assert.equal(response.status, 200, file);
    assert.match(response.headers.get('content-type'), /image\/webp/);
  }
  assert.ok(!rendered.includes('streaming-y-redes-hero.webp') && !rendered.includes('streaming-y-redes-concept.webp'), 'combined page art not substituted');
});

test('streaming has its own metadata and canonical URL', async () => {
  const { html } = await page();
  assert.ok(html.includes('<title>Webs y plataformas de streaming | TreesSet Developers</title>'));
  assert.ok(html.includes(`rel="canonical" href="${site}${path}"`));
  assert.ok(html.includes(`property="og:url" content="${site}${path}"`));
  assert.match(html, /<meta name="description" content="Creamos webs con el reproductor de tu proveedor[^"]{60,}"/);
});
