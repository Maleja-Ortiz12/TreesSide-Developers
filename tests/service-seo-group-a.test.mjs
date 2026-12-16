import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// service-pages-remaining T1 (S2-S4, S8-S11, S16-S20): commercial and SEO content of the generic pages datos-y-analitica,
// logistica, automatizacion, inteligencia-artificial and reservas-y-citas. Same harness as service-seo-content.test.mjs.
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
const clean = tree => text(tree).replace(/\s+/g, ' ').trim();
const links = tree => nodes(tree).filter(node => node.type === 'next/link' || node.type === 'a');
const sections = (tree, titleId) => nodes(tree).filter(node => node.type === 'section' && node.props['aria-labelledby'] === titleId);
const section = (tree, titleId) => sections(tree, titleId)[0];
const byType = (tree, type) => nodes(tree).filter(node => node.type === type);
const closing = tree => nodes(tree).find(node => node.type === 'section' && node.props['data-service-closing'] !== undefined);

const h = harness();
const { SERVICE_CATEGORIES, serviceCategory } = h.load('src/data/serviceCategories/index.ts');
const { CUSTOM_LAYOUTS } = h.load('src/components/services/layouts/index.ts');
const { FEATURED_PROJECTS } = h.load('src/data/content.ts');
const page = h.load('src/app/servicios/[categoria]/page.tsx');
const render = async slug => expand(await page.default({ params: Promise.resolve({ categoria: slug }) }));
const WA = 'https://wa.me/573057173986';
const SUFFIX = ' | TreesSet Developers';

// Per page: SEO title and description, H1, WhatsApp message (S19 template), related services (S20 differentiation),
// verified references (L2 provenance) and what the closing asks the client to share in order to quote (S3, S4, S8-S10).
const PAGES = {
  'datos-y-analitica': {
    title: 'Análisis de datos y reportes para empresas | TreesSet Developers',
    description: 'Organizamos tu información, conectamos fuentes de datos y creamos reportes y tableros con los indicadores que tu equipo necesita consultar.',
    h1: 'Tus datos, más claros. Tus decisiones, mejor informadas.',
    whatsapp: 'Hola, quiero cotizar una solución de datos y analítica. Mi negocio es ___ y necesito consultar ___.',
    related: ['sistemas-de-gestion', 'automatizacion', 'inteligencia-artificial'],
    references: ['equipo-dashboard-bi-superstore', 'equipo-eda-renta-ciudadana', 'equipo-analisis-de-ventas-de-cafeteria'],
    quote: [/dónde guardas tus datos/, /qué necesitas consultar/],
  },
  // logistica-service S2-S4: the updated mockup copy replaced the generic template (logistica-layout.test.mjs); SEO copy,
  // existing FAQ answers (three mockup questions, by data index), WhatsApp message, related links and the calculator disclosure stay.
  logistica: {
    title: 'Software de logística empresarial | TreesSet Developers',
    description: 'Desarrollamos herramientas para coordinar tareas, servicios, rutas, propiedades y equipos, con ubicación y seguimiento según el alcance acordado.',
    h1: 'Tu equipo en movimiento. Tu operación, conectada.',
    whatsapp: 'Hola, quiero cotizar una solución de logística. Mi negocio es ___, operamos en ___ y necesito coordinar ___.',
    related: ['sistemas-de-gestion', 'automatizacion', 'datos-y-analitica'],
    references: ['equipo-calculadora-de-contenedores'],
    quote: [/procesos/, /usuarios/, /zonas de trabajo/],
    faq: [['¿Puede registrar ubicación?', 0], ['¿Se pueden adjuntar fotos o firmas?', 1], ['¿Sirve para diferentes operaciones?', 2]],
    concept: /Interfaz ilustrativa · Datos de ejemplo/,
    ids: ['saber-title', 'funciones-title', 'flujo-title', 'carga-title', 'references-title', 'operaciones-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'],
  },
  automatizacion: {
    title: 'Automatización de procesos empresariales | TreesSet Developers',
    description: 'Automatizamos flujos y tareas repetitivas conectando las herramientas que ya usas. Revisamos accesos y APIs antes de proponer cada automatización.',
    h1: 'Automatización de procesos y tareas repetitivas',
    whatsapp: 'Hola, quiero cotizar una solución de automatización. Mi negocio es ___, usamos ___ y necesito automatizar ___.',
    related: ['inteligencia-artificial', 'sistemas-de-gestion', 'datos-y-analitica'],
    references: [],
    quote: [/flujo actual/, /aplicaciones/, /frecuencia/, /excepciones/],
  },
  'inteligencia-artificial': {
    title: 'Inteligencia artificial e integración de APIs | TreesSet Developers',
    description: 'Integramos asistentes con IA y APIs en tus sistemas a partir de casos de uso reales, con revisión humana donde haga falta. Cuéntanos qué necesitas.',
    h1: 'Inteligencia artificial e integración de APIs para tu negocio',
    whatsapp: 'Hola, quiero cotizar una solución de inteligencia artificial o integración de APIs. Mi negocio es ___ y necesito ___.',
    related: ['automatizacion', 'datos-y-analitica', 'sistemas-de-gestion'],
    references: ['equipo-api-de-tienda-asistente-ia'],
    quote: [/casos de uso/, /fuentes de información/, /sistemas involucrados/],
  },
  // reservas-service S2-S4: the updated mockup copy replaced the generic template (reservas-layout.test.mjs); SEO copy,
  // existing FAQ answers (three mockup questions, by data index), WhatsApp message, related links and the UptownHair disclosure stay.
  'reservas-y-citas': {
    title: 'Sistema de reservas y citas en línea | TreesSet Developers',
    description: 'Creamos agendas en línea con servicios, profesionales y disponibilidad para recibir solicitudes de reserva. Recordatorios y pagos, según el alcance.',
    h1: 'Que reservar sea fácil. Y organizarte también.',
    whatsapp: 'Hola, quiero cotizar una solución de reservas y citas. Mi negocio es ___, tenemos ___ profesionales y necesito ___.',
    related: ['sistemas-de-gestion', 'automatizacion'],
    references: ['equipo-uptownhair'],
    quote: [/servicios/, /profesionales/, /reglas de atención/],
    faq: [['¿Reserva directa o solicitud?', 0], ['¿Puedo gestionar varias sedes?', 1], ['¿Cómo se manejan cambios y cancelaciones?', 3]],
    concept: /Interfaz ilustrativa · Datos de ejemplo/,
    ids: ['clarity-title', 'flow-title', 'team-title', 'extend-title', 'references-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'],
  },
};
// Pages with their own mockup layout → the in-page anchor of their secondary hero action.
const ISOLATED = { 'datos-y-analitica': '#ejemplos', logistica: '#funciones', 'reservas-y-citas': '#como-funciona' };

const FORBIDDEN = [
  [/Plan (básico|medio|completo)/, 'plan badge'],
  [/\$\s?\d|\bCOP\b|por cotizar/i, 'price'],
  [/\d+\s*(semanas?|d[ií]as?|mes(es)?|horas?)\b/i, 'duration'],
  [/testimonio|reseña|calificaci|estrellas|★|\d+\s*%/i, 'testimonial or rating'],
  [/ilimitad|mantenimiento incluido|garantizad|primer lugar en Google/i, 'unconfirmed promise'],
  [/pago único|cuota recurrente/i, 'plan billing'],
];
// L2: first plan names that now live only on /planes; Luhos is employment experience, never logistics or client work.
const BANNED = ['Diagnóstico de datos', 'Herramienta puntual', 'Flujo puntual', 'API a medida', 'Agenda digital', 'Luhos'];

test('S20 every visible service page has a unique SEO title and description', () => {
  const titles = SERVICE_CATEGORIES.map(category => category.metaTitle);
  const descriptions = SERVICE_CATEGORIES.map(category => category.metaDescription);
  assert.equal(new Set(titles).size, titles.length, `duplicated titles: ${titles}`);
  assert.equal(new Set(descriptions).size, descriptions.length, 'duplicated descriptions');
});

test('S16 no FAQ question or answer is reused across the service pages', () => {
  const seen = new Map();
  for (const category of SERVICE_CATEGORIES) for (const { question, answer } of category.faq?.items ?? []) {
    for (const value of [question, answer]) {
      assert.ok(!seen.has(value), `"${value}" in ${category.slug} and ${seen.get(value)}`);
      seen.set(value, category.slug);
    }
  }
});

for (const [slug, copy] of Object.entries(PAGES)) {
  test(`S20 /servicios/${slug} has its own title and a 70-160 character description, mirrored in Open Graph and canonical`, async () => {
    const category = serviceCategory(slug);
    assert.equal(category.metaTitle, copy.title);
    assert.ok(category.metaTitle.endsWith(SUFFIX), 'brand suffix');
    assert.equal(category.metaDescription, copy.description);
    const length = [...category.metaDescription].length;
    assert.ok(length >= 70 && length <= 160, `description length ${length}`);
    const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: slug }) });
    assert.equal(meta.title, copy.title);
    assert.equal(meta.description, copy.description);
    assert.equal(meta.openGraph.title, copy.title);
    assert.equal(meta.openGraph.description, copy.description);
    assert.equal(meta.alternates.canonical, `/servicios/${slug}`);
    assert.equal(meta.keywords, undefined, 'no meta keywords');
    assert.equal(meta.robots, undefined, 'no noindex');
  });

  test(`S16 /servicios/${slug} uses the generic template with one specific H1 and one principal quote CTA`, async () => {
    if (ISOLATED[slug]) assert.ok(CUSTOM_LAYOUTS[slug], `isolated ${slug} layout`);
    else assert.equal(CUSTOM_LAYOUTS[slug], undefined, 'generic template');
    const tree = await render(slug);
    const h1 = byType(tree, 'h1');
    assert.equal(h1.length, 1, 'one h1');
    assert.equal(clean(h1[0]), copy.h1);
    const hero = byType(tree, 'header').find(node => nodes(node).includes(h1[0]));
    const primary = links(hero).filter(link => String(link.props.className).includes(ISOLATED[slug] ? 'primary' : 'btn-primary'));
    assert.equal(primary.length, 1, 'one principal hero button');
    assert.equal(primary[0].props.href, `/contacto?servicio=${slug}`);
    if (ISOLATED[slug]) assert.ok(links(hero).some(link => link.props.href === ISOLATED[slug]), 'in-page anchor');
    else assert.equal(links(hero).filter(link => String(link.props.className).includes('btn-secondary')).length, 0, 'no secondary hero button');
    const contact = links(tree).filter(link => String(link.props.href).startsWith('/contacto'));
    assert.equal(contact.length, 2, 'quote CTA in hero and closing');
    for (const link of contact) assert.equal(link.props.href, `/contacto?servicio=${slug}`);
    assert.equal(links(tree).filter(link => link.props.href === '/planes' && clean(link) === 'Ver planes').length, 1, 'single "Ver planes"');
  });

  test(`S2 S16 /servicios/${slug} follows the commercial order: audience, problems, development, process, FAQ, related, quote`, async () => {
    const tree = await render(slug), all = nodes(tree);
    if (slug === 'datos-y-analitica') {
      const ids = ['journey-title', 'questions-title', 'features-title', 'references-title', 'process-title', 'preguntas-servicio-title', 'quote-title'];
      const order = ids.map(id => { assert.equal(sections(tree, id).length, 1, id); return all.indexOf(section(tree, id)); });
      assert.deepEqual([...order].sort((a,b) => a-b), order);
      assert.equal(byType(section(tree, 'features-title'), 'li').length, 6);
      return;
    }
    if (copy.ids) {
      const order = copy.ids.map(id => { assert.equal(sections(tree, id).length, 1, id); return all.indexOf(section(tree, id)); });
      assert.deepEqual([...order].sort((a, b) => a - b), order, 'sections in mockup order');
      assert.equal(byType(tree, 'h2').filter(node => !clean(node)).length, 0, 'no empty headings');
      const steps = byType(byType(section(tree, 'process-title'), 'ol')[0], 'li');
      assert.ok(steps.length >= 3 && steps.length <= 5, `process steps ${steps.length}`);
      for (const step of steps) assert.ok(clean(byType(step, 'h3')[0]) && clean(byType(step, 'p')[0]), 'step title and text');
      return;
    }
    const ids = ['audiencia-title', 'problemas-title', 'desarrollo-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title'];
    for (const id of ids) assert.equal(sections(tree, id).length, 1, `one #${id}`);
    assert.equal(sections(tree, 'offers-title').length, 0, 'mockup offers replaced by scope features');
    const order = [...ids.map(id => section(tree, id)), closing(tree)].map(node => all.indexOf(node));
    assert.ok(order.every(index => index >= 0), 'every section rendered');
    assert.deepEqual([...order].sort((a, b) => a - b), order, 'sections in commercial order');
    assert.equal(byType(tree, 'h2').filter(node => !clean(node)).length, 0, 'no empty headings');

    const audience = section(tree, 'audiencia-title');
    assert.equal(clean(byType(audience, 'h2')[0]), '¿Para quién es?');
    assert.ok(clean(byType(audience, 'p')[0]).length > 60, 'audience text');
    const problems = byType(section(tree, 'problemas-title'), 'li').map(clean);
    assert.ok(problems.length >= 3 && problems.length <= 5, `problems ${problems.length}`);
    const develop = section(tree, 'desarrollo-title');
    const features = byType(develop, 'li').map(clean);
    assert.ok(features.length >= 4 && features.length <= 8, `features ${features.length}`);
    for (const feature of features) assert.match(feature, /^[^:]+: .+\.$/, `"Label: detail." ${feature}`);
    assert.equal(byType(develop, 'p').filter(node => node.props['data-scope-note'] !== undefined).length, 1, 'scope note');

    const process = section(tree, 'process-title');
    const steps = byType(byType(process, 'ol')[0], 'li');
    assert.ok(steps.length >= 3 && steps.length <= 5, `process steps ${steps.length}`);
    for (const step of steps) assert.ok(clean(byType(step, 'h3')[0]) && clean(byType(step, 'p')[0]), 'step title and text');
  });

  test(`S2 S16 /servicios/${slug} answers 3-5 own FAQs, mirrored once in FAQPage JSON-LD`, async () => {
    const tree = await render(slug);
    const details = byType(section(tree, 'preguntas-servicio-title'), 'details');
    const faq = details.map(item => [clean(byType(item, 'summary')[0]), clean(byType(item, 'p')[0])]);
    assert.ok(faq.length >= 3 && faq.length <= 5, `faq ${faq.length}`);
    // Data arrays come from the vm realm; copy them into this realm before deep comparisons.
    const items = serviceCategory(slug).faq.items;
    assert.deepEqual(faq, copy.faq ? copy.faq.map(([question, index]) => [question, items[index].answer]) : Array.from(items, ({ question, answer }) => [question, answer]));
    const schemas = nodes(tree).filter(node => node.type === 'script' && node.props.type === 'application/ld+json')
      .map(node => JSON.parse(node.props.dangerouslySetInnerHTML.__html)).filter(schema => schema['@type'] === 'FAQPage');
    assert.equal(schemas.length, 1, 'one FAQPage');
    assert.deepEqual(schemas[0], {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faq.map(([name, answer]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } })),
    });
  });

  test(`S20 /servicios/${slug} links contextually to existing related services`, async () => {
    const tree = await render(slug);
    const related = links(section(tree, 'relacionados-title')).filter(link => String(link.props.href).startsWith('/servicios/'));
    assert.deepEqual(related.map(link => link.props.href), copy.related.map(item => `/servicios/${item}`));
    assert.ok(!copy.related.includes(slug), 'no self link');
    related.forEach((link, index) => {
      const target = SERVICE_CATEGORIES.find(category => category.slug === copy.related[index]);
      assert.ok(target, `route /servicios/${copy.related[index]} exists`);
      assert.ok(clean(link).includes(target.label), `descriptive label ${target.label}`);
    });
  });

  test(`S2 S19 /servicios/${slug} closes with what to share to quote, the quote form and its own WhatsApp message`, async () => {
    const tree = await render(slug), end = closing(tree);
    assert.ok(end, 'closing section');
    const asks = byType(end, 'p').map(clean).join(' ');
    for (const pattern of copy.quote) assert.match(asks, pattern);
    const button = links(end).find(link => link.props.href === `/contacto?servicio=${slug}`);
    assert.ok(button && String(button.props.className).includes(ISOLATED[slug] ? 'primary' : 'btn-primary'), 'closing quote button');
    const whatsapp = links(tree).filter(link => String(link.props.href).startsWith('https://wa.me/'));
    assert.equal(whatsapp.length, 1, 'one WhatsApp link');
    assert.ok(nodes(end).includes(whatsapp[0]), 'WhatsApp in the closing');
    assert.equal(whatsapp[0].props.href, `${WA}?text=${encodeURIComponent(copy.whatsapp)}`);
    const url = new URL(whatsapp[0].props.href);
    assert.equal(`${url.origin}${url.pathname}`, WA);
    assert.equal(url.searchParams.get('text'), copy.whatsapp);
    assert.match(copy.whatsapp, /^Hola, quiero cotizar una solución de [^.]+\. Mi negocio es ___.* ___\.$/);
    assert.match(whatsapp[0].props.rel, /noopener/);
  });

  test(`S16 S17 /servicios/${slug} invents no prices, plazos, plan names or client work and labels conceptual images`, async () => {
    const tree = await render(slug), body = clean(tree);
    for (const [pattern, what] of FORBIDDEN) assert.doesNotMatch(body, pattern, `no ${what}`);
    for (const banned of BANNED) assert.ok(!body.includes(banned), `no "${banned}"`);
    assert.match(body, copy.concept ?? /Vista conceptual/, 'visible conceptual notice');
    const block = section(tree, 'references-title');
    assert.deepEqual([...(serviceCategory(slug).references?.projectIds ?? [])], copy.references);
    if (copy.references.length) {
      assert.ok(block, 'references block');
      for (const id of copy.references) assert.ok(FEATURED_PROJECTS.some(project => project.id === id && !project.experience), `${id} is an own project`);
      // The reservas mockup names its single reference in the block heading and keeps the data disclosure as its own paragraph.
      if (copy.ids) for (const id of copy.references) assert.ok(clean(byType(block, 'h2')[0]).includes(FEATURED_PROJECTS.find(project => project.id === id).title), `${id} rendered`);
      else assert.equal(byType(block, 'h3').length, copy.references.length, 'every reference rendered');
      const lead = copy.ids ? byType(block, 'p').map(clean).find(value => value === serviceCategory(slug).references.lead) : clean(byType(block, 'p')[0]);
      assert.match(lead, /personal/, 'honest provenance');
      assert.match(lead, /no (es|son) (un )?(proyecto|trabajo)s? (para|de) clientes/i, 'not client work');
    } else assert.equal(block, undefined, 'no references without a verified project');
    const allowed = FEATURED_PROJECTS.filter(project => copy.references.includes(project.id)).map(project => project.image);
    for (const image of byType(tree, 'next/image')) {
      const src = String(image.props.src);
      if (src.startsWith('/images/services/')) assert.ok(image.props.alt === '' || /^Vista conceptual/.test(image.props.alt), `${src} alt`);
      else assert.ok(allowed.includes(src), `only referenced project images: ${src}`);
    }
  });
}
