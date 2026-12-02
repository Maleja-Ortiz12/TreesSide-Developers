import test from 'node:test';
import assert from 'node:assert/strict';

// odd/tasks/blog-guides.md T3 (S5, S7): article "Sistema de reservas y citas".
const { BOOKING_SYSTEM_POST: post } = await import('../src/data/blog/sistema-de-reservas-y-citas-para-negocios.ts');

function allText(p) {
  const parts = [p.title, p.metaTitle, p.description, p.summary, p.cta.title, p.cta.text];
  for (const section of p.sections) {
    parts.push(section.heading);
    for (const block of section.blocks) {
      if ('text' in block) parts.push(block.text);
      if ('items' in block) parts.push(...block.items);
    }
  }
  for (const item of p.faq) parts.push(item.question, item.answer);
  for (const link of p.related) parts.push(link.label);
  return parts.join('\n');
}

test('booking article identity and SEO fields (S2, S5)', () => {
  assert.equal(post.slug, 'sistema-de-reservas-y-citas-para-negocios');
  assert.equal(post.datePublished, '2026-12-01');
  assert.ok(post.metaTitle.endsWith('| TreesSet Developers'), post.metaTitle);
  assert.ok(post.metaTitle.length <= 65, `metaTitle has ${post.metaTitle.length} chars`);
  assert.ok(post.description.length > 0 && post.description.length <= 160, `description has ${post.description.length} chars`);
  assert.ok(post.title.length > 0);
});

test('booking article structure: 5-7 sections with content and 3-5 FAQ entries', () => {
  assert.ok(post.sections.length >= 5 && post.sections.length <= 7, `${post.sections.length} sections`);
  for (const section of post.sections) {
    assert.ok(section.heading.length > 0);
    assert.ok(section.blocks.length >= 1, `section "${section.heading}" has no blocks`);
  }
  assert.ok(post.faq.length >= 3 && post.faq.length <= 5, `${post.faq.length} FAQ entries`);
});

test('booking article links to the reservations service and only internal routes (S3, S5)', () => {
  assert.ok(post.related.some((link) => link.href === '/servicios/reservas-y-citas'));
  for (const link of post.related) assert.ok(link.href.startsWith('/'), link.href);
  assert.equal(post.cta.servicio, 'reservas-y-citas');
});

test('booking article covers the three business types (S5)', () => {
  const text = allText(post).toLowerCase();
  for (const business of ['peluquería', 'consultorio', 'restaurante']) {
    assert.ok(text.includes(business), `missing ${business}`);
  }
});

test('booking article stays truthful and uses tú (S7)', () => {
  const text = allText(post);
  assert.doesNotMatch(text, /\$\s?\d/);
  assert.doesNotMatch(text, /\bCOP\b/);
  assert.doesNotMatch(text, /\bpesos\b/i);
  assert.doesNotMatch(text, /%/);
  assert.doesNotMatch(text, /\busted(es)?\b/i);
});
