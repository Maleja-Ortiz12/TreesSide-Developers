import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/reservas-service.md S1-S6: render the public reservas-y-citas route without a server (same harness as sistemas).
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
const { FEATURED_PROJECTS } = h.load('src/data/content.ts');
const { whatsAppMessageUrl } = h.load('src/lib/enquiry.ts');
const page = h.load('src/app/servicios/[categoria]/page.tsx');
const SLUG = 'reservas-y-citas';
const render = async () => expand(await page.default({ params: Promise.resolve({ categoria: SLUG }) }));
const art = name => `/images/services/reservas-y-citas/${name}.webp`;
const ART = ['hero', 'horario', 'equipo', 'detalle', 'reserva', 'profesional'];
const CONTACT = '/contacto?servicio=reservas-y-citas';
const CAPTION = 'Interfaz ilustrativa · Datos de ejemplo';
const CAPTURE = '/images/projects/uptownhair.webp';

// S4: the three mockup questions answered verbatim by the existing data (the recordatorios item stays in data only).
const FAQ = [
  ['¿Reserva directa o solicitud?', 'Las dos opciones son posibles. Puedes confirmar cada solicitud o permitir reservas directas en los horarios disponibles, según tus políticas.'],
  ['¿Puedo gestionar varias sedes?', 'Sí. La agenda puede organizarse por sede y por profesional, cada uno con su disponibilidad y los servicios que presta.'],
  ['¿Cómo se manejan cambios y cancelaciones?', 'Definimos contigo tus políticas de reserva: con cuánta anticipación se puede cancelar o reprogramar y quién puede hacerlo.'],
];

test('S1 reservas-y-citas gets its own layout in the edge-to-edge wrapper with a compact closing and unchanged metadata and data', async () => {
  assert.equal(CUSTOM_LAYOUTS[SLUG].name, 'ReservasLayout');
  const raw = await page.default({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(raw.props.footer.props.showClosing, false, 'compact closing');
  assert.equal(raw.props.children.props.className, undefined, 'edge-to-edge wrapper');
  const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(meta.title, 'Sistema de reservas y citas en línea | TreesSet Developers');
  assert.equal(meta.description, 'Creamos agendas en línea con servicios, profesionales y disponibilidad para recibir solicitudes de reserva. Recordatorios y pagos, según el alcance.');
  assert.equal(meta.alternates.canonical, '/servicios/reservas-y-citas');
  assert.equal(SERVICE_CATEGORIES.length, 16);
  // Shared consumers keep reading the untouched data shapes (card hero, enquiry plan labels, FAQ, related).
  const category = serviceCategory(SLUG);
  assert.equal(`${category.hero.title} ${category.hero.highlight}`, 'Agenda de reservas y citas en línea');
  assert.deepEqual(Array.from(category.plans.items, plan => plan.name), ['Agenda digital', 'Agenda administrable', 'Reservas conectadas']);
  assert.deepEqual(Array.from(category.related.slugs), ['sistemas-de-gestion', 'automatizacion']);
  assert.equal(category.faq.items.length, 4);
});

test('S1 reservas redesign preserves the shared services card', () => {
  const { ServiceCategories } = h.load('src/components/services/ServiceCategories.tsx');
  const tree = expand(ServiceCategories());
  const card = links(tree).find(node => node.props.href === '/servicios/reservas-y-citas');
  assert.ok(card, 'reservas card');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryLabel')), 'Reservas y citas');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryText')), 'Agenda de reservas y citas en línea');
});

test('S2 hero follows the mockup with contextual quote, how-it-works anchor and illustrative art', async () => {
  const tree = await render();
  assert.equal(byType(tree, 'h1').length, 1, 'one h1');
  const h1 = byType(tree, 'h1')[0];
  assert.equal(clean(h1), 'Que reservar sea fácil. Y organizarte también.');
  assert.deepEqual(byType(h1, 'span').map(clean), ['Y organizarte también.'], 'highlight');
  const hero = byType(tree, 'header').find(node => nodes(node).includes(h1));
  const crumbs = nodes(hero).find(node => node.props?.['aria-label'] === 'Ruta de navegación');
  assert.deepEqual(links(crumbs).map(node => [clean(node), node.props.href]), [['Inicio', '/'], ['Servicios', '/servicios']]);
  assert.equal(clean(nodes(crumbs).find(node => node.props?.['aria-current'] === 'page')), 'Reservas y citas');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'AGENDAS A MEDIDA'), 'eyebrow');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'Tus clientes eligen servicio y horario. Tu equipo gestiona las citas desde una sola agenda.'), 'lead');
  assert.equal(link(hero, 'Cotizar mi agenda').props.href, CONTACT);
  assert.equal(link(hero, 'Ver cómo funciona').props.href, '#como-funciona');
  assert.equal(section(tree, 'flow-title').props.id, 'como-funciona', 'anchor target');
  assert.deepEqual(srcs(hero), [art('hero')]);
  assert.equal(clean(byType(hero, 'figcaption')[0]), CAPTION);
});

test('S3 S4 sections follow the mockup order and copy with qualified claims', async () => {
  const tree = await render(), all = nodes(tree);
  assert.deepEqual(byType(tree, 'h2').map(clean), [
    'Menos mensajes cruzados. Más claridad en tu agenda.', 'Una reserva sencilla, de principio a fin.',
    'Tu equipo, coordinado en una sola vista.', 'Amplía tu agenda cuando lo necesites.',
    'Una experiencia relacionada: UptownHair', 'Diseñamos la agenda alrededor de tu atención.',
    'Preguntas frecuentes', 'Servicios relacionados', '¿Cómo organizas hoy tus citas?',
  ]);
  const ids = ['clarity-title', 'flow-title', 'team-title', 'extend-title', 'references-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'];
  const positions = ids.map(id => all.indexOf(section(tree, id)));
  assert.ok(positions.every(index => index >= 0), 'every section rendered');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'mockup order');

  const clarity = section(tree, 'clarity-title');
  assert.deepEqual(cards(clarity), [
    ['Horarios visibles', 'Tus clientes ven los horarios disponibles y eligen el que mejor les funciona.'],
    ['Cada profesional, su agenda', 'Organiza las citas por profesional para una mejor coordinación.'],
    ['Cambios organizados', 'Reprograma o cancela citas según tus reglas y mantén tu agenda al día.'],
  ]);
  assert.deepEqual(srcs(clarity), ['horario', 'equipo', 'detalle'].map(art));

  const flow = section(tree, 'flow-title');
  assert.ok(byType(flow, 'p').some(node => clean(node) === 'Reserva directa o confirmación manual, según tus reglas.'));
  assert.deepEqual(byType(flow, 'li').map(clean), ['01 Elige el servicio', '02 Selecciona fecha y hora', '03 Envía tu solicitud']);
  assert.deepEqual(srcs(flow), [art('reserva')]);

  const team = section(tree, 'team-title');
  assert.deepEqual(srcs(team), [art('profesional')]);
  assert.deepEqual(cards(team), [
    ['Servicios y duración', 'Define tus servicios y el tiempo de cada cita.'],
    ['Profesionales y sedes', 'Organiza tu equipo y, si lo necesitas, varias sedes.'],
    ['Disponibilidad y descansos', 'Configura tus horarios de atención y pausas del equipo.'],
    ['Confirmaciones y cambios', 'Gestiona confirmaciones, reprogramaciones y cancelaciones desde un solo lugar.'],
  ]);

  const extend = section(tree, 'extend-title');
  assert.deepEqual(cards(extend), [
    ['Recordatorios', 'Envía avisos de la cita a tus clientes.'],
    ['Anticipos', 'Solicita un pago anticipado según tus reglas.'],
    ['Calendarios externos', 'Conecta tu agenda con calendarios externos, según alcance.'],
  ]);
  assert.ok(byType(extend, 'p').some(node => clean(node) === 'Funciones opcionales según alcance. Las integraciones pueden tener costos de terceros.'));

  const process = section(tree, 'process-title');
  assert.deepEqual(byType(process, 'li').map(item => [clean(byType(item, 'h3')[0]), clean(byType(item, 'p')[0])]), [
    ['01 Conocemos tu atención', 'Entendemos tus servicios y operación.'],
    ['02 Definimos reglas', 'Acordamos horarios, confirmación y cambios.'],
    ['03 Construimos', 'Desarrollamos tu agenda a medida.'],
    ['04 Probamos reservas', 'Validamos el flujo contigo antes de lanzar.'],
  ]);

  const related = section(tree, 'relacionados-title');
  assert.deepEqual(links(related).filter(node => String(node.props.href).startsWith('/servicios/')).map(node => [clean(node), node.props.href]), [
    ['Conecta tu agenda con Sistemas de gestión', '/servicios/sistemas-de-gestion'],
    ['Conecta tu agenda con Automatización empresarial', '/servicios/automatizacion'],
  ]);

  const closing = section(tree, 'quote-title');
  assert.equal(nodes(tree).filter(node => node.props?.['data-service-closing'] !== undefined).length, 1, 'single closing');
  assert.notEqual(closing.props['data-service-closing'], undefined, 'closing marked');
  assert.ok(byType(closing, 'p').some(node => clean(node) === 'Cuéntanos tus servicios, profesionales y reglas de atención.'));
  assert.equal(link(closing, 'Quiero ordenar mi agenda').props.href, CONTACT);
  const whatsapp = links(tree).filter(node => String(node.props.href).startsWith('https://wa.me/'));
  assert.equal(whatsapp.length, 1, 'one WhatsApp link');
  assert.ok(nodes(closing).includes(whatsapp[0]), 'WhatsApp in the closing');
  assert.equal(whatsapp[0].props.href, whatsAppMessageUrl(serviceCategory(SLUG).cta.whatsapp));
  assert.match(whatsapp[0].props.rel, /noopener/);
  assert.deepEqual(links(tree).filter(node => String(node.props.href).startsWith('/contacto')).map(node => [clean(node), node.props.href]),
    [['Cotizar mi agenda', CONTACT], ['Quiero ordenar mi agenda', CONTACT]]);
});

test('S3 UptownHair block shows the real capture, the existing project link and the personal-project disclosure', async () => {
  const tree = await render();
  const block = section(tree, 'references-title');
  const project = FEATURED_PROJECTS.find(item => item.id === 'equipo-uptownhair');
  assert.ok(project && !project.experience, 'own catalogue project');
  assert.ok(project.authors.some(author => author.name === 'María Alejandra Ortiz Páez'), 'authorship backed by the catalogue');
  assert.equal(clean(byType(block, 'h2')[0]), 'Una experiencia relacionada: UptownHair');
  const copy = byType(block, 'p').map(clean);
  assert.ok(copy.includes('Aplicación de reservas para salones de belleza de María Alejandra Ortiz Páez.'));
  assert.ok(copy.includes(serviceCategory(SLUG).references.lead), 'existing disclosure kept verbatim');
  assert.match(serviceCategory(SLUG).references.lead, /proyecto personal.*No es un proyecto para clientes\./);
  assert.ok(nodes(block).some(node => ['p', 'span'].includes(node.type) && clean(node) === 'Proyecto personal del equipo'), 'badge');
  assert.equal(link(block, 'Conocer el proyecto').props.href, '/proyectos#equipo-uptownhair');
  assert.deepEqual(srcs(block), [CAPTURE]);
  assert.equal(project.image, CAPTURE);
  assert.match(byType(block, 'next/image')[0].props.alt, /^Captura de UptownHair/);
  assert.equal(clean(byType(block, 'figcaption')[0]), 'Captura del proyecto');
});

test('S4 FAQ shows the three mockup questions with existing answers, mirrored once in FAQPage JSON-LD', async () => {
  const tree = await render();
  const faq = section(tree, 'preguntas-servicio-title');
  const details = byType(faq, 'details');
  assert.equal(details.length, 3);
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

test('S4 a missing source FAQ answer fails loudly instead of silently shrinking the FAQ', () => {
  const category = serviceCategory(SLUG);
  const items = category.faq.items.filter(item => item.question !== '¿Puedo manejar varias sedes y profesionales?');
  assert.throws(() => CUSTOM_LAYOUTS[SLUG]({ category: { ...category, faq: { ...category.faq, items } } }), /¿Puedo manejar varias sedes y profesionales\?/);
});

test('S4 visible text and alts carry no prices, durations, art-only modules or unbacked claims; one Ver planes', async () => {
  const tree = await render(), copy = clean(tree);
  for (const pattern of [/\$\s?\d/, /\bCOP\b/, /\d+\s*(min|semanas?|d[ií]as?|mes(es)?|horas?)\b/i, /\d+\s*%/, /ilimitad|garantiz|tiempo real/i,
    /reportes|informes|nueva cita|notificaci|solicitud recibida|Google|pagos? en l[ií]nea/i]) assert.doesNotMatch(copy, pattern);
  const closing = section(tree, 'quote-title');
  assert.doesNotMatch(clean(nodes(tree).filter(node => node.type === 'section' && node !== closing)), /WhatsApp/, 'no WhatsApp claim outside the closing');
  const figures = byType(tree, 'figure');
  const images = byType(tree, 'next/image').filter(image => image.props.src !== CAPTURE);
  assert.deepEqual(images.map(image => image.props.src), ART.map(art), 'each export used once in mockup order');
  for (const image of images) {
    assert.match(image.props.alt, /^Vista conceptual: .+\. Datos de ejemplo\.$/, image.props.src);
    assert.doesNotMatch(image.props.alt, /\d|reportes|clientes|nueva cita|notificaci|solicitud recibida|garantiz/i, image.props.src);
    const figure = figures.find(node => nodes(node).includes(image));
    assert.ok(figure, `${image.props.src} inside a figure`);
    assert.equal(clean(byType(figure, 'figcaption')[0]), CAPTION, image.props.src);
  }
  const plans = links(tree).filter(node => node.props.href === '/planes');
  assert.deepEqual(plans.map(clean), ['Ver planes']);
  const block = nodes(tree).find(node => node.props?.['data-plans-link'] !== undefined);
  assert.ok(nodes(block).includes(plans[0]));
  assert.match(clean(block), /¿Buscas un plan\?/);
  assert.equal(byType(tree, 'button').length, 0, 'artwork is not a working app');
});

test('S5 the six derived illustrations are real WebP files within 1536px, keeping alpha on the device exports', () => {
  for (const name of ART) {
    const file = 'public' + art(name);
    assert.ok(existsSync(file), `asset exists: ${file}`);
    const bytes = readFileSync(file);
    assert.ok(bytes.length > 2000, `nonempty: ${file}`);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', file);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', file);
    if (['hero', 'reserva'].includes(name)) {
      assert.equal(bytes.toString('ascii', 12, 16), 'VP8X', `${file} extended header`);
      assert.ok(bytes[20] & 0x10, `${file} keeps alpha`);
      assert.ok(bytes.readUIntLE(24, 3) + 1 <= 1536, `${file} width`);
    }
  }
});

test('S5 S6 typed art keys and isolated CSS with commented navbar clearance, anchors, focus and reduced-motion scrolling', () => {
  const source = readFileSync('src/components/services/layouts/ReservasLayout.tsx', 'utf8');
  assert.match(source, /from '\.\/ReservasLayout\.module\.css'/);
  assert.match(source, /\} as const;\s*type ArtKey = keyof typeof ART;/);
  assert.match(source, /satisfies ServiceCategory\['hero'\]/);
  const css = readFileSync('src/components/services/layouts/ReservasLayout.module.css', 'utf8');
  assert.match(css, /font-family: var\(--font-outfit\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\/\*[^*]*76px[^*]*\*\/\s*scroll-margin-top: 94px;/, 'commented anchor clearance');
  assert.match(css, /\/\*[^*]*76px[^*]*\*\/\s*padding-top: 76px;/, 'commented hero clearance');
  assert.doesNotMatch(css, /!important/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /:global\(html\):has\(\.root\) \{\s*scroll-behavior: auto;/);
  assert.doesNotMatch(readFileSync('src/components/services/layouts/CustomLayouts.module.css', 'utf8'), /\.reservas/);
});
