import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { WEBSITE_COST_POST } from '../src/data/blog/cuanto-cuesta-una-pagina-web.ts';
import { BOOKING_SYSTEM_POST } from '../src/data/blog/sistema-de-reservas-y-citas-para-negocios.ts';
import { DIGITAL_MENU_POST } from '../src/data/blog/menu-digital-para-restaurantes.ts';

// odd/tasks/blog-guides.md S1-S3: black-box checks of the /blog section against a running server.
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const SITE = 'https://treesset.com';
const POSTS = [WEBSITE_COST_POST, BOOKING_SYSTEM_POST, DIGITAL_MENU_POST];

async function get(path) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(30000) });
  return { status: response.status, html: await response.text() };
}
async function page(path) {
  const { status, html } = await get(path);
  assert.equal(status, 200, path);
  return html;
}
const decode = value => value?.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const meta = (html, attr, name) => decode(html.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`))?.[1]);
const title = html => decode(html.match(/<title>([^<]*)<\/title>/)?.[1]);
const h1s = html => [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(([, inner]) => decode(inner.replace(/<[^>]+>/g, '')));
const jsonLd = html => [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
const footers = html => [...html.matchAll(/<footer[\s\S]*?<\/footer>/g)].map(([footer]) => footer).join('\n');

test('S1 S2 /blog index has one h1, its own SEO metadata and a link to every article', async () => {
  const html = await page('/blog');
  assert.equal(h1s(html).length, 1, 'one h1');
  assert.match(title(html), /\| TreesSet Developers$/);
  const description = meta(html, 'name', 'description');
  assert.ok(description && description.length <= 160, `description has ${description?.length} chars`);
  assert.match(html, /<link rel="canonical" href="https:\/\/treesset\.com\/blog"/);
  assert.equal(meta(html, 'property', 'og:url'), `${SITE}/blog`);
  assert.doesNotMatch(html, /noindex/);
  assert.match(html, /<span class="kicker">BLOG<\/span>/);
  for (const post of POSTS) {
    assert.match(html, new RegExp(`href="/blog/${post.slug}"`), `links ${post.slug}`);
    assert.ok(decode(html).includes(post.title), `shows the title of ${post.slug}`);
  }
  assert.match(html, /1 de diciembre de 2026/, 'date in Spanish');
});

test('S1 S2 each article renders with its title, unique metadata and article Open Graph', async () => {
  const descriptions = new Set([meta(await page('/blog'), 'name', 'description')]);
  for (const post of POSTS) {
    const path = `/blog/${post.slug}`;
    const html = await page(path);
    assert.deepEqual(h1s(html), [post.title], `${path} single h1 is the title`);
    assert.equal(title(html), post.metaTitle, `${path} title`);
    const description = meta(html, 'name', 'description');
    assert.equal(description, post.description, `${path} description`);
    assert.ok(description.length <= 160, `${path} description length`);
    assert.ok(!descriptions.has(description), `${path} description is unique`);
    descriptions.add(description);
    assert.match(html, new RegExp(`<link rel="canonical" href="${SITE}${path}"`), `${path} canonical`);
    assert.equal(meta(html, 'property', 'og:url'), `${SITE}${path}`, `${path} og:url`);
    assert.equal(meta(html, 'property', 'og:type'), 'article', `${path} og:type`);
    assert.equal(meta(html, 'property', 'og:title'), post.metaTitle, `${path} og:title`);
    assert.match(meta(html, 'property', 'article:published_time') ?? '', new RegExp(`^${post.datePublished}`), `${path} published time`);
    assert.doesNotMatch(html, /noindex/, `${path} indexable`);
    assert.ok(decode(html).includes(post.summary), `${path} lead`);
    for (const section of post.sections) assert.ok(decode(html).includes(`>${section.heading}</h2>`), `${path} h2 ${section.heading}`);
    assert.match(html, /<h2[^>]*>Preguntas frecuentes<\/h2>/, `${path} FAQ heading`);
    assert.match(html, /<h2[^>]*>Sigue leyendo<\/h2>/, `${path} related heading`);
    assert.match(html, /href="\/blog"/, `${path} back link`);
  }
});

test('S2 each article publishes BlogPosting and an FAQPage that mirrors the visible FAQ', async () => {
  for (const post of POSTS) {
    const path = `/blog/${post.slug}`;
    const html = await page(path);
    const schemas = jsonLd(html);
    const postings = schemas.filter(item => item['@type'] === 'BlogPosting');
    assert.equal(postings.length, 1, `${path} one BlogPosting`);
    const [posting] = postings;
    assert.equal(posting.headline, post.title);
    assert.equal(posting.description, post.description);
    assert.equal(posting.datePublished, post.datePublished);
    assert.equal(posting.dateModified, undefined, `${path} no modification date without a source`);
    assert.equal(posting.inLanguage, 'es-CO');
    for (const role of ['author', 'publisher']) {
      assert.equal(posting[role]['@type'], 'Organization', `${path} ${role} type`);
      assert.equal(posting[role].name, 'TreesSet Developers', `${path} ${role} name`);
      assert.equal(posting[role].url, SITE, `${path} ${role} url`);
    }
    assert.match(JSON.stringify(posting.publisher.logo), /treesside-logo/, `${path} publisher logo`);
    assert.equal(posting.mainEntityOfPage?.['@id'] ?? posting.mainEntityOfPage, `${SITE}${path}`, `${path} mainEntityOfPage`);
    assert.match(JSON.stringify(posting.image), /treesside-share\.png/, `${path} image`);

    const faqs = schemas.filter(item => item['@type'] === 'FAQPage');
    assert.equal(faqs.length, 1, `${path} one FAQPage`);
    const visible = [...html.matchAll(/data-blog-faq=""/g)].length;
    assert.equal(visible, post.faq.length, `${path} visible FAQ entries`);
    assert.deepEqual(faqs[0].mainEntity.map(entry => entry.name), post.faq.map(entry => entry.question), `${path} FAQ questions`);
    assert.deepEqual(faqs[0].mainEntity.map(entry => entry.acceptedAnswer.text), post.faq.map(entry => entry.answer), `${path} FAQ answers`);
    for (const { question } of post.faq) assert.ok(decode(html).includes(question), `${path} shows "${question}"`);
  }
});

test('S3 each article links its related pages, the contact form and WhatsApp with the service context', async () => {
  for (const post of POSTS) {
    const path = `/blog/${post.slug}`;
    const html = await page(path);
    for (const link of post.related) {
      assert.match(html, new RegExp(`href="${link.href}"`), `${path} links ${link.href}`);
      assert.equal((await get(link.href)).status, 200, `${path} related ${link.href} exists`);
    }
    assert.match(html, new RegExp(`href="/contacto\\?servicio=${post.cta.servicio}"`), `${path} contact CTA`);
    const whatsapp = html.match(/href="(https:\/\/wa\.me\/[^"]+)"/g)?.map(match => decode(match.slice(6, -1))) ?? [];
    assert.ok(whatsapp.some(url => /Consulta sobre/.test(new URL(url).searchParams.get('text') ?? '')), `${path} WhatsApp CTA with service context`);
    assert.ok(decode(html).includes(post.cta.title), `${path} CTA title`);
  }
});

test('S1 unknown articles answer 404 without canonicalizing', async () => {
  const { status, html } = await get('/blog/no-existe');
  assert.equal(status, 404);
  assert.doesNotMatch(html, /<link rel="canonical"/);
});

test('S2 the sitemap lists the blog index and every article', async () => {
  const sitemap = await page('/sitemap.xml');
  assert.match(sitemap, /<loc>https:\/\/treesset\.com\/blog<\/loc>/);
  for (const post of POSTS) assert.ok(sitemap.includes(`<loc>${SITE}/blog/${post.slug}</loc>`), post.slug);
});

test('S3 both footers link the blog', async () => {
  for (const path of ['/', '/servicios/logistica', '/blog', `/blog/${POSTS[0].slug}`]) {
    assert.match(footers(await page(path)), /href="\/blog"/, `${path} footer links /blog`);
  }
});

test('S3 the side rail and the mobile menu link the blog, active on the blog and its articles', async () => {
  // The rail <nav> contains the nested services submenu <nav>, so select the rail link by its class instead.
  const blogLink = html => html.match(/<a[^>]*class="[^"]*rail-link[^"]*"[^>]*href="\/blog"[^>]*>[\s\S]*?<\/a>/)?.[0] ?? '';
  const home = blogLink(await page('/'));
  assert.match(home, />Blog</, 'rail link labelled Blog');
  assert.doesNotMatch(home, /is-active/, 'inactive outside the blog');
  const index = blogLink(await page('/blog'));
  assert.match(index, /aria-current="page"/);
  assert.match(index, /is-active/);
  const article = blogLink(await page(`/blog/${POSTS[0].slug}`));
  assert.match(article, /is-active/, 'highlighted on an article');
  assert.doesNotMatch(article, /aria-current/, 'aria-current only on the exact page');
  const source = await readFile('src/components/Navbar.tsx', 'utf8');
  assert.match(source.match(/export const NAV_LINKS = \[[\s\S]*?\];/)?.[0] ?? '', /\{ label: 'Blog', href: '\/blog' \}/, 'mobile menu lists Blog');
});
