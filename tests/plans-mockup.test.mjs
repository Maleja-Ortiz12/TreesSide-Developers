import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const PLANS = [
  ['impulso-web', 'Impulso Web', '$500.000'],
  ['catalogo-administrable', 'Catálogo Administrable', '$900.000'],
  ['vende-online', 'Vende Online', '$1.490.000'],
  ['automatiza-tu-negocio', 'Negocio Integral', '$3.490.000'],
];
// S2 copy, verbatim from the approved mockup.
const CARD_COPY = {
  'impulso-web': ['Presenta tu negocio y recibe consultas.', ['Presentación de servicios', 'Diseño adaptable', 'Contacto por WhatsApp']],
  'catalogo-administrable': ['Actualiza tus productos cuando lo necesites.', ['Incluye Impulso Web', 'Catálogo de productos', 'Panel de administración']],
  'vende-online': ['Dale a tus clientes una forma de comprar online.', ['Incluye Catálogo Administrable', 'Carrito de compras', 'Integración de pasarela externa']],
  'automatiza-tu-negocio': ['Conecta tu tienda con parte de tu operación.', ['Incluye Vende Online', 'Automatización de un proceso', 'Alcance definido contigo']],
};
async function page() {
  const response = await fetch(new URL('/planes', base));
  assert.equal(response.status, 200);
  return response.text();
}
const decode = value => value.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
const text = value => decode(value.replace(/<!-- -->/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
const links = html => [...html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)].map(([link]) => ({ html: link, href: decode(link.match(/href="([^"]*)"/)?.[1] ?? ''), label: text(link) }));
const section = (html, id) => html.match(new RegExp(`<section\\b[^>]*id="${id}"[\\s\\S]*?<\\/section>`))?.[0] ?? '';

test('S1 dark hero states the new promise, explores the grid and asks for help on WhatsApp', async () => {
  const html = await page();
  const h1s = [...html.matchAll(/<h1\b[\s\S]*?<\/h1>/g)].map(([h1]) => h1);
  assert.equal(h1s.length, 1);
  assert.equal(text(h1s[0]), 'Elige lo que tu negocio necesita para avanzar.');
  assert.equal(text(h1s[0].match(/<span[^>]*text-gradient[^>]*>[\s\S]*?<\/span>/)?.[0] ?? ''), 'para avanzar.');
  const hero = section(html, 'planes-inicio');
  assert.ok(text(hero).includes('Desde tu primera web hasta una tienda conectada con tu operación.'));
  const heroLinks = links(hero);
  assert.ok(heroLinks.some(link => link.href === '#explorar-planes' && link.label === 'Explorar planes'), 'Explorar planes anchors the grid');
  const help = heroLinks.find(link => link.label === 'Ayúdame a elegir');
  assert.ok(help, 'Ayúdame a elegir');
  const url = new URL(help.href);
  assert.equal(url.origin + url.pathname, 'https://wa.me/573057173986');
  assert.match(url.searchParams.get('text'), /necesito ayuda para elegir un plan/);
  assert.match(help.html, /target="_blank"/);
  assert.match(hero, /<img\b[^>]*alt="[^"]{12,}"/, 'illustrative hero image has a descriptive alt');
  assert.match(html, /<section\b[^>]*id="explorar-planes"/);
});

test('S2 cream grid shows four illustrated cards with tagline, bullets, price and both actions', async () => {
  const html = await page();
  const grid = section(html, 'explorar-planes');
  assert.ok(text(grid).includes('SOLUCIONES PARA CADA ETAPA'));
  assert.equal(text(grid.match(/<h2\b[\s\S]*?<\/h2>/)?.[0] ?? ''), 'Un punto de partida para tu negocio.');
  const cards = [...grid.matchAll(/<article\b[^>]*data-plan-preview="([^"]+)"[\s\S]*?<\/article>/g)];
  assert.deepEqual(cards.map(([, id]) => id), PLANS.map(([id]) => id));
  for (const [index, [id, name, price]] of PLANS.entries()) {
    const card = cards.find(([, candidate]) => candidate === id)[0];
    const [tagline, bullets] = CARD_COPY[id];
    assert.equal(text(card.match(/<h3\b[\s\S]*?<\/h3>/)?.[0] ?? ''), name);
    for (const copy of [tagline, 'Desde', `${price} COP`, 'Implementación · pago único']) assert.ok(text(card).includes(copy), `${id}: ${copy}`);
    const items = [...(card.match(/<ul\b[\s\S]*?<\/ul>/)?.[0] ?? '').matchAll(/<li\b[\s\S]*?<\/li>/g)].map(([li]) => text(li));
    assert.deepEqual(items, bullets, `${id} bullets`);
    assert.match(card, /<img\b[^>]*alt="[^"]{12,}"/, `${id} descriptive image alt`);
    const cardLinks = links(card);
    const cta = cardLinks.find(link => link.label === 'Consultar este plan');
    assert.equal(cta?.href, `/contacto?plan=${id}`);
    // Alternating light / dark green buttons as in the mockup.
    assert.match(cta.html, new RegExp(`data-tone="${index % 2 ? 'dark' : 'light'}"`));
    const scope = cardLinks.find(link => link.label === 'Ver alcance completo');
    assert.equal(scope?.href, `#${id}`);
  }
  assert.ok(text(grid).includes('Mockups ilustrativos. El alcance final se acuerda por escrito.'));
});

test('S3 dark comparison is an accessible cumulative staircase with the mockup labels', async () => {
  const html = await page();
  const comparison = section(html, 'comparativo-planes');
  assert.equal(text(comparison.match(/<h2\b[\s\S]*?<\/h2>/)?.[0] ?? ''), 'Compara lo que necesitas.');
  const table = comparison.match(/<table\b[^>]*data-plans-comparison[\s\S]*?<\/table>/)?.[0] ?? '';
  assert.match(table, /aria-labelledby="plans-compare-title"/);
  const headings = [...table.matchAll(/<th[^>]*scope="col"[^>]*>([\s\S]*?)<\/th>/g)].map(([, value]) => text(value));
  assert.deepEqual(headings, ['Funcionalidad', 'Impulso Web', 'Catálogo', 'Vende Online', 'Integral']);
  const rows = [...table.matchAll(/<tr[^>]*data-scope-row="([^"]+)"[\s\S]*?<\/tr>/g)];
  assert.deepEqual(rows.map(([, id]) => id), PLANS.map(([id]) => id));
  assert.deepEqual(rows.map(([row]) => text(row.match(/<th[^>]*scope="row"[^>]*>[\s\S]*?<\/th>/)?.[0] ?? '')), ['Presentar servicios', 'Actualizar productos', 'Comprar y pagar online', 'Automatizar un proceso']);
  assert.deepEqual(rows.map(([row]) => [...row.matchAll(/data-included="(true|false)"/g)].map(([, value]) => value === 'true')), [
    [true, true, true, true], [false, true, true, true], [false, false, true, true], [false, false, false, true],
  ]);
  for (const [row] of rows) {
    const cells = [...row.matchAll(/<td\b[^>]*data-included="(true|false)"[^>]*>([\s\S]*?)<\/td>/g)];
    for (const [, included, cell] of cells) assert.equal(text(cell), included === 'true' ? 'Incluido' : 'No incluido');
  }
});

test('S4 conditions are truthful about the first-year domain and hosting', async () => {
  const html = await page();
  const conditions = section(html, 'condiciones-planes');
  assert.equal(text(conditions.match(/<h2\b[\s\S]*?<\/h2>/)?.[0] ?? ''), 'Todo claro antes de comenzar.');
  const columns = [...conditions.matchAll(/<h3\b[\s\S]*?<\/h3>\s*<p\b[\s\S]*?<\/p>/g)].map(([block]) => [text(block.match(/<h3\b[\s\S]*?<\/h3>/)[0]), text(block.match(/<p\b[\s\S]*?<\/p>/)[0])]);
  assert.deepEqual(columns, [
    ['Para empezar', 'Necesitamos el contenido de tu negocio (textos, imágenes, productos, precios, etc.) y los accesos que se requieran (por ejemplo, para integraciones o servicios externos).'],
    ['Entrega y alcance', 'Trabajamos con una propuesta acordada contigo, donde se define el alcance, los entregables y los tiempos de desarrollo.'],
    ['Costos posteriores', 'La renovación del dominio y el hosting después del primer año, los servicios externos (como pasarelas de pago, correos, etc.) y el mantenimiento del sitio no están incluidos y se cotizan por separado, según tus necesidades.'],
  ]);
  assert.equal((conditions.match(/<svg\b/g) || []).length >= 3, true, 'each column has an icon');
  assert.ok(text(conditions).includes('Precios iniciales en COP. Impuestos si aplican. Servicios externos y mantenimiento se cotizan por separado.'));
  // The mockup's contradictory wording (domain never included) must not ship.
  assert.ok(!text(html).includes('El dominio, servicios externos (como pasarelas de pago, correos, etc.) y el mantenimiento del sitio no están incluidos'));
});

test('S5 dark CTA band offers a custom project enquiry', async () => {
  const html = await page();
  const band = section(html, 'planes-a-medida');
  assert.equal(text(band.match(/<h2\b[\s\S]*?<\/h2>/)?.[0] ?? ''), '¿Tu negocio necesita algo diferente?');
  assert.ok(text(band).includes('También creamos aplicaciones, plataformas e integraciones a medida.'));
  assert.ok(links(band).some(link => link.href === '/contacto' && link.label === 'Cuéntanos qué necesitas'));
});

test('S6 every full scope is server-rendered in a labelled dialog with its quote links', async () => {
  const html = await page();
  for (const [id, name, price] of PLANS) {
    const dialog = html.match(new RegExp(`<dialog\\b[^>]*id="${id}"[\\s\\S]*?<\\/dialog>`))?.[0] ?? '';
    assert.ok(dialog, `${id} dialog`);
    assert.doesNotMatch(dialog.match(/<dialog\b[^>]*>/)[0], /\sopen(=|\s|>)/, `${id} closed until requested`);
    const labelledBy = dialog.match(/<dialog\b[^>]*aria-labelledby="([^"]+)"/)?.[1];
    assert.equal(text(dialog.match(new RegExp(`<h2\\b[^>]*id="${labelledBy}"[\\s\\S]*?<\\/h2>`))?.[0] ?? ''), name);
    assert.match(dialog, new RegExp(`<article\\b[^>]*data-plan="${id}"`));
    for (const copy of [price, 'Qué incluye', 'No incluye', 'Costos recurrentes', 'Qué necesitamos de ti', 'Entrega y alcance']) assert.ok(text(dialog).includes(copy), `${id}: ${copy}`);
    assert.ok(links(dialog).some(link => link.label === 'Cotizar este plan' && link.href.startsWith('https://wa.me/573057173986')));
    assert.ok(links(dialog).some(link => link.label === 'Consultar este plan' && link.href === `/contacto?plan=${id}`));
    assert.match(dialog, /<button\b[^>]*data-plan-close[^>]*aria-label="Cerrar[^"]*"/);
  }
  assert.match(html, /data-plan-dialogs/);
});

test('S6 scope groups are distinct labelled sections in all four dialogs', async () => {
  const html = await page();
  const groups = ['includes', 'excludes', 'recurring', 'requirements', 'delivery'];
  for (const [id] of PLANS) {
    const dialog = html.match(new RegExp(`<dialog\\b[^>]*id="${id}"[\\s\\S]*?<\\/dialog>`))?.[0] ?? '';
    for (const group of groups) {
      const block = dialog.match(new RegExp(`<section\\b[^>]*data-scope-block="${group}"[^>]*>[\\s\\S]*?<\\/section>`))?.[0] ?? '';
      assert.ok(block, `${id}: ${group} section`);
      assert.match(block, new RegExp(`aria-labelledby="${id}-${group}"`));
      assert.match(block, new RegExp(`<h3\\b[^>]*id="${id}-${group}"`));
      assert.match(block, group === 'delivery' ? /<p\b/ : /<ul\b/);
    }
  }
});

test('S8 supplied artwork replaces every placeholder with optimized WebP', async () => {
  const html = await page();
  for (const name of ['hero-3d', ...PLANS.map(([id]) => id)]) {
    const path = `/images/plans/${name}.webp`;
    assert.ok(html.includes(path), path);
    const buffer = await readFile(`public${path}`);
    assert.equal(buffer.toString('ascii', 8, 12), 'WEBP');
    assert.ok((await stat(`public${path}`)).size < 300000, `${name} optimized below 300 KB`);
  }
  assert.ok(!html.includes('/images/mockup/plan-'));
  assert.ok(!html.includes('/images/services/ecommerce-hero.webp'));
});

test('S7 compact footer keeps real contact data, never the mockup placeholders', async () => {
  const html = await page();
  const footers = [...html.matchAll(/<footer\b[\s\S]*?<\/footer>/g)].map(([footer]) => footer);
  assert.equal(footers.length, 1);
  assert.ok(!footers[0].includes('Lo que sigue,'), 'compact footer without the closing block');
  assert.ok(!footers[0].includes('data-talk-sphere'));
  assert.ok(footers[0].includes('href="/politica-de-datos"'));
  assert.ok(footers[0].includes('mailto:treessetcorp@gmail.com'));
  for (const wrong of ['contacto@treesset.dev', 'treesset.dev']) assert.ok(!html.includes(wrong), wrong);
});
