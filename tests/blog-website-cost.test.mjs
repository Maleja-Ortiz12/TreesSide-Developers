import test from 'node:test';
import assert from 'node:assert/strict';
import { WEBSITE_COST_POST as post } from '../src/data/blog/cuanto-cuesta-una-pagina-web.ts';

const blockTexts = (block) => ('items' in block ? block.items : [block.text]);

const allTexts = () => [
  post.title,
  post.metaTitle,
  post.description,
  post.summary,
  ...post.sections.flatMap((section) => [section.heading, ...section.blocks.flatMap(blockTexts)]),
  ...post.faq.flatMap((item) => [item.question, item.answer]),
  ...post.related.map((link) => link.label),
  post.cta.title,
  post.cta.text,
];

test('website cost article identity and metadata', () => {
  assert.equal(post.slug, 'cuanto-cuesta-una-pagina-web');
  assert.equal(post.datePublished, '2026-12-01');
  assert.ok(post.metaTitle.endsWith('| TreesSet Developers'), post.metaTitle);
  assert.ok(post.metaTitle.length <= 65, `metaTitle has ${post.metaTitle.length} chars`);
  assert.ok(post.description.length > 0 && post.description.length <= 160, `description has ${post.description.length} chars`);
  assert.notEqual(post.description, post.summary);
  assert.ok(post.title.length > 0 && post.summary.length > 0);
  assert.ok(Number.isInteger(post.readingMinutes) && post.readingMinutes > 0);
});

test('website cost article structure', () => {
  assert.ok(post.sections.length >= 5 && post.sections.length <= 7, `${post.sections.length} sections`);
  for (const section of post.sections) {
    assert.ok(section.heading.length > 0);
    assert.ok(section.blocks.length >= 1, `section "${section.heading}" has no blocks`);
  }
  assert.ok(post.faq.length >= 3 && post.faq.length <= 5, `${post.faq.length} faq entries`);
});

test('website cost article links and CTA', () => {
  const hrefs = post.related.map((link) => link.href);
  for (const required of ['/servicios/sitios-web', '/servicios/ecommerce', '/planes']) {
    assert.ok(hrefs.includes(required), `missing related ${required}`);
  }
  for (const href of hrefs) assert.ok(href.startsWith('/'), `${href} is not internal`);
  assert.equal(post.cta.servicio, 'sitios-web');
});

test('website cost article invents no prices and addresses the reader as tú', () => {
  const pricePatterns = [/\$\s?\d/, /\bCOP\b/, /\d{1,3}(\.\d{3})+/, /\bpesos\b/i, /\d+\s?%/, /\bmillones?\b/i];
  for (const text of allTexts()) {
    for (const pattern of pricePatterns) assert.doesNotMatch(text, pattern);
    assert.doesNotMatch(text, /\busted(es)?\b/i);
  }
});
