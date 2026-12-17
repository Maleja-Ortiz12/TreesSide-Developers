import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/corporativos-service.md S1-S6: render the public sitios-web route without a server (logistica harness).
// The CorporateLayout CSS module proxy records every class the render reads, so an undefined module class fails S1.
const LAYOUT = 'src/components/services/layouts/CorporateLayout.tsx';
const CSS = 'src/components/services/layouts/CorporateLayout.module.css';
const usedClasses = new Set();
function harness() {
  const cache = new Map();
  const jsx = (type, props) => ({ type, props });
  const react = { useState: initial => [initial, () => {}], useSyncExternalStore: (_, __, server) => server(), useEffect: () => {}, useRef: () => ({ current: null }), useId: () => 'id' };
  function load(target) {
    if (cache.has(target)) return cache.get(target).exports;
    const module = { exports: {} }; cache.set(target, module);
    const code = ts.transpileModule(readFileSync(target, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
    vm.runInNewContext(code, { module, exports: module.exports, window: {}, URL, URLSearchParams, encodeURIComponent,
      require: spec => {
        if (spec === 'react') return { ...react, default: react };
        if (spec === 'react/jsx-runtime') return { jsx, jsxs: jsx, Fragment: 'Fragment' };
        if (spec === '@/components/SitePage') return { SitePage: 'SitePage' };
        if (spec === '@/components/home/HomeClosing') return { HomeClosing: 'HomeClosing' };
        if (spec === 'next/link' || spec === 'next/image') return { default: spec };
        if (spec === 'next/navigation') return { notFound: () => { throw Error('404'); } };
        if (spec === 'lucide-react') return new Proxy({}, { get: (_, name) => `icon:${String(name)}` });
        if (spec === './CorporateLayout.module.css') return { default: new Proxy({}, { get: (_, name) => { if (typeof name === 'string') usedClasses.add(name); return String(name); } }) };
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
const section = (tree, titleId) => nodes(tree).find(node => node.type === 'section' && node.props['aria-labelledby'] === titleId);
const byType = (tree, type) => nodes(tree).filter(node => node.type === type);
const link = (tree, label) => links(tree).find(node => clean(node) === label);
const images = tree => byType(tree, 'next/image');
const srcs = tree => images(tree).map(node => node.props.src);
const cards = block => byType(block, 'article').map(card => [clean(byType(card, 'h3')[0]), clean(byType(card, 'p')[0])]);

const h = harness();
const { SERVICE_CATEGORIES, serviceCategory } = h.load('src/data/serviceCategories/index.ts');
const { CUSTOM_LAYOUTS } = h.load('src/components/services/layouts/index.ts');
const { FEATURED_PROJECTS } = h.load('src/data/content.ts');
const { whatsAppMessageUrl } = h.load('src/lib/enquiry.ts');
const page = h.load('src/app/servicios/[categoria]/page.tsx');
const SLUG = 'sitios-web';
const render = async () => expand(await page.default({ params: Promise.resolve({ categoria: SLUG }) }));
const art = name => `/images/services/sitios-web/${name}.webp`;
const CONTACT = '/contacto?servicio=sitios-web';
const PROJECTS = ['equipo-bendita-gracia', 'equipo-la-lupe'];
const DISCLOSURE = 'Te mostramos solo las funciones que se entregaron.';
const SEO_NOTE = 'Trabajamos títulos y descripciones. Las posiciones en buscadores no se garantizan.';
// Every image in mockup order: hero, three AI miniatures, three organization examples, sections art + contact detail,
// responsive art and the two real catalogue images.
const EXPECTED_SRCS = [art('hero'), art('que-haces'), art('por-que'), art('contactarte'), art('habita'), art('raices'), art('ana'),
  art('habita'), art('contacto'), art('pantallas'), '/images/projects/bendita-gracia.webp', '/images/projects/la-lupe.webp'];
const EXPORTS = ['hero', 'raices', 'habita', 'contacto', 'pantallas', 'ana', 'que-haces', 'por-que', 'contactarte'];
const MINIATURES = ['que-haces', 'por-que', 'contactarte'];
// S3: mockup questions answered verbatim by data items 0, 1 and 3 (item 2 SEO and 4 accessibility are not in the FAQ).
const FAQ_SOURCES = [
  ['¿Qué materiales necesito?', 0], ['¿Podré actualizar el contenido?', 1], ['¿Puede estar en varios idiomas?', 3],
];

test('S1 sitios-web gets its own full-bleed layout with compact closing and unchanged metadata and data', async () => {
  assert.equal(CUSTOM_LAYOUTS[SLUG].name, 'CorporateLayout');
  const raw = await page.default({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(raw.props.footer.props.showClosing, false, 'compact closing (only the mockup closing band)');
  assert.equal(raw.props.children.props.className, undefined, 'edge-to-edge wrapper');
  const dispatcher = readFileSync('src/app/servicios/[categoria]/page.tsx', 'utf8');
  assert.equal(dispatcher.match(/sitios-web/g)?.length, 1, 'dispatcher only lists the slug once');
  assert.match(dispatcher, /const FULL_BLEED_SLUGS = new Set\(\[[^\]]*'agropecuario', 'marketplaces', 'sitios-web'\]\);/);
  const registry = readFileSync('src/components/services/layouts/index.ts', 'utf8');
  assert.equal(registry.match(/CorporateLayout/g)?.length, 3, 'one import (name + path) and one entry');
  assert.match(registry, /'sitios-web': CorporateLayout,/);
  const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(meta.title, 'Sitios web corporativos e institucionales | TreesSet Developers');
  assert.equal(meta.description, 'Diseñamos sitios web corporativos e institucionales para presentar tus servicios, organizar tu información y facilitar el contacto con tu público.');
  assert.equal(meta.alternates.canonical, '/servicios/sitios-web');
  assert.equal(SERVICE_CATEGORIES.length, 16);
  const category = serviceCategory(SLUG);
  assert.equal(`${category.hero.title} ${category.hero.highlight}`, 'Diseño de sitios web corporativos e institucionales');
  assert.deepEqual(Array.from(category.plans.items, plan => plan.name), ['Web informativa', 'Web administrable', 'Sitio a medida']);
  assert.deepEqual(Array.from(category.related.slugs), ['ecommerce', 'redes-sociales']);
  assert.deepEqual(Array.from(category.references.projectIds), PROJECTS);
  assert.equal(category.faq.items.length, 5);
});

test('S1 sitios-web redesign preserves the shared services card', () => {
  const { ServiceCategories } = h.load('src/components/services/ServiceCategories.tsx');
  const tree = expand(ServiceCategories());
  const card = links(tree).find(node => node.props.href === '/servicios/sitios-web');
  assert.ok(card, 'sitios-web card');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryLabel')), 'Webs corporativas e institucionales');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryText')), 'Diseño de sitios web corporativos e institucionales');
});

test('S1 every className the layout uses is a class defined in CorporateLayout.module.css', async () => {
  const css = readFileSync(CSS, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const defined = new Set([...css.matchAll(/\.([A-Za-z_][\w-]*)/g)].map(match => match[1]));
  const source = readFileSync(LAYOUT, 'utf8');
  const referenced = [...new Set([...source.matchAll(/styles\.([A-Za-z_]\w*)/g)].map(match => match[1]))];
  assert.ok(referenced.length > 10, 'layout styles referenced');
  assert.deepEqual(referenced.filter(name => !defined.has(name)), [], 'source references only defined classes');
  assert.doesNotMatch(source, /styles\[/, 'no computed class lookups that a static check could miss');
  usedClasses.clear();
  const tree = await render();
  assert.ok(usedClasses.size > 10, 'render reads module classes');
  assert.deepEqual([...usedClasses].filter(name => !defined.has(name)), [], 'render reads only defined classes');
  for (const node of nodes(tree)) assert.doesNotMatch(String(node.props?.className ?? ''), /undefined/, 'no "undefined" class token');
});

test('S2 hero follows the mockup with contextual CTA, examples anchor and the captioned illustration', async () => {
  const tree = await render();
  assert.equal(byType(tree, 'h1').length, 1, 'one h1');
  const h1 = byType(tree, 'h1')[0];
  assert.equal(clean(h1), 'Que tu web explique lo que haces. Y dé ganas de conocerte.');
  assert.deepEqual(byType(h1, 'span').map(clean), ['Y dé ganas de conocerte.'], 'highlight');
  const hero = byType(tree, 'header').find(node => nodes(node).includes(h1));
  const crumbs = nodes(hero).find(node => node.props?.['aria-label'] === 'Ruta de navegación');
  assert.deepEqual(links(crumbs).map(node => [clean(node), node.props.href]), [['Inicio', '/'], ['Servicios', '/servicios']]);
  assert.equal(clean(nodes(crumbs).find(node => node.props?.['aria-current'] === 'page')), 'Sitios web');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'WEBS CORPORATIVAS E INSTITUCIONALES'), 'eyebrow');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'Diseñamos sitios que presentan tu organización, ordenan tus servicios y facilitan el contacto.'), 'lead');
  assert.equal(link(hero, 'Solicitar propuesta').props.href, CONTACT);
  assert.equal(link(hero, 'Explorar ejemplos').props.href, '#ejemplos');
  const target = section(tree, 'organizacion-title');
  assert.equal(target.props.id, 'ejemplos', 'anchor target is the organization examples');
  assert.deepEqual(srcs(hero), [art('hero')]);
  assert.equal(clean(byType(byType(hero, 'figure')[0], 'figcaption')[0]), 'Diseños ilustrativos · Contenido de ejemplo');
});

test('S3 clarity, organization and sections bands follow the mockup copy and art', async () => {
  const tree = await render(), all = nodes(tree);
  assert.deepEqual(byType(tree, 'h2').map(clean), [
    'Tu información, clara desde la primera visita.', 'Un sitio que responde a tu tipo de organización.', 'Las secciones que cuentan tu historia.',
    'La misma claridad, en cada pantalla.', 'Sitios que puedes conocer.', 'Definimos contigo qué incluye tu sitio.',
    'De tu mensaje a una web lista para compartir.', 'Preguntas frecuentes', 'Relacionados:', '¿Qué debe comunicar tu sitio?',
  ]);
  const ids = ['clara-title', 'organizacion-title', 'secciones-title', 'pantallas-title', 'references-title', 'incluye-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'];
  const positions = ids.map(id => all.indexOf(section(tree, id)));
  assert.ok(positions.every(index => index >= 0), 'every section rendered');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'mockup order');

  const clara = section(tree, 'clara-title');
  assert.deepEqual(cards(clara), [
    ['Qué haces', 'Presenta de forma clara tu propósito, servicios y áreas de trabajo.'],
    ['Por qué elegirte', 'Muestra tu experiencia, proyectos y lo que te hace diferente.'],
    ['Cómo contactarte', 'Facilita el contacto con formularios claros y un acceso directo por WhatsApp.'],
  ]);
  assert.deepEqual(srcs(clara), MINIATURES.map(art));

  const org = section(tree, 'organizacion-title');
  assert.deepEqual(cards(org), [
    ['Corporativas', 'Ideales para estudios, empresas y organizaciones que presentan sus servicios y proyectos.'],
    ['Institucionales', 'Pensadas para fundaciones, asociaciones y proyectos de impacto social.'],
    ['Portafolios', 'Una vitrina profesional para mostrar tu trabajo, proyectos y estilo.'],
  ]);
  assert.deepEqual(srcs(org), ['habita', 'raices', 'ana'].map(art));
  assert.deepEqual(byType(org, 'figcaption').map(clean), Array(3).fill('Ejemplos conceptuales'));

  const secciones = section(tree, 'secciones-title');
  assert.deepEqual(cards(secciones), [
    ['Presentación', 'Quién eres, cuál es tu propósito y qué te define.'],
    ['Servicios', 'Las soluciones que ofreces, explicadas de forma simple y ordenada.'],
    ['Proyectos o portafolio', 'Trabajos, casos o iniciativas que muestran tu experiencia.'],
    ['Formularios y contacto', 'Canales directos y fáciles para que te escriban.'],
    ['Contenido administrable', 'Actualiza textos, imágenes y secciones clave, según el alcance.'],
    ['Diseño adaptable', 'Una experiencia consistente y cómoda en computador, tablet y celular.'],
  ]);
  assert.ok(byType(secciones, 'p').some(node => clean(node) === 'El panel de edición se incluye cuando forma parte del alcance.'), 'panel note');
  assert.deepEqual(srcs(secciones), [art('habita'), art('contacto')]);

  const pantallas = section(tree, 'pantallas-title');
  assert.ok(byType(pantallas, 'p').some(node => clean(node) === 'Diseñamos para una lectura cómoda en computador, tablet y celular.'), 'responsive lead');
  assert.deepEqual(srcs(pantallas), [art('pantallas')]);
  const accessibility = serviceCategory(SLUG).faq.items.find(item => item.question === '¿El sitio cumple normas de accesibilidad?').answer;
  assert.ok(byType(pantallas, 'p').some(node => clean(node) === accessibility), 'source accessibility caveat kept verbatim');
});

test('S3 real projects show the delivered features, the source disclosure, catalogue art and real links', async () => {
  const tree = await render();
  const block = section(tree, 'references-title');
  const paragraphs = byType(block, 'p');
  assert.equal(clean(paragraphs[0]), serviceCategory(SLUG).references.lead, 'source provenance lead first');
  assert.ok(clean(paragraphs[0]).endsWith(DISCLOSURE), 'disclosure verbatim');
  assert.notEqual(paragraphs[0].props.className, 'srOnly', 'disclosure visible');
  const articles = byType(block, 'article');
  assert.deepEqual(articles.map(card => [clean(byType(card, 'h3')[0]), clean(byType(card, 'p').find(node => node.props['data-project-summary'] !== undefined))]), [
    ['Bendita Gracia', 'Catálogo de velas artesanales y pedidos personalizados por WhatsApp.'],
    ['La Lupe', 'Presentación del restaurante, menú y contacto por WhatsApp.'],
  ]);
  PROJECTS.forEach((id, index) => {
    const project = FEATURED_PROJECTS.find(item => item.id === id);
    assert.ok(project?.projectUrl, `real project ${id}`);
    const card = articles[index];
    const view = link(card, 'Ver proyecto');
    assert.equal(view.props.href, project.projectUrl, 'real published link');
    assert.match(view.props.rel, /noopener/);
    assert.deepEqual(srcs(card), [project.image], 'catalogue artwork');
    assert.ok(byType(card, 'span').some(node => clean(node) === project.tag), 'catalogue evidence label');
  });
  const lupe = clean(articles[1]);
  assert.doesNotMatch(lupe, /reserva|panel|pago|inventario/i, 'no undelivered La Lupe features');
});

test('S3 scope band, process, FAQ, related links and the single closing', async () => {
  const tree = await render(), category = serviceCategory(SLUG);
  const incluye = section(tree, 'incluye-title');
  assert.deepEqual(byType(byType(incluye, 'ul')[0], 'li').map(clean), ['Contenido', 'Dominio y alojamiento', 'Mantenimiento']);
  const lines = byType(incluye, 'p').map(clean);
  assert.ok(lines.includes('Textos, fotografías, idiomas y administración se acuerdan en la propuesta.'));
  assert.ok(lines.includes(category.scopeFeatures.note), 'source scope note verbatim');
  const plans = links(tree).filter(node => node.props.href === '/planes');
  assert.deepEqual(plans.map(clean), ['Ver planes'], 'exactly one Ver planes');
  const blocks = nodes(tree).filter(node => node.props?.['data-plans-link'] !== undefined);
  assert.equal(blocks.length, 1);
  assert.ok(nodes(incluye).includes(blocks[0]) && nodes(blocks[0]).includes(plans[0]), 'plans link in the scope band');
  assert.equal(clean(blocks[0]), '¿Buscas un plan? Ver planes');

  const process = section(tree, 'process-title');
  const steps = byType(byType(process, 'ol')[0], 'li');
  assert.deepEqual(steps.map(step => [clean(byType(step, 'span').find(node => /^0\d$/.test(clean(node)))), clean(byType(step, 'h3')[0]), clean(byType(step, 'p')[0])]), [
    ['01', 'Objetivos', 'Definimos qué quieres comunicar y a quién.'],
    ['02', 'Estructura', 'Organizamos la información y las secciones.'],
    ['03', 'Diseño y desarrollo', 'Damos vida a tu sitio con un diseño a la medida.'],
    ['04', 'Publicación', 'Ponemos tu sitio en línea y te acompañamos en la entrega.'],
  ]);
  assert.ok(byType(process, 'p').some(node => clean(node) === SEO_NOTE), 'SEO note');

  const faq = section(tree, 'preguntas-servicio-title');
  const details = byType(faq, 'details');
  const expected = FAQ_SOURCES.map(([question, index]) => [question, category.faq.items[index].answer]);
  assert.deepEqual(details.map(item => [clean(byType(item, 'summary')[0]), clean(byType(item, 'p')[0])]), expected);
  const schemas = byType(tree, 'script').map(node => JSON.parse(node.props.dangerouslySetInnerHTML.__html));
  assert.equal(schemas.length, 1);
  assert.deepEqual(schemas[0], {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: expected.map(([name, answer]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  });

  const related = section(tree, 'relacionados-title');
  assert.deepEqual(links(related).map(node => [clean(node), node.props.href]), [['E-commerce', '/servicios/ecommerce'], ['Redes sociales y marca', '/servicios/redes-sociales']]);

  const closing = section(tree, 'quote-title');
  assert.equal(nodes(tree).filter(node => node.props?.['data-service-closing'] !== undefined).length, 1, 'single closing');
  assert.notEqual(closing.props['data-service-closing'], undefined);
  assert.equal(clean(byType(closing, 'h2')[0]), '¿Qué debe comunicar tu sitio?');
  const closingLines = byType(closing, 'p').map(clean);
  assert.ok(closingLines.includes('Cuéntanos tu público, tus objetivos y los materiales que tienes.'));
  assert.ok(closingLines.includes(category.cta.text), 'quotation criteria incl. idiomas as supporting text');
  assert.ok(closingLines.includes('Sitios web corporativos e institucionales'), 'tagline');
  assert.equal(link(closing, 'Cotizar mi sitio web').props.href, CONTACT);
  const whatsapp = links(tree).filter(node => String(node.props.href).startsWith('https://wa.me/'));
  assert.equal(whatsapp.length, 1, 'one WhatsApp anchor');
  assert.ok(nodes(closing).includes(whatsapp[0]), 'WhatsApp in the closing');
  assert.equal(whatsapp[0].props.href, whatsAppMessageUrl(category.cta.whatsapp));
  assert.match(whatsapp[0].props.rel, /noopener/);
  assert.deepEqual(links(tree).filter(node => String(node.props.href).startsWith('/contacto')).map(node => [clean(node), node.props.href]),
    [['Solicitar propuesta', CONTACT], ['Cotizar mi sitio web', CONTACT]]);
  assert.equal(byType(tree, 'form').length + byType(tree, 'button').length + byType(tree, 'input').length + byType(tree, 'textarea').length, 0, 'no functional demo form');
});

test('S3 a missing or blank source FAQ answer fails loudly instead of silently shrinking the FAQ', () => {
  const category = serviceCategory(SLUG);
  const source = '¿El sitio puede estar en varios idiomas?';
  const without = category.faq.items.filter(item => item.question !== source);
  assert.throws(() => CUSTOM_LAYOUTS[SLUG]({ category: { ...category, faq: { ...category.faq, items: without } } }), /varios idiomas/);
  const blank = category.faq.items.map(item => item.question === source ? { ...item, answer: '  ' } : item);
  assert.throws(() => CUSTOM_LAYOUTS[SLUG]({ category: { ...category, faq: { ...category.faq, items: blank } } }), /varios idiomas/);
  const noDisclosure = { ...category, references: { ...category.references, lead: 'Sitios del equipo.' } };
  assert.throws(() => CUSTOM_LAYOUTS[SLUG]({ category: noDisclosure }), /disclosure/);
});

test('S4 no prices, durations, %, guarantees, certifications, default inclusions, clients or art-only text', async () => {
  const tree = await render(), copy = clean(tree);
  // The only guarantee wording allowed is the exact SEO negation.
  assert.ok(copy.includes('Las posiciones en buscadores no se garantizan.'));
  const scanned = copy.split('Las posiciones en buscadores no se garantizan.').join(' ');
  for (const pattern of [/\$\s?\d/, /\bCOP\b/, /\d+\s*(min|semanas?|d[ií]as?|mes(es)?|horas?)\b/i, /\d+\s*%/,
    /garantiz|garantía|primer(a|o)? (lugar|página|puesto)|posicionamiento asegurado|certificad|sitio accesible|WCAG/i,
    /incluid[oa]s? por defecto|hosting incluido|mantenimiento incluido|dominio incluido|traducci[oó]n incluida|anal[ií]tica|cookies|propiedad del c[oó]digo|todos los dispositivos/i,
    /nuestros clientes|cliente de TreesSet|Web informativa|Web administrable|Sitio a medida|pago único/i,
    // Art-only text from the illustrations.
    /HABITA|RAÍCES|ANA ESTUDIO|Espacios para vivir|Comunidades que crecen|Diseño con propósito|Casa Encino|Contáctanos|Nuestros servicios|Conversemos|Enviar consulta|Huertas|Formulario ilustrativo/]) {
    assert.doesNotMatch(scanned, pattern);
  }
  assert.match(copy, /certificaciones de accesibilidad/, 'certification caveat is a negation from the source');
  const closing = section(tree, 'quote-title');
  assert.deepEqual(srcs(tree), EXPECTED_SRCS, 'every image in mockup order');
  for (const image of images(tree)) {
    assert.match(image.props.alt, /^(Vista conceptual|Imagen del proyecto) .*\.$|^Vista conceptual: .+\.$/, image.props.src);
    assert.doesNotMatch(image.props.alt, /\d|HABITA|RAÍCES|ANA ESTUDIO|Espacios para vivir|Comunidades|Casa Encino|cliente/i, image.props.src);
    assert.ok(Number(image.props.width) > 0 && Number(image.props.height) > 0 && image.props.sizes, `${image.props.src} sized`);
  }
  for (const image of images(section(tree, 'secciones-title')).concat(images(section(tree, 'clara-title')))) {
    if (/contacto|contactarte/.test(image.props.src)) assert.match(image.props.alt, /no es un formulario funcional|el formulario no es funcional/);
  }
  const outside = nodes(tree).filter(node => node.type === 'section' && node !== closing && !nodes(node).includes(closing));
  assert.equal(links(outside).filter(node => String(node.props.href).startsWith('https://wa.me/')).length, 0, 'WhatsApp link only in the closing');
});

const webpSize = bytes => {
  const chunk = bytes.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1];
  if (chunk === 'VP8L') { const bits = bytes.readUInt32LE(21); return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]; }
  return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
};

test('S5 derived WebPs within 1536px, x4 miniatures and provenance matching the persisted files', () => {
  const provenance = JSON.parse(readFileSync('public/images/services/sitios-web/provenance.json', 'utf8'));
  assert.deepEqual(Object.keys(provenance.outputs).sort(), [...EXPORTS].sort());
  for (const name of EXPORTS) {
    const file = 'public' + art(name);
    assert.ok(existsSync(file), `asset exists: ${file}`);
    const bytes = readFileSync(file);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', file);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', file);
    const [width, height] = webpSize(bytes);
    assert.ok(width > 0 && width <= 1536 && height > 0 && height <= 1536, `${file} ${width}x${height}`);
    const entry = provenance.outputs[name];
    assert.equal(entry.path, file.replace(/^public/, 'public'));
    assert.deepEqual([entry.width, entry.height], [width, height], `${name} recorded dimensions`);
    assert.match(entry.sha256, /^[0-9a-f]{64}$/);
    if (MINIATURES.includes(name)) {
      assert.equal(entry.source, 'corporativos actualizado.png');
      assert.equal(entry.model, 'realesrgan-x4plus');
      const [x1, y1, x2, y2] = entry.crop;
      assert.deepEqual([width, height], [(x2 - x1) * 4, (y2 - y1) * 4], `${name} upscaled x4`);
    }
  }
  for (const old of ['hero', 'concept']) assert.ok(existsSync(`public/images/services/sitios-web-${old}.webp`), `kept sitios-web-${old}.webp`);
  const script = readFileSync('scripts/enhance-corporativos-art.py', 'utf8');
  assert.match(script, /realesrgan-x4plus/);
  assert.match(script, /corporativos actualizado\.png/);
  assert.match(script, /TemporaryDirectory/);
  for (const name of MINIATURES) assert.match(script, new RegExp(`'${name}': \\(\\d+, \\d+, \\d+, \\d+\\)`), `${name} crop box recorded`);
});

test('S1 S6 typed art keys and isolated CSS with commented navbar clearance, focus and reduced motion', () => {
  const source = readFileSync(LAYOUT, 'utf8');
  assert.match(source, /from '\.\/CorporateLayout\.module\.css'/);
  assert.match(source, /\} as const;\s*type ArtKey = keyof typeof ART;/);
  assert.match(source, /satisfies ServiceCategory\['hero'\]/);
  const css = readFileSync(CSS, 'utf8');
  assert.match(css, /font-family: var\(--font-outfit\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\/\*[^*]*76px[^*]*\*\/\s*scroll-margin-top: 94px;/, 'commented anchor clearance');
  assert.match(css, /\/\*[^*]*76px[^*]*\*\/\s*padding-top: 76px;/, 'commented hero clearance');
  assert.doesNotMatch(css, /!important/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /:global\(html\):has\(\.root\) \{\s*scroll-behavior: auto;/);
  assert.doesNotMatch(css, /^\.(disclosure|note|tagline|lead|caption)\s*\{[^}]*\bcolor:/m, 'classed text colours use `.root .x`');
  assert.doesNotMatch(readFileSync('src/components/services/layouts/CustomLayouts.module.css', 'utf8'), /\.corporat|sitios/);
});
