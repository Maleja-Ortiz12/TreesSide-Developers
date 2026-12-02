import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const SITE = 'https://treesset.com';
const LINKEDIN = 'https://www.linkedin.com/company/147020737/';
const ROUTES = ['', '/servicios', '/proyectos', '/nosotros', '/equipo', '/contacto', '/politica-de-datos'];
async function get(path) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(60000) });
  assert.equal(response.status, 200, path);
  return response;
}

test('S4 sitemap.xml lists every public page on the real domain', async () => {
  const xml = await (await get('/sitemap.xml')).text();
  for (const route of ROUTES) assert.ok(xml.includes(`<loc>${SITE}${route}</loc>`), `sitemap ${route || '/'}`);
});

test('S4 robots.txt allows crawling and points to the sitemap', async () => {
  const robots = await (await get('/robots.txt')).text();
  assert.match(robots, /User-Agent: \*/i);
  assert.match(robots, /Allow: \//);
  assert.ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`));
});

test('S4 the home page publishes Organization structured data with the real contact and the LinkedIn company page', async () => {
  const html = await (await get('/')).text();
  const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(raw, 'JSON-LD script');
  const data = JSON.parse(raw);
  assert.equal(data['@context'], 'https://schema.org');
  assert.equal(data['@type'], 'Organization');
  assert.equal(data.name, 'TreesSet Developers');
  assert.equal(data.url, SITE);
  assert.equal(data.email, 'treessetcorp@gmail.com');
  assert.equal(data.telephone, '+57 305 717 3986');
  assert.equal(data.address.addressCountry, 'CO');
  assert.deepEqual(data.sameAs, [LINKEDIN]);
});

test('S4 every footer links the LinkedIn company page in a new tab', async () => {
  // Home and service pages use the closing footer; /casos and /equipo use the generic site footer.
  for (const route of ['/', '/servicios/logistica', '/casos', '/equipo']) {
    const footer = (await (await get(route)).text()).match(/<footer\b[\s\S]*?<\/footer>/)?.[0] || '';
    const link = footer.match(/<a\b[^>]*>[\s\S]*?<\/a>/g)?.find(anchor => anchor.includes(`href="${LINKEDIN}"`));
    assert.ok(link, `LinkedIn link in footer of ${route}`);
    assert.match(link, /target="_blank"/, route);
    assert.match(link, /rel="noopener noreferrer"/, route);
    assert.match(link, /LinkedIn/, route);
  }
});

test('S4 pages share a large Open Graph image served as PNG', async () => {
  const html = await (await get('/')).text();
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert.equal(image, `${SITE}/images/treesside-share.png`);
  assert.match(html, /<meta property="og:image:type" content="image\/png"/);
  assert.match(html, /<meta property="og:image:width" content="1200"/);
  assert.match(html, /<meta property="og:image:height" content="630"/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
  const png = await get(new URL(image).pathname);
  assert.equal(png.headers.get('content-type'), 'image/png');
  assert.ok((await png.arrayBuffer()).byteLength > 5000, 'non-trivial image');
});
