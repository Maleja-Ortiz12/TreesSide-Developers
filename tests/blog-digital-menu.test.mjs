import test from 'node:test';
import assert from 'node:assert/strict';
import { DIGITAL_MENU_POST as post } from '../src/data/blog/menu-digital-para-restaurantes.ts';

const allText = () => [
  post.title, post.metaTitle, post.description, post.summary,
  ...post.sections.flatMap(section => [section.heading, ...section.blocks.flatMap(block => ('items' in block ? block.items : [block.text]))]),
  ...post.faq.flatMap(item => [item.question, item.answer]),
  ...post.related.map(link => link.label),
  post.cta.title, post.cta.text,
].join('\n');

test('digital menu article has its slug, date and service CTA', () => {
  assert.equal(post.slug, 'menu-digital-para-restaurantes');
  assert.equal(post.datePublished, '2026-12-01');
  assert.equal(post.cta.servicio, 'restaurantes');
});

test('digital menu article metadata fits SEO limits', () => {
  assert.ok(post.metaTitle.endsWith('| TreesSet Developers'), post.metaTitle);
  assert.ok(post.metaTitle.length <= 65, `metaTitle has ${post.metaTitle.length} chars`);
  assert.ok(post.description.length <= 160, `description has ${post.description.length} chars`);
  assert.ok(post.title.trim().length > 0);
});

test('digital menu article has 5-7 sections with content and 3-5 FAQ entries', () => {
  assert.ok(post.sections.length >= 5 && post.sections.length <= 7, `${post.sections.length} sections`);
  for (const section of post.sections) assert.ok(section.blocks.length >= 1, section.heading);
  assert.ok(post.faq.length >= 3 && post.faq.length <= 5, `${post.faq.length} FAQ entries`);
});

test('digital menu article links only internal routes, including the service and La Lupe case', () => {
  const hrefs = post.related.map(link => link.href);
  assert.ok(hrefs.includes('/servicios/restaurantes'));
  assert.ok(hrefs.includes('/casos/la-lupe'));
  for (const href of hrefs) assert.ok(href.startsWith('/'), href);
});

test('digital menu article cites La Lupe and invents no prices, figures or formal address', () => {
  const text = allText();
  assert.match(text, /La Lupe/);
  assert.doesNotMatch(text, /\$\s?\d/);
  assert.doesNotMatch(text, /\bCOP\b/);
  assert.doesNotMatch(text, /\bpesos\b/i);
  assert.doesNotMatch(text, /%/);
  assert.doesNotMatch(text, /usted/i);
});
