import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/logistica-service.md S1-S6: render the public logistica route without a server (infraestructura harness).
// The LogisticaLayout CSS module proxy records every class the render reads, so an undefined module class fails S1.
const LAYOUT = 'src/components/services/layouts/LogisticaLayout.tsx';
const CSS = 'src/components/services/layouts/LogisticaLayout.module.css';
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
        if (spec === './LogisticaLayout.module.css') return { default: new Proxy({}, { get: (_, name) => { if (typeof name === 'string') usedClasses.add(name); return String(name); } }) };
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
const SLUG = 'logistica';
const render = async () => expand(await page.default({ params: Promise.resolve({ categoria: SLUG }) }));
const art = name => `/images/services/logistica/${name}.webp`;
// Every export in mockup order: hero, three cards, team photo, board + phone, load view, four operation tiles.
const ART = ['hero', 'tareas', 'rutas', 'evidencia', 'equipo', 'tablero', 'movil', 'carga', 'entregas', 'visitas', 'mantenimiento', 'activos'];
const TILES = ['entregas', 'visitas', 'mantenimiento', 'activos'];
const CONTACT = '/contacto?servicio=logistica';
const PROJECT = 'equipo-calculadora-de-contenedores';
const DISCLOSURE = 'La Calculadora de contenedores es un proyecto personal de un integrante del equipo para organizar la carga de cajas y palés. No es un proyecto para clientes y su imagen es una ilustración conceptual.';

// S3: the three mockup questions answered verbatim by the existing data items 0, 1 and 2 (item 3 stays in data only).
const FAQ = [
  ['¿Puede registrar ubicación?', 'Podemos evaluarlo. Depende del dispositivo, de los permisos que otorgue cada usuario y del alcance acordado; no es una función obligatoria.'],
  ['¿Se pueden adjuntar fotos o firmas?', 'Es una opción que podemos incluir para dejar evidencia de cada tarea. Definimos contigo qué datos se guardan y quién puede consultarlos.'],
  ['¿Sirve para diferentes operaciones?', 'La planteamos según tu caso: servicios a domicilio, mantenimiento de propiedades, entregas o visitas técnicas. Por eso empezamos revisando cómo trabajas hoy.'],
];

test('S1 logistica gets its own full-bleed layout with compact closing and unchanged metadata and data', async () => {
  assert.equal(CUSTOM_LAYOUTS[SLUG].name, 'LogisticaLayout');
  const raw = await page.default({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(raw.props.footer.props.showClosing, false, 'compact closing (only the mockup closing band)');
  assert.equal(raw.props.children.props.className, undefined, 'edge-to-edge wrapper');
  const dispatcher = readFileSync('src/app/servicios/[categoria]/page.tsx', 'utf8');
  assert.equal(dispatcher.match(/logistica/g)?.length, 1, 'dispatcher only lists the slug once');
  assert.match(dispatcher, /const FULL_BLEED_SLUGS = new Set\(\[[^\]]*'infraestructura', 'logistica', 'streaming', 'videojuegos', 'agropecuario', 'marketplaces', 'sitios-web'\]\);/);
  const registry = readFileSync('src/components/services/layouts/index.ts', 'utf8');
  assert.equal(registry.match(/LogisticaLayout/g)?.length, 3, 'one import (name + path) and one entry');
  const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(meta.title, 'Software de logística empresarial | TreesSet Developers');
  assert.equal(meta.description, 'Desarrollamos herramientas para coordinar tareas, servicios, rutas, propiedades y equipos, con ubicación y seguimiento según el alcance acordado.');
  assert.equal(meta.alternates.canonical, '/servicios/logistica');
  assert.equal(SERVICE_CATEGORIES.length, 16);
  // Shared consumers keep reading the untouched data shapes (card hero, plans for /planes, FAQ, related, references).
  const category = serviceCategory(SLUG);
  assert.equal(`${category.hero.title} ${category.hero.highlight}`, 'Software de logística para coordinar tu operación');
  assert.deepEqual(Array.from(category.plans.items, plan => plan.name), ['Herramienta puntual', 'Control operativo', 'Integración empresarial']);
  assert.deepEqual(Array.from(category.related.slugs), ['sistemas-de-gestion', 'automatizacion', 'datos-y-analitica']);
  assert.deepEqual(Array.from(category.references.projectIds), [PROJECT]);
  assert.equal(category.references.lead, DISCLOSURE);
  assert.equal(category.faq.items.length, 4);
});

test('S1 logistica redesign preserves the shared services card', () => {
  const { ServiceCategories } = h.load('src/components/services/ServiceCategories.tsx');
  const tree = expand(ServiceCategories());
  const card = links(tree).find(node => node.props.href === '/servicios/logistica');
  assert.ok(card, 'logistica card');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryLabel')), 'Logística empresarial');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryText')), 'Software de logística para coordinar tu operación');
});

test('S1 every className the layout uses is a class defined in LogisticaLayout.module.css', async () => {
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

test('S2 hero follows the mockup with contextual CTA, functions anchor and the captioned illustration', async () => {
  const tree = await render();
  assert.equal(byType(tree, 'h1').length, 1, 'one h1');
  const h1 = byType(tree, 'h1')[0];
  assert.equal(clean(h1), 'Tu equipo en movimiento. Tu operación, conectada.');
  assert.deepEqual(byType(h1, 'span').map(clean), ['Tu operación, conectada.'], 'highlight');
  const hero = byType(tree, 'header').find(node => nodes(node).includes(h1));
  const crumbs = nodes(hero).find(node => node.props?.['aria-label'] === 'Ruta de navegación');
  assert.deepEqual(links(crumbs).map(node => [clean(node), node.props.href]), [['Inicio', '/'], ['Servicios', '/servicios']]);
  assert.equal(clean(nodes(crumbs).find(node => node.props?.['aria-current'] === 'page')), 'Logística empresarial');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'SOFTWARE PARA OPERACIONES'), 'eyebrow');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'Coordina tareas, visitas y rutas desde una herramienta adaptada a tu forma de trabajar.'), 'lead');
  assert.equal(link(hero, 'Cotizar mi solución logística').props.href, CONTACT);
  assert.equal(link(hero, 'Explorar funciones').props.href, '#funciones');
  const target = section(tree, 'funciones-title');
  assert.equal(target.props.id, 'funciones', 'anchor target is "Lo que tu operación necesita coordinar."');
  assert.equal(clean(byType(target, 'h2')[0]), 'Lo que tu operación necesita coordinar.');
  assert.deepEqual(srcs(hero), [art('hero')]);
  assert.equal(clean(byType(byType(hero, 'figure')[0], 'figcaption')[0]), 'Interfaz ilustrativa · Datos de ejemplo');
});

test('S3 sections follow the mockup order and copy: cards, functions with the plans link, and the task flow', async () => {
  const tree = await render(), all = nodes(tree);
  assert.deepEqual(byType(tree, 'h2').map(clean), [
    'Saber qué se asignó, a quién y en qué estado.', 'Lo que tu operación necesita coordinar.', 'Del trabajo asignado al cierre de la tarea.',
    'También podemos ayudarte a organizar la carga.', 'Calculadora de contenedores', 'Diseñado para tu tipo de operación.',
    'Primero entendemos cómo trabaja tu equipo.', 'Preguntas frecuentes', 'Sistemas relacionados', '¿Cómo coordinas hoy tu operación?',
  ]);
  const ids = ['saber-title', 'funciones-title', 'flujo-title', 'carga-title', 'references-title', 'operaciones-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'];
  const positions = ids.map(id => all.indexOf(section(tree, id)));
  assert.ok(positions.every(index => index >= 0), 'every section rendered');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'mockup order');

  const saber = section(tree, 'saber-title');
  assert.deepEqual(cards(saber), [
    ['Tareas claras', 'Define, asigna y prioriza el trabajo de tu equipo en un solo lugar.'],
    ['Rutas y visitas visibles', 'Consulta en el mapa las rutas, visitas y puntos de trabajo asignados.'],
    ['Cierres con evidencia', 'Registra fotos, notas o firmas para cerrar cada tarea con respaldo.'],
  ]);
  assert.deepEqual(srcs(saber), ['tareas', 'rutas', 'evidencia'].map(art));

  const functions = section(tree, 'funciones-title');
  assert.deepEqual(cards(functions), [
    ['Asignación y prioridades', 'Organiza el trabajo y destaca lo más urgente.'],
    ['Rutas y visitas', 'Gestiona recorridos, visitas y puntos de atención.'],
    ['Propiedades y equipos', 'Administra sedes, activos o equipos relacionados.'],
    ['Estados y historial', 'Da seguimiento al avance y consulta el registro de cada tarea.'],
    ['Ubicación opcional', 'Permite registrar la ubicación de la tarea según el alcance.'],
    ['Evidencias y reportes', 'Captura fotos, notas o firmas y consulta reportes de la operación.'],
  ]);
  assert.deepEqual(srcs(functions), [art('equipo')], 'team photo');
  assert.ok(byType(functions, 'p').some(node => clean(node) === 'Ubicación y evidencias según alcance. Mapas y almacenamiento pueden tener costos de terceros.'), 'scope note');
  const plans = links(tree).filter(node => node.props.href === '/planes');
  assert.deepEqual(plans.map(clean), ['Ver planes'], 'exactly one Ver planes');
  const block = nodes(tree).find(node => node.props?.['data-plans-link'] !== undefined);
  assert.ok(nodes(functions).includes(block) && nodes(block).includes(plans[0]), 'plans link in the functions band');

  const flow = section(tree, 'flujo-title');
  const steps = byType(byType(flow, 'ol')[0], 'li');
  assert.deepEqual(steps.map(step => [clean(byType(step, 'h3')[0]), clean(byType(step, 'p')[0])]), [
    ['Asignar', 'Define la tarea y su prioridad.'],
    ['Realizar', 'El equipo atiende la tarea en campo.'],
    ['Registrar', 'Captura evidencias y el avance.'],
    ['Consultar', 'Revisa el estado y consulta el historial.'],
  ]);
  assert.deepEqual(srcs(flow), [art('tablero'), art('movil')], 'board with the phone crop overlaid');
  const [board, phone] = images(flow);
  assert.match(board.props.alt, /^Vista conceptual: /, 'board carries the one alt');
  assert.equal(phone.props.alt, '', 'phone overlay is decorative');
});

test('S3 the load section shows the personal project card with its author, visible disclosure and project link', async () => {
  const tree = await render();
  const carga = section(tree, 'carga-title');
  assert.deepEqual(srcs(carga), [art('carga')]);
  assert.equal(clean(byType(byType(carga, 'figure')[0], 'figcaption')[0]), 'Visualización conceptual');
  const card = section(tree, 'references-title');
  assert.ok(nodes(carga).includes(card), 'project card inside the load band');
  assert.equal(clean(byType(card, 'h2')[0]), 'Calculadora de contenedores');
  assert.ok(byType(card, 'span').some(node => clean(node) === 'Proyecto personal del equipo'), 'badge');
  const paragraphs = byType(card, 'p');
  assert.ok(paragraphs.some(node => clean(node) === 'Proyecto de Ronaldo Delgado Correa para explorar la distribución de cajas y palés.'), 'mockup author line');
  const disclosure = paragraphs.find(node => clean(node) === DISCLOSURE);
  assert.ok(disclosure, 'data disclosure verbatim');
  assert.notEqual(disclosure.props.className, 'srOnly', 'disclosure visible');
  const project = FEATURED_PROJECTS.find(item => item.id === PROJECT);
  assert.ok(project && !project.experience, 'own project');
  assert.equal(project.title, 'Calculadora de contenedores');
  assert.ok(project.authors.some(author => author.name === 'Ronaldo Delgado Correa'), 'named author is the project author');
  assert.equal(link(card, 'Conocer el proyecto').props.href, `/proyectos#${PROJECT}`);
});

test('S3 operation tiles, process steps and the single closing with contextual contact and one WhatsApp', async () => {
  const tree = await render();
  const operations = section(tree, 'operaciones-title');
  const tiles = byType(byType(operations, 'ul')[0], 'li');
  assert.deepEqual(tiles.map(clean), ['Entregas', 'Visitas técnicas', 'Mantenimiento', 'Gestión de activos']);
  assert.deepEqual(srcs(operations), TILES.map(art));
  for (const image of images(operations)) assert.equal(image.props.alt, '', 'tile photo is decorative beside its label');

  const process = section(tree, 'process-title');
  const steps = byType(byType(process, 'ol')[0], 'li');
  assert.deepEqual(steps.map(step => [clean(byType(step, 'span').find(node => /^0\d$/.test(clean(node)))), clean(byType(step, 'h3')[0]), clean(byType(step, 'p')[0])]), [
    ['01', 'Conocemos tu operación', 'Analizamos tus procesos, tareas y necesidades.'],
    ['02', 'Definimos roles y zonas', 'Configuramos usuarios, ubicación de la tarea y áreas de trabajo.'],
    ['03', 'Desarrollamos', 'Adaptamos la solución a tu operación.'],
    ['04', 'Probamos con tu equipo', 'Validamos el uso en un entorno real antes de ponerla en marcha.'],
  ]);

  const closing = section(tree, 'quote-title');
  assert.equal(nodes(tree).filter(node => node.props?.['data-service-closing'] !== undefined).length, 1, 'single closing');
  assert.notEqual(closing.props['data-service-closing'], undefined, 'closing marked');
  assert.equal(clean(byType(closing, 'h2')[0]), '¿Cómo coordinas hoy tu operación?');
  const lines = byType(closing, 'p').map(clean);
  assert.ok(lines.includes('Cuéntanos tus procesos, usuarios y zonas de trabajo.'), 'closing text');
  assert.ok(lines.includes('Software a medida para operaciones reales.'), 'tagline');
  assert.equal(link(closing, 'Solicitar cotización logística').props.href, CONTACT);
  const whatsapp = links(tree).filter(node => String(node.props.href).startsWith('https://wa.me/'));
  assert.equal(whatsapp.length, 1, 'one WhatsApp anchor');
  assert.ok(nodes(closing).includes(whatsapp[0]), 'WhatsApp in the closing');
  assert.equal(whatsapp[0].props.href, whatsAppMessageUrl(serviceCategory(SLUG).cta.whatsapp));
  assert.match(whatsapp[0].props.rel, /noopener/);
  assert.deepEqual(links(tree).filter(node => String(node.props.href).startsWith('/contacto')).map(node => [clean(node), node.props.href]),
    [['Cotizar mi solución logística', CONTACT], ['Solicitar cotización logística', CONTACT]]);
  assert.equal(byType(tree, 'form').length + byType(tree, 'button').length + byType(tree, 'input').length, 0, 'no form on this page');
});

test('S3 FAQ shows the three mockup questions with existing answers, mirrored once in FAQPage JSON-LD, beside the related systems', async () => {
  const tree = await render();
  const faq = section(tree, 'preguntas-servicio-title');
  const details = byType(faq, 'details');
  assert.equal(details.length, 3);
  assert.deepEqual(details.map(item => [clean(byType(item, 'summary')[0]), clean(byType(item, 'p')[0])]), FAQ);
  const items = serviceCategory(SLUG).faq.items;
  assert.deepEqual(FAQ.map(([, answer]) => answer), [0, 1, 2].map(index => items[index].answer), 'answers reused verbatim from data 0, 1, 2');
  const schemas = byType(tree, 'script').map(node => JSON.parse(node.props.dangerouslySetInnerHTML.__html));
  assert.equal(schemas.length, 1);
  assert.deepEqual(schemas[0], {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([name, answer]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  });
  const related = section(tree, 'relacionados-title');
  assert.ok(nodes(faq).includes(related), 'related systems beside the FAQ');
  assert.notEqual(byType(related, 'h2')[0].props.className, 'srOnly', 'visible "Sistemas relacionados" title');
  assert.ok(byType(related, 'p').some(node => clean(node) === 'Conoce otras soluciones que pueden complementar tu operación.'), 'related lead');
  const slugs = ['sistemas-de-gestion', 'automatizacion', 'datos-y-analitica'];
  assert.deepEqual(links(related).map(node => [clean(node), node.props.href]), slugs.map(slug => [serviceCategory(slug).label, `/servicios/${slug}`]));
});

test('S3 a missing source FAQ answer fails loudly instead of silently shrinking the FAQ', () => {
  const category = serviceCategory(SLUG);
  const items = category.faq.items.filter(item => item.question !== '¿Mi equipo puede adjuntar fotos o firmas al terminar un servicio?');
  assert.throws(() => CUSTOM_LAYOUTS[SLUG]({ category: { ...category, faq: { ...category.faq, items } } }), /¿Mi equipo puede adjuntar fotos o firmas al terminar un servicio\?/);
});

test('S4 visible text and alts carry no prices, durations, tracking claims, brands, plan names or art-only text; each export used in mockup order', async () => {
  const tree = await render(), copy = clean(tree);
  for (const pattern of [/\$\s?\d/, /\bCOP\b/, /\d+\s*(min|semanas?|d[ií]as?|mes(es)?|horas?)\b/i, /\d+\s*%/,
    /GPS|tiempo real|en vivo|rastreo|24\s*\/\s*7|garantiz|garantía|integraci|Google|Waze|WhatsApp Business/i,
    /Herramienta puntual|Control operativo|Integración empresarial|Plan \d/,
    // Art-only text from the illustrations (codes, times, names, statuses, screens).
    /ST-0\d\d|EN-0\d\d|MT-0\d\d|CP-450|\d\d:\d\d|Hoy, |Ayer, |Completad|Pendiente|En curso|Finalizad|Laura|Andrés|Sofía|Sede Norte|Planta Sur|Recepción|Registrar avance|Guardar evidencia|Tablero de tareas|Control de operación|Tareas asignadas|Distribución de carga/]) {
    assert.doesNotMatch(copy, pattern);
  }
  const closing = section(tree, 'quote-title');
  const outside = nodes(tree).filter(node => node.type === 'section' && node !== closing && !nodes(node).includes(closing));
  assert.doesNotMatch(clean(outside), /WhatsApp/, 'WhatsApp only in the closing');
  assert.deepEqual(srcs(tree), ART.map(art), 'every export once, in mockup order');
  for (const image of images(tree)) {
    if (image.props.alt === '') continue;
    assert.match(image.props.alt, /^(Imagen ilustrativa|Vista conceptual): .+\.$/, image.props.src);
    assert.doesNotMatch(image.props.alt, /\d|GPS|tiempo real|garantiz|Laura|Andrés|Sede|Recepción/i, image.props.src);
  }
  assert.deepEqual(images(tree).filter(image => image.props.alt === '').map(image => image.props.src), ['movil', ...TILES].map(art), 'only the phone overlay and the labelled tiles are decorative');
  for (const caption of byType(tree, 'figcaption')) assert.doesNotMatch(clean(caption), /\d|GPS|garantiz/i);
});

const webpSize = bytes => {
  const chunk = bytes.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1];
  if (chunk === 'VP8L') { const bits = bytes.readUInt32LE(21); return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]; }
  return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
};

test('S5 the derived illustrations and the four AI-upscaled tiles are real WebP files within 1536px', () => {
  for (const name of ART) {
    const file = 'public' + art(name);
    assert.ok(existsSync(file), `asset exists: ${file}`);
    const bytes = readFileSync(file);
    assert.ok(bytes.length > 2000, `nonempty: ${file}`);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', file);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', file);
    const [width, height] = webpSize(bytes);
    assert.ok(width > 0 && width <= 1536 && height > 0, `${file} ${width}x${height}`);
    // The mockup tiles are ~165px wide; the x4 Real-ESRGAN pass makes them sharp enough for the tile grid.
    if (TILES.includes(name)) assert.ok(width >= 600, `${file} upscaled x4 (${width}px)`);
  }
  for (const old of ['hero', 'concept']) assert.ok(existsSync(`public/images/services/logistica-${old}.webp`), `kept logistica-${old}.webp`);
  const script = readFileSync('scripts/enhance-logistica-art.py', 'utf8');
  assert.match(script, /realesrgan-x4plus/);
  assert.match(script, /logistica actualizada\.png/);
  for (const tile of TILES) assert.match(script, new RegExp(`'${tile}': \\(\\d+, \\d+, \\d+, \\d+\\)`), `${tile} crop box recorded`);
});

test('S5 S6 typed art keys and isolated CSS with commented navbar clearance, focus and reduced-motion scrolling', () => {
  const source = readFileSync(LAYOUT, 'utf8');
  assert.match(source, /from '\.\/LogisticaLayout\.module\.css'/);
  assert.match(source, /\} as const;\s*type ArtKey = keyof typeof ART;/);
  assert.match(source, /satisfies ServiceCategory\['hero'\]/);
  const css = readFileSync(CSS, 'utf8');
  assert.match(css, /font-family: var\(--font-outfit\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\/\*[^*]*76px[^*]*\*\/\s*scroll-margin-top: 94px;/, 'commented anchor clearance');
  assert.match(css, /\/\*[^*]*76px[^*]*\*\/\s*padding-top: 76px;/, 'commented hero clearance');
  assert.doesNotMatch(css, /margin: -96px/, 'full-bleed route needs no breakout of the shared wrapper padding');
  assert.doesNotMatch(css, /!important/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /:global\(html\):has\(\.root\) \{\s*scroll-behavior: auto;/);
  // infra advisory R2-honesty-color-dead: classed paragraph colours must outrank the `.root :is(header, section) p` reset.
  assert.doesNotMatch(css, /^\.(disclosure|note|tagline|lead|related p)\s*\{[^}]*\bcolor:/m, 'classed text colours use `.root .x`');
  assert.doesNotMatch(readFileSync('src/components/services/layouts/CustomLayouts.module.css', 'utf8'), /\.logistica/);
});
