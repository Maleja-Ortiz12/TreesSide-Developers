import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// service-pages-remaining T3 (S2, S5-S7, S16-S20): streaming, redes-sociales and videojuegos keep their custom layouts
// and host the shared commercial sections. Production modules rendered without a server (harness of service-seo-content.test.mjs).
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
// Data loaded in the vm context: copy into this realm before deep comparisons.
const own = value => JSON.parse(JSON.stringify(value));

const h = harness();
const { SERVICE_CATEGORIES, serviceCategory } = h.load('src/data/serviceCategories/index.ts');
const { CUSTOM_LAYOUTS } = h.load('src/components/services/layouts/index.ts');
const { FEATURED_PROJECTS } = h.load('src/data/content.ts');
const { CASE_STUDIES } = h.load('src/data/cases.ts');
const page = h.load('src/app/servicios/[categoria]/page.tsx');
const render = async slug => expand(await page.default({ params: Promise.resolve({ categoria: slug }) }));
const WA = 'https://wa.me/573057173986';
const waHref = message => `${WA}?text=${encodeURIComponent(message)}`;
const closing = tree => nodes(tree).filter(node => node.type === 'section' && node.props['data-service-closing'] !== undefined);

const PAGES = {
  streaming: {
    title: 'Webs y plataformas de streaming | TreesSet Developers',
    description: 'Creamos webs con el reproductor de tu proveedor y plataformas de streaming a medida para emisoras, audio y video. Cuéntanos qué transmites y cómo.',
    h1: 'Tu contenido merece un lugar propio.',
    processId: 'proceso-title',
    button: 'Cotizar mi proyecto de streaming',
    whatsapp: 'Hola, quiero cotizar una solución de streaming. Mi proyecto es ___, transmito con ___ y necesito ___.',
    related: ['sitios-web', 'infraestructura'],
    references: ['equipo-emisoras-latinas', 'equipo-radio-navidad'],
    art: ['hero', 'portal'].map(name => `/images/services/streaming/${name}.webp`),
    // S5: web with an existing provider's player vs a custom platform; what to send; external costs.
    must: [/Web con reproductor integrado/, /Plataforma personalizada/, /tipo de contenido/, /proveedor/, /audiencia/, /acceso/, /costos externos/],
  },
  'redes-sociales': {
    title: 'Redes sociales, marketing y marca | TreesSet Developers',
    description: 'Gestión de redes sociales, marketing digital, fotografía e identidad de marca para tu negocio, con alcance, producción y pauta definidos por separado.',
    h1: 'Haz que tu marca se reconozca. Y tenga algo que decir.',
    processId: 'proceso-title',
    button: 'Quiero una propuesta',
    whatsapp: 'Hola, quiero cotizar un servicio de redes sociales y marca. Mi negocio es ___ y necesito ___.',
    related: ['sitios-web', 'ecommerce'],
    references: [],
    art: [1,2,3,4,5].map(n => `/images/services/redes-sociales/redessociales-${n}.webp`),
    // S6: confirmed offers only; objectives, channels and materials; fees vs production vs ad budget; no guarantees.
    must: [/Gestión de redes/, /Marketing digital/, /Fotografía y contenido/, /Identidad de marca/, /Diseño de piezas/,
      /objetivos/, /canales/, /materiales/, /Honorarios:/, /Producción:/, /Presupuesto publicitario:/, /No prometemos/],
  },
  videojuegos: {
    title: 'Desarrollo de videojuegos y prototipos | TreesSet Developers',
    description: 'Desarrollamos prototipos jugables, versiones iniciales y videojuegos a medida. Cuéntanos el género, la plataforma y las mecánicas de tu idea.',
    h1: 'De una idea a una experiencia que se juega.',
    processId: 'process-title',
    button: 'Cotizar mi videojuego',
    whatsapp: 'Hola, quiero cotizar el desarrollo de un videojuego. Mi idea es ___ y necesito ___.',
    related: [],
    references: ['equipo-atherium-3d-game', 'equipo-dimension-shift'],
    art: ['nuevo-hero', 'nuevo-editor', 'nuevo-mundo', 'nuevo-cristal', 'nuevo-salto', 'nuevo-web', 'nuevo-graybox', 'nuevo-puzzle', 'nuevo-prototipo', 'nuevo-inicial', 'nuevo-completo', 'nuevo-ruinas'].map(art => `/images/services/videojuegos/${art}.webp`),
    // S7: prototype vs initial version vs complete game; what to send; no publication/monetisation promises.
    must: [/Prototipo jugable/, /Versión inicial/, /Juego completo/, /género/, /plataforma/, /mecánicas/, /dirección artística/, /recursos/, /no prometemos/i],
  },
};

const FORBIDDEN = [
  [/Plan (básico|medio|completo)/, 'plan badge'],
  [/\$\s?\d|\bCOP\b|por cotizar/i, 'price'],
  [/\d+\s*(semanas?|d[ií]as?|mes(es)?|horas?)\b/i, 'duration'],
  [/testimonio|reseña|calificaci|estrellas|★|\d+\s*%/i, 'testimonial or rating'],
  [/ilimitad|mantenimiento incluido|garantizad|primer lugar en Google/i, 'unconfirmed promise'],
  [/pago único|cuota recurrente/i, 'plan billing'],
  [/15\.000|miles de|visitas diarias|24\/7/, 'unverified project figures'],
  [/aseguramos (seguidores|ventas|resultados)|éxito comercial asegurado/i, 'result promise'],
];

test('T3 the three pages keep their custom layouts', () => {
  for (const slug of Object.keys(PAGES)) assert.ok(CUSTOM_LAYOUTS[slug], `${slug} custom layout`);
});

for (const [slug, copy] of Object.entries(PAGES)) {
  test(`S20 /servicios/${slug} has a unique title and a unique 70-160 char description mirrored in Open Graph and canonical`, async () => {
    const category = serviceCategory(slug);
    assert.equal(category.metaTitle, copy.title);
    assert.match(category.metaTitle, /\| TreesSet Developers$/);
    assert.equal(category.metaDescription, copy.description);
    assert.ok(copy.description.length >= 70 && copy.description.length <= 160, `description length ${copy.description.length}`);
    for (const other of SERVICE_CATEGORIES.filter(item => item.slug !== slug)) {
      assert.notEqual(other.metaTitle, category.metaTitle, `title shared with ${other.slug}`);
      assert.notEqual(other.metaDescription, category.metaDescription, `description shared with ${other.slug}`);
    }
    const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: slug }) });
    assert.equal(meta.title, copy.title);
    assert.equal(meta.description, copy.description);
    assert.equal(meta.openGraph.title, copy.title);
    assert.equal(meta.openGraph.description, copy.description);
    assert.equal(meta.openGraph.url, `/servicios/${slug}`);
    assert.equal(meta.alternates.canonical, `/servicios/${slug}`);
    assert.equal(meta.keywords, undefined, 'no meta keywords');
    assert.equal(meta.robots, undefined, 'no noindex');
  });

  test(`S16 /servicios/${slug} has one specific H1 with its presentation in the hero`, async () => {
    const tree = await render(slug), category = serviceCategory(slug);
    const h1 = byType(tree, 'h1');
    assert.equal(h1.length, 1, 'one h1');
    assert.equal(clean(h1[0]), copy.h1);
    const hero = byType(tree, 'header').find(node => nodes(node).includes(h1[0]));
    assert.ok(hero, 'hero header');
    assert.ok(byType(hero, 'p').some(node => clean(node) === (slug === 'streaming' ? 'Integramos tu señal o desarrollamos una plataforma para disfrutar audio y video, en vivo o bajo demanda.' : slug === 'videojuegos' ? 'Creamos prototipos, versiones iniciales y videojuegos con mecánicas y alcance definidos contigo.' : category.hero.lead)), 'presentation in the hero');
  });

  test(`S2 S16 /servicios/${slug} shows audience, problems, development with note, process, FAQ and closing in order`, async () => {
    const tree = await render(slug), all = nodes(tree), category = serviceCategory(slug);
    if (slug === 'streaming') {
      const ids = ['facil-title','opciones-title','experiencia-title','estudio-title','alcances-title','referencias-title',copy.processId,'preguntas-servicio-title'];
      const order = ids.map(id => all.indexOf(section(tree,id)));
      assert.ok(order.every(i=>i>=0)); assert.deepEqual([...order].sort((a,b)=>a-b),order);
      assert.equal(closing(tree).length,1);
      for(const pattern of copy.must) assert.match(clean(tree),pattern);
      assert.deepEqual(byType(section(tree,copy.processId),'h3').map(clean),own(category.process.steps.map(s=>s.title)));
      return;
    }
    if (slug === 'videojuegos') {
      const ids=['stages-title','offers-title','mechanics-title','exploration-title','referencias-title',copy.processId,'preguntas-servicio-title'];
      const order=ids.map(id=>all.indexOf(section(tree,id)));
      assert.ok(order.every(i=>i>=0));assert.deepEqual([...order].sort((a,b)=>a-b),order);
      assert.equal(closing(tree).length,1);for(const pattern of copy.must)assert.match(clean(tree),pattern);
      assert.ok(clean(tree).includes(category.scopeFeatures.note));
      assert.deepEqual(byType(section(tree,copy.processId),'h3').map(clean),own(category.process.steps.map(s=>s.title)));
      return;
    }
    if (slug === 'redes-sociales') {
      const ids = ['touchpoints-title', 'capabilities-title', 'gallery-title', 'desarrollo-title', copy.processId, 'preguntas-servicio-title'];
      const order = ids.map(id => all.indexOf(section(tree,id)));
      assert.ok(order.every(i => i >= 0));
      assert.deepEqual([...order].sort((a,b)=>a-b),order);
      assert.equal(closing(tree).length,1);
      assert.ok(clean(tree).includes(category.audience.text));
      for (const item of [...category.problems.items, ...category.scopeFeatures.items, category.scopeFeatures.note]) assert.ok(clean(tree).includes(item), item);
      for (const pattern of copy.must) assert.match(clean(tree),pattern);
      assert.deepEqual(byType(section(tree,copy.processId),'h3').map(clean), own(category.process.steps.map(s=>s.title)));
      return;
    }
    const ids = ['audiencia-title', 'problemas-title', 'desarrollo-title', copy.processId, 'preguntas-servicio-title'];
    for (const id of ids) assert.equal(sections(tree, id).length, 1, `one #${id}`);
    assert.equal(closing(tree).length, 1, 'one quote closing');
    const order = [...ids.map(id => section(tree, id)), closing(tree)[0]].map(node => all.indexOf(node));
    assert.deepEqual([...order].sort((a, b) => a - b), order, 'commercial order');

    assert.ok(byType(section(tree, 'audiencia-title'), 'p').some(node => clean(node) === category.audience.text), 'audience');
    const problems = byType(section(tree, 'problemas-title'), 'li').map(clean);
    assert.deepEqual(problems, own(category.problems.items));
    assert.ok(problems.length >= 3 && problems.length <= 5, 'concrete problems');
    const develop = section(tree, 'desarrollo-title');
    assert.deepEqual(byType(develop, 'li').map(clean), own(category.scopeFeatures.items));
    assert.ok(category.scopeFeatures.items.every(item => item.includes(': ')), 'items written as "Label: detail."');
    assert.deepEqual(byType(develop, 'p').filter(node => node.props['data-scope-note'] !== undefined).map(clean), [category.scopeFeatures.note]);
    const steps = byType(byType(section(tree, copy.processId), 'ol')[0], 'li').map(item => clean(byType(item, 'h3')[0]));
    assert.deepEqual(steps, own(category.process.steps.map(step => step.title)));
    assert.ok(steps.length >= 3, 'process steps');

    const body = clean(tree);
    for (const pattern of copy.must) assert.match(body, pattern);
  });

  test(`S16 S20 /servicios/${slug} answers 3-5 own FAQs mirrored once in FAQPage JSON-LD`, async () => {
    const tree = await render(slug), category = serviceCategory(slug);
    const faq = slug === 'streaming' ? ['¿Puedo usar mi proveedor actual?','¿Puedo reservar contenido para usuarios registrados?','¿Qué costos externos debo considerar?'].map((q,i)=>[q, category.faq.items[[0,2,3][i]].answer]) : slug === 'videojuegos' ? ['¿Por qué empezar con un prototipo?','¿Qué plataformas podemos evaluar?','¿Qué pasa con el arte y la música?'].map((q,i)=>[q,i===1 ? category.scopeFeatures.items.find(s=>s.startsWith('Plataforma:'))+' '+category.faq.items[1].answer : category.faq.items[i].answer]) : own(category.faq.items.map(({ question, answer }) => [question, answer]));
    assert.ok(faq.length >= 3 && faq.length <= 5, `${faq.length} FAQs`);
    const details = byType(section(tree, 'preguntas-servicio-title'), 'details');
    assert.deepEqual(details.map(item => [clean(byType(item, 'summary')[0]), clean(byType(item, 'p')[0])]), faq);
    for (const other of SERVICE_CATEGORIES.filter(item => item.slug !== slug && item.faq)) {
      for (const { question, answer } of other.faq.items) {
        assert.ok(!faq.some(([q, a]) => q === question || a === answer), `FAQ reused from ${other.slug}: ${question}`);
      }
    }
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
    related.forEach((link, index) => {
      const target = SERVICE_CATEGORIES.find(category => category.slug === copy.related[index]);
      assert.ok(target && target.slug !== slug, `route /servicios/${copy.related[index]} exists`);
      assert.ok(clean(link).includes(slug === 'streaming' && target.slug === 'sitios-web' ? 'Webs corporativas' : target.label), `descriptive label ${target.label}`);
    });
  });

  test(`S19 /servicios/${slug} closes with the quote CTA and its own encoded WhatsApp message`, async () => {
    const tree = await render(slug), category = serviceCategory(slug);
    const end = closing(tree)[0];
    assert.equal(clean(byType(end, 'h2')[0]), slug === 'videojuegos' ? 'Definamos el alcance de tu juego.' : category.cta.title);
    assert.ok(byType(end, 'p').some(node => clean(node) === category.cta.text), 'what we need to quote');
    const quote = links(end).filter(link => link.props.href === `/contacto?servicio=${slug}`);
    assert.equal(quote.length, 1, 'one quote link');
    assert.equal(clean(quote[0]), copy.button);
    for (const link of links(tree).filter(link => String(link.props.href).startsWith('/contacto'))) assert.equal(link.props.href, `/contacto?servicio=${slug}`);
    assert.equal(category.cta.whatsapp, copy.whatsapp);
    assert.match(copy.whatsapp, /^Hola, quiero cotizar .+___/);
    const whatsapp = links(tree).filter(link => String(link.props.href).startsWith('https://wa.me/'));
    assert.equal(whatsapp.length, 1, 'one WhatsApp link, in the closing');
    assert.ok(nodes(end).includes(whatsapp[0]), 'WhatsApp inside the closing');
    assert.equal(whatsapp[0].props.href, waHref(copy.whatsapp));
    assert.equal(new URL(whatsapp[0].props.href).origin + new URL(whatsapp[0].props.href).pathname, WA);
    assert.equal(new URL(whatsapp[0].props.href).searchParams.get('text'), copy.whatsapp);
    assert.match(whatsapp[0].props.rel, /noopener/);
    assert.match(clean(whatsapp[0]), /WhatsApp/);
  });

  test(`S16 S17 /servicios/${slug} invents nothing, keeps its art and conceptual labels and shows only verified references`, async () => {
    const tree = await render(slug), body = clean(tree), category = serviceCategory(slug);
    for (const [pattern, what] of FORBIDDEN) assert.doesNotMatch(body, pattern, `no ${what}`);
    for (const plan of category.plans.items) {
      assert.ok(!body.includes(plan.summary), `no plan summary ${plan.name}`);
      for (const item of plan.scope) assert.ok(!body.includes(item), `no plan scope ${item}`);
    }
    assert.match(body, slug === 'streaming' ? /Ejemplo conceptual de plataforma/ : slug === 'redes-sociales' ? /Propuesta ilustrativa/ : /Vista conceptual/);
    const sources = byType(tree, 'next/image').map(image => String(image.props.src));
    for (const art of copy.art) assert.ok(sources.includes(art), `art kept: ${art}`);
    assert.equal(links(tree).filter(link => link.props.href === '/planes' && clean(link) === 'Ver planes').length, 1, 'single "Ver planes"');

    const block = section(tree, 'referencias-title');
    if (!copy.references.length) { assert.equal(block, undefined, 'no references without verified projects'); return; }
    assert.deepEqual(own(category.references.projectIds), copy.references);
    const articles = byType(block, 'article');
    assert.equal(articles.length, copy.references.length);
    copy.references.forEach((id, index) => {
      const project = FEATURED_PROJECTS.find(item => item.id === id);
      assert.ok(project && !project.client && !project.experience, `${id} is a personal team project`);
      const article = articles[index];
      assert.equal(clean(byType(article, 'h3')[0]), project.title);
      assert.match(clean(article), /Proyecto personal del equipo/);
      assert.doesNotMatch(clean(article), /Proyecto para cliente|Experiencia laboral/);
      assert.ok(byType(article, 'next/image').some(image => image.props.src === project.image), `${id} real image`);
      const caseStudy = CASE_STUDIES.find(item => item.project === project.title);
      const targets = links(article).map(link => link.props.href);
      if (caseStudy) assert.ok(targets.includes(`/casos/${caseStudy.slug}`), `${id} case link`);
      else assert.ok(targets.includes(`/proyectos#${id}`), `${id} catalogue link`);
      if (project.projectUrl) {
        const external = links(article).find(link => link.props.href === project.projectUrl);
        assert.ok(external, `${id} external link`);
        assert.match(external.props.rel, /noopener/);
      }
    });
  });
}
