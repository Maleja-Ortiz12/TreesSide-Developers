import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { WEBSITE_COST_POST } from '../src/data/blog/cuanto-cuesta-una-pagina-web.ts';
import { BOOKING_SYSTEM_POST } from '../src/data/blog/sistema-de-reservas-y-citas-para-negocios.ts';
import { DIGITAL_MENU_POST } from '../src/data/blog/menu-digital-para-restaurantes.ts';

// Black-box: the sitemap only dates pages whose change date is actually known (the blog posts).
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const SITE = 'https://treesset.com';
const POSTS = [WEBSITE_COST_POST, BOOKING_SYSTEM_POST, DIGITAL_MENU_POST];

async function sitemapEntries() {
  const response = await fetch(new URL('/sitemap.xml', base), { signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200);
  const xml = await response.text();
  return new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => [
    entry.match(/<loc>([^<]+)<\/loc>/)?.[1],
    entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
  ]));
}

test('each blog article carries its publication date as lastmod, and /blog its newest article date', async () => {
  const entries = await sitemapEntries();
  for (const post of POSTS) {
    const url = `${SITE}/blog/${post.slug}`;
    assert.ok(entries.has(url), `${url} listed`);
    assert.ok(entries.get(url)?.startsWith(post.datePublished), `${url} lastmod ${entries.get(url)} starts with ${post.datePublished}`);
  }
  const newest = POSTS.map(post => post.datePublished).sort().at(-1);
  assert.ok(entries.get(`${SITE}/blog`)?.startsWith(newest), `/blog lastmod ${entries.get(`${SITE}/blog`)} starts with ${newest}`);
});

test('pages without a known change date have no lastmod', async () => {
  const entries = await sitemapEntries();
  const undated = [...entries].filter(([url]) => url !== `${SITE}/blog` && !url.startsWith(`${SITE}/blog/`));
  assert.ok(undated.length > 0);
  for (const [url, lastmod] of undated) assert.equal(lastmod, undefined, `${url} has no lastmod`);
});

test('sitemap.ts never stamps the build time as a change date', async () => {
  const source = await readFile(new URL('../src/app/sitemap.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(source, /new\s+Date\s*\(\s*\)/);
  assert.doesNotMatch(source, /Date\.now\s*\(/);
});
