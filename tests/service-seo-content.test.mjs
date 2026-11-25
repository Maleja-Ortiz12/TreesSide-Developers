import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// service-pages-seo S1-S5: richer, truthful content for restaurantes, ecommerce and sistemas-de-gestion.
// Production modules rendered without a server (same harness as services-without-plans.test.mjs).
function harness() {
  const cache = new Map();
  const jsx = (type, props) => ({ type, props });
  const react = { useState: initial => [initial, () => {}], useSyncExternalStore: (_, __, server) => server(), useEffect: () => {}, useRef: () => ({ current: null }), useId: () => 'id' };
  function load(target) {
    if (cache.has(target)) return cache.get(target).exports;
    const module = { exports: {} }; cache.set(target, module);
    const code = ts.transpileModule(readFileSync(target, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
    vm.runInNewContext(code, { module, exports: module.exports, window: {}, URL, URLSearchParams,
      require: spec => {
        if (spec === 'react') return { ...react, default: react };
        if (spec === 'react/jsx-runtime') return { jsx, jsxs: jsx, Fragment: 'Fragment' };
        if (spec === '@/components/SitePage') return { SitePage: 'SitePage' };
        if (spec === '@/components/home/HomeClosing') return { HomeClosing: 'HomeClosing' };
        if (spec === 'next/link' || spec === 'next/image') return { default: spec };
        if (spec === 'next/navigation') return { notFound: () => { throw Error('404'); } };
        if (spec === 'lucide-react') return new Proxy({}, { get: (_, name) => `icon:${String(name)}` });
        if (spec.endsWith('.css')) return { default: new Proxy({}, { get: (_, name) => String(name) }) };
        const base = spec.startsWith('@/') ? path.resolve('src', spec.slice(2)) : path.resolve(path.dirname(target), spec);
        const resolved = ['', '.ts', '.tsx', '/index.ts'].map(ext => base + ext).find(file => existsSync(file) && statSync(file).isFile());
        assert.ok(resolved, `module ${spec}`); return load(resolved);
      },
    });
    return module.exports;
  }
  return { load: file => load(path.resolve(file)) };
}
const expand = tree => {
  if (!tree || typeof tree !== 'object') return tree;
  if (Array.isArray(tree)) return tree.map(expand);
  if (typeof tree.type === 'function') return expand(tree.type(tree.props));
  return { ...tree, props: { ...tree.props, children: [tree.props?.children].flat(Infinity).map(expand) } };
};
const nodes = tree => !tree || typeof tree !== 'object' ? [] : Array.isArray(tree) ? tree.flatMap(nodes) : [tree, ...[tree.props?.children].flat(Infinity).flatMap(nodes)];
const text = tree => tree == null || typeof tree === 'boolean' ? '' : typeof tree !== 'object' ? String(tree) : Array.isArray(tree) ? tree.map(text).join('') : [tree.props?.children].flat(Infinity).map(text).join('');
const links = tree => nodes(tree).filter(node => node.type === 'next/link' || node.type === 'a');
const section = (tree, titleId) => nodes(tree).find(node => node.type === 'section' && node.props['aria-labelledby'] === titleId);

const h = harness();
const { SERVICE_CATEGORIES, LEGACY_SERVICE_CATEGORIES, serviceCategory } = h.load('src/data/serviceCategories/index.ts');
const ALL = [...SERVICE_CATEGORIES, ...LEGACY_SERVICE_CATEGORIES];
const VISIBLE = SERVICE_CATEGORIES.map(category => category.slug);
const render = async slug => expand(await h.load('src/app/servicios/[categoria]/page.tsx').default({ params: Promise.resolve({ categoria: slug }) }));
const SLUGS = ['restaurantes', 'ecommerce', 'sistemas-de-gestion'];

/** Every string written for this feature: metadata, the new optional fields, CTA and process copy. */
const newCopy = category => [
  category.metaTitle, category.metaDescription,
  category.audience?.title, category.audience?.lead, ...(category.audience?.items ?? []),
  category.problems?.title, category.problems?.lead, ...(category.problems?.items ?? []).flatMap(item => [item.title, item.text]),
  category.scopeFeatures?.title, category.scopeFeatures?.lead, ...(category.scopeFeatures?.items ?? []).flatMap(item => [item.title, item.text]),
  category.faq?.title, category.faq?.lead, ...(category.faq?.items ?? []).flatMap(item => [item.question, item.answer]),
  category.related?.title, category.related?.lead,
  category.cta.title, category.cta.text, category.cta.button,
  category.process.lead, ...category.process.steps.flatMap(step => [step.title, step.text]),
].filter(value => value !== undefined);
const PRICE = /\$|\bCOP\b|\bdesde\b|por cotizar/i;
const DURATION = /\b(semanas?|d[ií]as?|mes(es)?|plazos?)\b/i;
const TESTIMONIAL = /testimonio|reseña|calificaci|estrellas|★|\d+\s*%/i;
const LUPE_UNDELIVERED = /\bPOS\b|punto de venta|cocina|caja|inventario|pedido|comanda|mesero/i;
const planStrings = category => [
  ...category.plans.items.flatMap(plan => [plan.name, plan.summary, ...plan.scope, ...(plan.billing ? [plan.billing] : [])]),
  ...category.plans.notes, 'Implementación (pago único)',
];

test('S3 service metaTitles and metaDescriptions are unique across every category', () => {
  const titles = ALL.map(category => category.metaTitle), descriptions = ALL.map(category => category.metaDescription);
  assert.equal(new Set(titles).size, titles.length, 'unique metaTitles');
  assert.equal(new Set(descriptions).size, descriptions.length, 'unique metaDescriptions');
});

for (const slug of SLUGS) {
  const category = serviceCategory(slug);

  test(`S3 /servicios/${slug} has its own title and a natural 70-160 character description without plan names`, () => {
    assert.match(category.metaTitle, / \| TreesSet Developers$/);
    const length = [...category.metaDescription].length;
    assert.ok(length >= 70 && length <= 160, `description length ${length}`);
    for (const plan of category.plans.items) assert.ok(!category.metaDescription.includes(plan.name), `no plan name ${plan.name}`);
  });

  test(`S2 /servicios/${slug} explains audience, problems, features by scope, process and FAQ`, async () => {
    assert.ok(category.audience?.items.length >= 3, 'audience data');
    assert.ok(category.problems?.items.length >= 3, 'problems data');
    assert.ok(category.scopeFeatures?.items.length >= 4, 'features data');
    assert.match(category.scopeFeatures.lead, /alcance/i, 'features framed by the agreed scope');
    assert.ok(category.faq?.items.length >= 4 && category.faq.items.length <= 6, 'four to six FAQs');
    const tree = await render(slug);
    const audience = section(tree, 'audiencia-title'), problems = section(tree, 'problemas-title'), features = section(tree, 'alcance-title');
    assert.ok(audience && problems && features, 'audience, problems and features sections');
    for (const item of category.audience.items) assert.ok(text(audience).includes(item), item);
    for (const item of category.problems.items) assert.ok(text(problems).includes(item.title) && text(problems).includes(item.text), item.title);
    for (const item of category.scopeFeatures.items) assert.ok(text(features).includes(item.title) && text(features).includes(item.text), item.title);
    const process = section(tree, 'process-title');
    assert.ok(process && nodes(process).filter(node => node.type === 'li').length >= 4, 'process steps');
    assert.doesNotMatch(text(process), DURATION, 'process without durations');
    const faq = section(tree, 'preguntas-servicio-title');
    assert.ok(faq, 'FAQ section');
    const details = nodes(faq).filter(node => node.type === 'details');
    assert.equal(details.length, category.faq.items.length, 'one details per question');
    details.forEach((item, index) => {
      assert.equal(text(nodes(item).find(node => node.type === 'summary')).trim(), category.faq.items[index].question);
      assert.equal(text(nodes(item).find(node => node.type === 'p')).trim(), category.faq.items[index].answer);
    });
  });

  test(`S2 /servicios/${slug} FAQPage JSON-LD mirrors the visible questions and answers`, async () => {
    const tree = await render(slug);
    const schemas = nodes(tree).filter(node => node.type === 'script' && node.props.type === 'application/ld+json')
      .map(node => JSON.parse(node.props.dangerouslySetInnerHTML.__html)).filter(schema => schema['@type'] === 'FAQPage');
    assert.equal(schemas.length, 1, 'one FAQPage');
    const faq = section(tree, 'preguntas-servicio-title');
    const visible = nodes(faq).filter(node => node.type === 'details').map(item => ({
      '@type': 'Question',
      name: text(nodes(item).find(node => node.type === 'summary')).trim(),
      acceptedAnswer: { '@type': 'Answer', text: text(nodes(item).find(node => node.type === 'p')).trim() },
    }));
    assert.equal(schemas[0]['@context'], 'https://schema.org');
    assert.deepEqual(schemas[0].mainEntity, visible);
  });

  test(`S5 /servicios/${slug} links to related existing services by label and to a quote`, async () => {
    const slugs = [...(category.related?.slugs ?? [])]; // copied out of the vm realm for deepEqual
    assert.ok(slugs.length >= 2, 'related services');
    assert.equal(new Set(slugs).size, slugs.length, 'no duplicates');
    for (const related of slugs) assert.ok(VISIBLE.includes(related) && related !== slug, `existing related slug ${related}`);
    const tree = await render(slug);
    const block = section(tree, 'relacionados-title');
    assert.ok(block, 'related section');
    const related = links(block).filter(link => String(link.props.href).startsWith('/servicios/'));
    assert.deepEqual(related.map(link => link.props.href), slugs.map(item => `/servicios/${item}`));
    related.forEach((link, index) => assert.ok(text(link).includes(serviceCategory(slugs[index]).label), `label of ${slugs[index]}`));
    const quote = links(tree).filter(link => link.props.href === `/contacto?servicio=${slug}` && /cotiza/i.test(text(link)));
    assert.ok(quote.length >= 1, 'clear quote CTA to /contacto?servicio=<slug>');
  });

  test(`S4 /servicios/${slug} new copy invents no prices, durations, testimonials or plan content`, () => {
    const copy = newCopy(category);
    for (const value of copy) {
      assert.doesNotMatch(value, PRICE, `no price: ${value}`);
      assert.doesNotMatch(value, DURATION, `no duration: ${value}`);
      assert.doesNotMatch(value, TESTIMONIAL, `no testimonial: ${value}`);
      for (const plan of planStrings(category)) assert.ok(!value.includes(plan), `no plan text "${plan}" in: ${value}`);
    }
  });

  test(`S4 /servicios/${slug} keeps conceptual images labelled`, async () => {
    const tree = await render(slug);
    assert.ok(text(tree).includes('Vista conceptual'), 'visible "Vista conceptual" label');
    const images = nodes(tree).filter(node => node.type === 'next/image' && String(node.props.src).startsWith('/images/services/'));
    assert.ok(images.length >= 2, 'service illustrations');
    for (const image of images) if (image.props.alt) assert.match(image.props.alt, /^Vista conceptual/, image.props.src);
  });
}

test('S4 La Lupe appears only on restaurantes and only with delivered features', async () => {
  for (const slug of ['ecommerce', 'sistemas-de-gestion']) {
    assert.ok(!text(await render(slug)).includes('La Lupe'), `${slug}: no La Lupe`);
    assert.ok(!newCopy(serviceCategory(slug)).some(value => value.includes('La Lupe')), `${slug}: no La Lupe in data`);
  }
  const tree = await render('restaurantes');
  const block = section(tree, 'lupe-title');
  assert.ok(block, 'La Lupe block');
  const delivered = nodes(block).find(node => node.props?.['data-delivered'] !== undefined);
  assert.ok(delivered, 'delivered features list');
  const items = nodes(delivered).filter(node => node.type === 'li').map(text);
  assert.equal(items.length, 4);
  for (const [index, pattern] of [/presentación/i, /menú con precios/i, /platos destacados.*fotos reales/i, /catering.*WhatsApp/i].entries()) assert.match(items[index], pattern);
  for (const item of items) assert.doesNotMatch(item, LUPE_UNDELIVERED, item);
  const note = nodes(block).find(node => node.props?.['data-illustrative-note'] !== undefined);
  assert.ok(note, 'illustrative note');
  assert.match(text(note), /ilustrativ/i);
  assert.match(text(note), /punto de venta|POS/);
  assert.match(text(note), /cocina/);
  assert.match(text(note), /caja/);
  // Outside the illustrative note, nothing ties La Lupe to modules it does not have.
  const claims = nodes(tree).filter(node => ['p', 'li', 'h3', 'summary'].includes(node.type) && node !== note && !nodes(note).includes(node) && text(node).includes('La Lupe'));
  for (const claim of claims) assert.doesNotMatch(text(claim), LUPE_UNDELIVERED, text(claim));
  for (const item of serviceCategory('restaurantes').faq?.items ?? []) {
    if (`${item.question} ${item.answer}`.includes('La Lupe')) assert.doesNotMatch(item.answer, LUPE_UNDELIVERED, item.answer);
  }
});
