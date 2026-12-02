import test from 'node:test';
import assert from 'node:assert/strict';

// Black-box: on /proyectos every project's main image is described, and every empty alt is a marked decorative image.
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const decode = value => value?.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

async function projectsHtml() {
  const response = await fetch(new URL('/proyectos', base), { signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200);
  return response.text();
}

test('each catalog card image on /proyectos has an alt that names its project', async () => {
  const html = await projectsHtml();
  const cards = html.split(/(?=<div[^>]*\bdata-project=")/).slice(1);
  assert.ok(cards.length >= 10, `${cards.length} project cards`);
  for (const card of cards) {
    const id = card.match(/data-project="([^"]+)"/)[1];
    const title = decode(card.match(/<h3[^>]*class="[^"]*card-title[^"]*"[^>]*>([^<]+)<\/h3>/)?.[1]);
    assert.ok(title, `${id} has a title`);
    const image = card.match(/<div[^>]*data-project-laptop=""[\s\S]*?(<img\b[^>]*>)/)?.[1];
    assert.ok(image, `${id} has a main image`);
    assert.equal(decode(image.match(/\balt="([^"]*)"/)?.[1]), `Vista del proyecto ${title}`, `${id} alt`);
  }
});

test('every remaining empty alt on /proyectos is a marked decorative or duplicate image', async () => {
  const html = await projectsHtml();
  const empty = [...html.matchAll(/<img\b[^>]*>/g)].filter(([tag]) => /\salt=""/.test(tag));
  assert.ok(empty.length > 0);
  for (const { 0: tag, index } of empty) {
    const parent = html.slice(0, index).match(/<(a|button)\b[^>]*>$/)?.[0] ?? '';
    const decorative =
      /\saria-hidden="true"/.test(tag) // background art: hero tree, closing roots
      || (/\sdata-carousel-item=""/.test(parent) && /\saria-hidden="true"/.test(parent)) // infinite-carousel clones
      || /\saria-label="Vista previa del proyecto (anterior|siguiente)"/.test(parent); // spotlight thumbnail beside its visible title
    assert.ok(decorative, `undescribed image is not marked decorative: ${tag.slice(0, 160)} (parent ${parent.slice(0, 160)})`);
  }
});
