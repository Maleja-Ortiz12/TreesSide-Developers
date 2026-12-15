import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/sistemas-gestion-service.md S1-S6: render the public sistemas-de-gestion route without a server (same harness as restaurantes).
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
const section = (tree, titleId) => nodes(tree).find(node => node.type === 'section' && node.props['aria-labelledby'] === titleId);
const byType = (tree, type) => nodes(tree).filter(node => node.type === type);
const link = (tree, label) => links(tree).find(node => clean(node) === label);
const srcs = tree => nodes(tree).filter(node => node.props?.src).map(node => node.props.src);
const cards = block => byType(block, 'article').map(card => [clean(byType(card, 'h3')[0]), clean(byType(card, 'p')[0])]);

const h = harness();
const { SERVICE_CATEGORIES, serviceCategory } = h.load('src/data/serviceCategories/index.ts');
const { CUSTOM_LAYOUTS } = h.load('src/components/services/layouts/index.ts');
const { whatsAppMessageUrl } = h.load('src/lib/enquiry.ts');
const page = h.load('src/app/servicios/[categoria]/page.tsx');
const SLUG = 'sistemas-de-gestion';
const render = async () => expand(await page.default({ params: Promise.resolve({ categoria: SLUG }) }));
const art = name => `/images/services/sistemas-de-gestion/${name}.webp`;
const CONTACT = '/contacto?servicio=sistemas-de-gestion';
const CAPTION = 'Ejemplo ilustrativo · Datos de muestra';

// S4: the mockup questions with the existing answers verbatim (Q2 rewords the existing module question).
const FAQ = [
  ['¿Debo reemplazar todas mis herramientas?', 'No necesariamente. Primero revisamos cuáles conviene conservar, cuáles pueden integrarse y qué procesos requieren una solución nueva.'],
  ['¿Podemos construirlo por módulos?', 'Sí, podemos proponer una primera versión con los procesos prioritarios y definir ampliaciones posteriores, según la arquitectura y el alcance acordados.'],
  ['¿Cómo se calcula el presupuesto?', 'Revisamos los procesos, roles de usuario, módulos, integraciones y necesidades de implementación. Con esa información preparamos una propuesta.'],
];

test('S1 sistemas-de-gestion gets its own layout in the edge-to-edge wrapper with a compact closing and unchanged metadata', async () => {
  assert.equal(CUSTOM_LAYOUTS[SLUG].name, 'SistemasLayout');
  const raw = await page.default({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(raw.props.footer.props.showClosing, false, 'compact closing');
  assert.equal(raw.props.children.props.className, undefined, 'edge-to-edge wrapper');
  const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(meta.title, 'Software de gestión a medida | TreesSet Developers');
  assert.equal(meta.description, 'Creamos sistemas de gestión a medida para organizar procesos, coordinar equipos y centralizar información. Define tu proyecto con TreesSet Developers.');
  assert.equal(meta.alternates.canonical, '/servicios/sistemas-de-gestion');
  assert.equal(SERVICE_CATEGORIES.length, 16);
  // Shared consumers keep reading the untouched data shapes.
  const category = serviceCategory(SLUG);
  assert.equal(category.label, 'Sistemas de gestión');
  assert.equal(`${category.hero.title} ${category.hero.highlight}`, 'Software de gestión a medida para empresas');
  assert.deepEqual(Array.from(category.related.slugs), ['automatizacion']);
  assert.equal(category.faq.items.length, 4);
});

test('S2 hero follows the mockup with contextual quote, in-page modules anchor and illustrative art', async () => {
  const tree = await render();
  assert.equal(byType(tree, 'h1').length, 1, 'one h1');
  const h1 = byType(tree, 'h1')[0];
  assert.equal(clean(h1), 'Menos tareas dispersas. Más control de tu negocio.');
  assert.deepEqual(byType(h1, 'span').map(clean), ['Más control'], 'highlight');
  const hero = byType(tree, 'header').find(node => nodes(node).includes(h1));
  const crumbs = nodes(hero).find(node => node.props?.['aria-label'] === 'Ruta de navegación');
  assert.deepEqual(links(crumbs).map(node => [clean(node), node.props.href]), [['Inicio', '/'], ['Servicios', '/servicios']]);
  assert.equal(clean(nodes(crumbs).find(node => node.props?.['aria-current'] === 'page')), 'Sistemas de gestión');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'SOFTWARE A MEDIDA'), 'badge');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'Conecta procesos, personas e información en un sistema diseñado para tu operación.'), 'lead');
  assert.equal(link(hero, 'Hablemos de mi operación').props.href, CONTACT);
  assert.equal(link(hero, 'Explorar módulos').props.href, '#modulos');
  assert.equal(section(tree, 'modules-title').props.id, 'modulos', 'anchor target');
  assert.deepEqual(srcs(hero), [art('hero')]);
  assert.equal(clean(byType(hero, 'figcaption')[0]), CAPTION);
});

test('S3 S4 sections follow the mockup order and copy with qualified claims', async () => {
  const tree = await render(), all = nodes(tree);
  assert.deepEqual(byType(tree, 'h2').map(clean), [
    'Tu operación, conectada en un solo lugar.', 'Los módulos que tu empresa necesita.',
    'Empieza por lo que más te cueste controlar.', 'Primero entendemos tu negocio.',
    'Antes de dar el siguiente paso.', 'Servicios relacionados', '¿Qué proceso te está quitando más tiempo?',
  ]);
  const ids = ['connected-title', 'modules-title', 'start-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'];
  const positions = ids.map(id => all.indexOf(section(tree, id)));
  assert.ok(positions.every(index => index >= 0), 'every section rendered');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'mockup order');

  const connected = section(tree, 'connected-title');
  assert.ok(byType(connected, 'p').some(node => clean(node) === 'Deja de buscar información entre chats, archivos y hojas de cálculo.'));
  assert.deepEqual(cards(connected), [
    ['Información centralizada', 'Registra y consulta pedidos, recursos, tareas y procesos en un solo sistema.'],
    ['Responsables claros', 'Asigna cada proceso o tarea a una persona o equipo, con fechas y prioridad.'],
    ['Seguimiento visible', 'Conoce el estado de cada proceso y su avance, desde el inicio hasta la finalización.'],
  ]);
  assert.deepEqual(srcs(connected), ['registros', 'asignacion', 'seguimiento'].map(art));

  const modules = section(tree, 'modules-title');
  assert.ok(byType(modules, 'p').some(node => clean(node) === 'El alcance se define según tu operación.'));
  assert.deepEqual(srcs(modules), [art('kanban')]);
  assert.deepEqual(cards(modules), [
    ['Panel administrativo', 'Administra la operación y la configuración general.'],
    ['Usuarios y permisos', 'Define roles y niveles de acceso.'],
    ['Procesos e inventario', 'Gestiona pedidos, servicios, recursos y existencias.'],
    ['Estados y seguimiento', 'Controla el estado, los responsables y el registro de cambios de cada proceso.'],
    ['Reportes y exportaciones', 'Consulta resultados y exporta la información.'],
    ['Integraciones', 'Conecta tu sistema con otras herramientas que ya usas, cuando sea técnicamente viable.'],
  ]);

  const start = section(tree, 'start-title');
  assert.deepEqual(cards(start), [
    ['Pedidos y servicios', 'Gestiona solicitudes, aprobaciones y entregas de forma ordenada.'],
    ['Inventario y recursos', 'Controla existencias, movimientos y disponibilidad de recursos.'],
    ['Tareas y equipos', 'Asigna tareas, organiza el trabajo del equipo y da seguimiento al avance.'],
  ]);
  assert.deepEqual(srcs(start), ['solicitud', 'inventario', 'tareas'].map(art));
  assert.ok(byType(start, 'p').some(node => clean(node) === 'Podemos desarrollar una primera versión y ampliar por etapas.'));

  const process = section(tree, 'process-title');
  assert.deepEqual(byType(process, 'li').map(item => [clean(byType(item, 'h3')[0]), clean(byType(item, 'p')[0])]), [
    ['01 Descubrimos', 'Conocemos tu operación, procesos y necesidades reales.'],
    ['02 Definimos', 'Priorizamos lo más importante y diseñamos la solución contigo.'],
    ['03 Desarrollamos', 'Construimos tu sistema de forma iterativa, con visibilidad y ajustes.'],
    ['04 Lanzamos', 'Ponemos en operación la primera versión acordada.'],
  ]);

  const related = section(tree, 'relacionados-title');
  assert.deepEqual(links(related).filter(node => String(node.props.href).startsWith('/servicios/')).map(node => [clean(node), node.props.href]),
    [['Conecta tu gestión con Automatización empresarial', '/servicios/automatizacion']]);

  const closing = section(tree, 'quote-title');
  assert.equal(nodes(tree).filter(node => node.props?.['data-service-closing'] !== undefined).length, 1, 'single closing');
  assert.notEqual(closing.props['data-service-closing'], undefined, 'closing marked');
  assert.ok(byType(closing, 'p').some(node => clean(node) === 'Conversemos sobre tu operación y cómo un sistema de gestión puede ayudarte a tener más control.'));
  assert.equal(link(closing, 'Cotizar mi sistema').props.href, CONTACT);
  const whatsapp = links(tree).filter(node => String(node.props.href).startsWith('https://wa.me/'));
  assert.equal(whatsapp.length, 1, 'one WhatsApp link');
  assert.ok(nodes(closing).includes(whatsapp[0]), 'WhatsApp in the closing');
  assert.equal(whatsapp[0].props.href, whatsAppMessageUrl(serviceCategory(SLUG).cta.whatsapp));
  assert.match(whatsapp[0].props.rel, /noopener/);
  assert.deepEqual(links(tree).filter(node => String(node.props.href).startsWith('/contacto')).map(node => [clean(node), node.props.href]),
    [['Hablemos de mi operación', CONTACT], ['Cotizar mi sistema', CONTACT]]);
});

test('S4 FAQ shows the three mockup questions with existing answers, mirrored once in FAQPage JSON-LD', async () => {
  const tree = await render();
  const faq = section(tree, 'preguntas-servicio-title');
  const details = byType(faq, 'details');
  assert.deepEqual(details.map(item => [clean(byType(item, 'summary')[0]), clean(byType(item, 'p')[0])]), FAQ);
  const data = Array.from(serviceCategory(SLUG).faq.items, item => item.answer);
  for (const [, answer] of FAQ) assert.ok(data.includes(answer), 'answer reused verbatim from data');
  const schemas = byType(tree, 'script').map(node => JSON.parse(node.props.dangerouslySetInnerHTML.__html));
  assert.equal(schemas.length, 1);
  assert.deepEqual(schemas[0], {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([name, answer]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  });
});

test('S4 visible text has no prices, durations or unbacked claims; all art is captioned illustrative; one Ver planes', async () => {
  const tree = await render(), copy = clean(tree);
  for (const pattern of [/\$\s?\d/, /\bCOP\b/, /\d+\s*(semanas?|d[ií]as?|mes(es)?|horas?)\b/i, /\d+\s*%/, /ilimitad|garantiz/i, /tiempo real/i, /acompañamos/i]) assert.doesNotMatch(copy, pattern);
  const figures = byType(tree, 'figure');
  const images = byType(tree, 'next/image');
  assert.equal(images.length, 8, 'hero, three connected, kanban, three starts');
  for (const image of images) {
    assert.match(image.props.src, /^\/images\/services\/sistemas-de-gestion\/(seguimiento|registros|asignacion|hero|tareas|inventario|kanban|solicitud)\.webp$/);
    assert.match(image.props.alt, /^Vista conceptual: .+\. Datos de muestra\.$/, image.props.src);
    for (const pattern of [/\d+\s*%/, /tiempo real|ilimitad|garantiz/i]) assert.doesNotMatch(image.props.alt, pattern);
    const figure = figures.find(node => nodes(node).includes(image));
    assert.ok(figure, `${image.props.src} inside a figure`);
    assert.equal(clean(byType(figure, 'figcaption')[0]), CAPTION, image.props.src);
  }
  assert.equal(new Set(srcs(tree)).size, 8, 'each export used once');
  const plans = links(tree).filter(node => node.props.href === '/planes');
  assert.deepEqual(plans.map(clean), ['Ver planes']);
  const block = nodes(tree).find(node => node.props?.['data-plans-link'] !== undefined);
  assert.ok(nodes(block).includes(plans[0]));
  assert.match(clean(block), /¿Buscas un plan\?/);
  assert.equal(byType(tree, 'button').length, 0, 'artwork is not a working app');
});

test('S5 all eight derived illustrations are real WebP files', () => {
  for (const name of ['seguimiento', 'registros', 'asignacion', 'hero', 'tareas', 'inventario', 'kanban', 'solicitud']) {
    const file = 'public' + art(name);
    assert.ok(existsSync(file), `asset exists: ${file}`);
    const bytes = readFileSync(file);
    assert.ok(bytes.length > 2000, `nonempty: ${file}`);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', file);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', file);
  }
});

test('S6 isolated CSS scopes typography, focus, navbar clearance, anchors and reduced-motion scrolling', () => {
  const css = readFileSync('src/components/services/layouts/SistemasLayout.module.css', 'utf8');
  assert.match(css, /font-family: var\(--font-outfit\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /scroll-margin-top: 94px/);
  assert.match(css, /padding-top: 76px/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /:global\(html\):has\(\.root\) \{\s*scroll-behavior: auto;/);
  assert.match(readFileSync('src/components/services/layouts/SistemasLayout.tsx', 'utf8'), /from '\.\/SistemasLayout\.module\.css'/);
  assert.doesNotMatch(readFileSync('src/components/services/layouts/CustomLayouts.module.css', 'utf8'), /\.sistemas/);
});

// The /servicios card reads category.hero: the mockup hero lives in the layout so the shared card keeps its base copy.
test('S1 sistemas redesign preserves the shared services card', () => {
  const { ServiceCategories } = h.load('src/components/services/ServiceCategories.tsx');
  const tree = expand(ServiceCategories());
  const card = links(tree).find(node => node.props.href === '/servicios/sistemas-de-gestion');
  assert.ok(card, 'sistemas card');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryLabel')), 'Sistemas de gestión');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryText')), 'Software de gestión a medida para empresas');
});
