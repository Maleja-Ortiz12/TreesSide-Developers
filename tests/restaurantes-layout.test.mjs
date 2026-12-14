import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/restaurantes-operacion.md S1-S6: render the public restaurantes route without a server (same harness as datos).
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

const h = harness();
const { SERVICE_CATEGORIES, serviceCategory } = h.load('src/data/serviceCategories/index.ts');
const { CUSTOM_LAYOUTS } = h.load('src/components/services/layouts/index.ts');
const { whatsAppMessageUrl } = h.load('src/lib/enquiry.ts');
const page = h.load('src/app/servicios/[categoria]/page.tsx');
const render = async slug => expand(await page.default({ params: Promise.resolve({ categoria: slug }) }));
const art = n => `/images/services/restaurantes/operacion/${n}.webp`;
const CONTACT = '/contacto?servicio=restaurantes';

// Exact qualified FAQ copy from S5; visible answers and structured data must agree.
const FAQ = [
  [
    "¿Puedo usarlo desde una tablet o computador?",
    "Definimos contigo los dispositivos desde los que necesitas trabajar. La compatibilidad de las funciones operativas con tu tablet o computador se valida dentro del alcance del proyecto."
  ],
  [
    "¿Se puede conectar con mi página o carta digital?",
    "Podemos desarrollar una web y carta digital con pedidos en línea, y conectar los pedidos con cocina y bar según el alcance. Si ya tienes una página o carta, evaluamos la integración antes de incluirla en la propuesta. Los pagos en línea se acuerdan por separado."
  ],
  [
    "¿Puedo comenzar con algunos módulos?",
    "Sí. Podemos definir una primera versión con las funciones que necesitas hoy, por ejemplo web, menú y contacto por WhatsApp, y evaluar nuevas funciones más adelante. El alcance y las conexiones de cada etapa se acuerdan antes de iniciar."
  ]
];

test('S1 restaurantes keeps its custom layout and joins only ecommerce and datos in the edge-to-edge wrapper', async () => {
  assert.equal(CUSTOM_LAYOUTS.restaurantes.name, 'RestaurantLayout');
  const raw = await page.default({ params: Promise.resolve({ categoria: 'restaurantes' }) });
  assert.equal(raw.props.footer.props.showClosing, false, 'compact closing');
  assert.equal(raw.props.children.props.className, undefined, 'edge-to-edge wrapper');
  const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: 'restaurantes' }) });
  assert.equal(meta.title, 'Desarrollo web para restaurantes | TreesSet Developers');
  assert.equal(meta.alternates.canonical, '/servicios/restaurantes');
  assert.equal(SERVICE_CATEGORIES.length, 16);
});

test('S2 hero follows the mockup copy with contextual quote, in-page anchor and illustrative art', async () => {
  const tree = await render('restaurantes');
  assert.equal(byType(tree, 'h1').length, 1, 'one h1');
  assert.equal(clean(byType(tree, 'h1')[0]), 'Pedidos, caja y cocina. Todo conectado.');
  const hero = byType(tree, 'header').find(node => nodes(node).includes(byType(tree, 'h1')[0]));
  const crumbs = nodes(hero).find(node => node.props?.['aria-label'] === 'Ruta de navegación');
  assert.deepEqual(links(crumbs).map(node => [clean(node), node.props.href]), [['Inicio', '/'], ['Servicios', '/servicios']]);
  assert.equal(clean(nodes(crumbs).find(node => node.props?.['aria-current'] === 'page')), 'Restaurantes');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'TECNOLOGÍA PARA RESTAURANTES'), 'eyebrow');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'Una app o web para coordinar tu restaurante, desde que entra el pedido hasta el cierre de caja.'), 'lead');
  assert.equal(link(hero, 'Hablemos de mi restaurante').props.href, CONTACT);
  assert.equal(link(hero, 'Ver cómo funciona').props.href, '#como-funciona');
  assert.ok(nodes(tree).some(node => node.type === 'section' && node.props.id === 'como-funciona'), 'anchor target');
  assert.deepEqual(srcs(hero), [art('hero')]);
  assert.equal(clean(byType(hero, 'figcaption')[0]), 'Interfaz ilustrativa · Datos de ejemplo');
});

test('S2 S3 operational areas, flow, menu and growth follow the mockup', async () => {
  const tree = await render('restaurantes'), all = nodes(tree);
  assert.deepEqual(byType(tree, 'h2').map(clean), [
    'Una sola operación. Cuatro áreas conectadas.', 'Así fluye un pedido en tu restaurante.',
    'Tu menú también puede recibir pedidos.', 'Empieza con lo que tu restaurante necesita.',
    'Una referencia real: La Lupe.', 'Preguntas frecuentes', 'Que cada pedido llegue a donde debe.',
  ]);
  const ids = ['areas-title', 'flow-title', 'menu-title', 'growth-title', 'lupe-title', 'preguntas-servicio-title', 'quote-title'];
  const positions = ids.map(id => all.indexOf(section(tree, id)));
  assert.ok(positions.every(index => index >= 0));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.deepEqual(byType(section(tree, 'areas-title'), 'h3').map(clean), ['Pedidos', 'Administración', 'Caja', 'Cocina']);
  assert.deepEqual(srcs(section(tree, 'areas-title')), ['pedidos', 'admin', 'caja', 'cocina'].map(art));
  const flow = section(tree, 'flow-title');
  assert.equal(flow.props.id, 'como-funciona');
  assert.deepEqual(byType(flow, 'li').map(clean), ['01 Entra el pedido', '02 Cocina lo recibe', '03 Se prepara y entrega', '04 Se cobra y registra']);
  assert.deepEqual(srcs(flow), ['cocina', 'caja'].map(art));
  assert.ok(clean(flow).includes('Ejemplo de flujo · Funciones según alcance'));
  assert.ok(clean(flow).includes('Los estados, métodos de pago y el proceso de cierre de caja se definen según alcance.'));
  const menu = section(tree, 'menu-title');
  assert.deepEqual(srcs(menu), ['foto', 'menu'].map(art));
  assert.ok(clean(menu).includes('Integraciones, pagos en línea y domicilios se cotizan según alcance.'));
  assert.deepEqual(byType(section(tree, 'growth-title'), 'li').map(clean), ['Un local', 'Varias sedes', 'Crecimiento por módulos']);
  assert.ok(clean(section(tree, 'growth-title')).includes('Definimos contigo los módulos, roles y conexiones antes de desarrollar.'));
  for (const old of ['journey-title', 'identity-title', 'process-title']) assert.equal(section(tree, old), undefined);
  const closing = section(tree, 'quote-title');
  assert.equal(nodes(tree).filter(node => node.props?.['data-service-closing'] !== undefined).length, 1);
  assert.equal(clean(byType(closing, 'h2')[0]), 'Que cada pedido llegue a donde debe.');
  assert.ok(clean(closing).includes('Cuéntanos cómo funcionan hoy tus pedidos, caja y cocina.'));
  assert.equal(link(closing, 'Cotizar mi solución').props.href, CONTACT);
  assert.equal(link(closing, 'WhatsApp').props.href, whatsAppMessageUrl(serviceCategory('restaurantes').cta.whatsapp));
});

test('S5 FAQ shows the three qualified questions and answers, mirrored once in FAQPage JSON-LD', async () => {
  const tree = await render('restaurantes');
  const faq = section(tree, 'preguntas-servicio-title');
  const details = byType(faq, 'details');
  assert.deepEqual(details.map(item => [clean(byType(item, 'summary')[0]), clean(byType(item, 'p')[0])]), FAQ);
  assert.deepEqual(Array.from(serviceCategory('restaurantes').faq.items, item => [item.question, item.answer]), FAQ);
  const schemas = byType(tree, 'script').map(node => JSON.parse(node.props.dangerouslySetInnerHTML.__html));
  assert.equal(schemas.length, 1);
  assert.deepEqual(schemas[0], {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([name, answer]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  });
  assert.ok(byType(faq, 'p').some(node => clean(node) === 'Dominio, servicios externos y mantenimiento se detallan en la propuesta.'));
});

test('S4 La Lupe stays within its delivered scope with real image, case and site links', async () => {
  const tree = await render('restaurantes');
  const block = section(tree, 'lupe-title');
  assert.ok(byType(block, 'p').some(node => clean(node) === 'WEB PARA RESTAURANTE MEXICANO'));
  assert.ok(byType(block, 'p').some(node => clean(node) === 'Presentación del restaurante, menú, platos destacados y consultas de catering por WhatsApp.'));
  assert.equal(link(block, 'Ver proyecto La Lupe').props.href, '/casos/la-lupe');
  assert.equal(link(block, 'Quiero una web similar').props.href, CONTACT);
  const external = links(block).filter(node => node.props.href === 'https://lalupe.co/');
  assert.equal(external.length, 1, 'external site kept');
  assert.match(external[0].props.rel, /noopener/);
  const images = byType(block, 'next/image');
  assert.deepEqual(images.map(image => image.props.src), ['/images/projects/la-lupe.webp']);
  assert.match(images[0].props.alt, /La Lupe/);
  assert.doesNotMatch(clean(block), /panel|pedido|pago|inventario|cocina|reporte|módulo/i, 'no undelivered features tied to La Lupe');
  for (const claim of nodes(tree).filter(node => ['p', 'li', 'h2', 'h3', 'summary', 'figcaption'].includes(node.type) && text(node).includes('La Lupe'))) {
    assert.doesNotMatch(clean(claim), /panel|pedido|pago|inventario|cocina/i, clean(claim));
  }
  for (const image of byType(tree, 'next/image')) if (/La Lupe/.test(image.props.alt)) assert.equal(image.props.src, '/images/projects/la-lupe.webp');
});

test('S4 visible text has no prices, durations or unbacked claims; BRASA art is labelled illustrative; one Ver planes', async () => {
  const tree = await render('restaurantes'), copy = clean(tree);
  for (const pattern of [/\$\s?\d/, /\bCOP\b/, /\d+\s*(semanas?|d[ií]as?|mes(es)?|horas?)\b/i, /garantiz|testimonio|\d+\s*%/i, /cómo llegar/i, /Pedidos y estados/]) assert.doesNotMatch(copy, pattern);
  const figures = byType(tree, 'figure');
  const serviceImages = byType(tree, 'next/image').filter(image => String(image.props.src).startsWith('/images/services/'));
  assert.equal(serviceImages.length, 9, 'hero, four areas, flow pair, food and menu');
  for (const image of serviceImages) {
    assert.match(image.props.src, /^\/images\/services\/restaurantes\/operacion\/(hero|pedidos|admin|caja|cocina|foto|menu)\.webp$/);
    assert.match(image.props.alt, /^Vista conceptual/, image.props.src);
    const figure = figures.find(node => nodes(node).includes(image));
    assert.ok(figure, `${image.props.src} inside a figure`);
    assert.match(clean(byType(figure, 'figcaption')[0]), /Interfaz ilustrativa · Datos de ejemplo/, image.props.src);
  }
  for (const old of ['hero-ai', 'pos-ai', 'web-ai', 'ventas-ai', 'operacion-ai']) assert.ok(!srcs(tree).some(src => src.includes(old)), `${old} not reused`);
  const plans = links(tree).filter(node => node.props.href === '/planes');
  assert.deepEqual(plans.map(clean), ['Ver planes']);
  const block = nodes(tree).find(node => node.props?.['data-plans-link'] !== undefined);
  assert.ok(nodes(block).includes(plans[0]));
  assert.match(clean(block), /¿Buscas un plan\?/);
  for (const node of links(tree).filter(node => String(node.props.href).startsWith('/contacto'))) assert.equal(node.props.href, CONTACT);
  assert.equal(byType(tree, 'button').length, 0, 'artwork is not a working menu');
});

test('S6 all seven derived restaurant illustrations are real WebP files', () => {
  for (const n of ['hero', 'pedidos', 'admin', 'caja', 'cocina', 'foto', 'menu']) {
    const file = 'public' + art(n);
    assert.ok(existsSync(file), `asset exists: ${file}`);
    const bytes = readFileSync(file);
    assert.ok(bytes.length > 2000, `nonempty: ${file}`);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', file);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', file);
  }
});

test('S6 isolated CSS scopes typography, focus, navbar clearance, anchors and reduced-motion scrolling', () => {
  const css = readFileSync('src/components/services/layouts/RestaurantLayout.module.css', 'utf8');
  assert.match(css, /font-family: var\(--font-outfit\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /scroll-margin-top: 94px/);
  assert.match(css, /padding-top: 76px/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /:global\(html\):has\(\.root\) \{\s*scroll-behavior: auto;/);
  assert.match(readFileSync('src/components/services/layouts/RestaurantLayout.tsx', 'utf8'), /from '\.\/RestaurantLayout\.module\.css'/);
  assert.doesNotMatch(readFileSync('src/components/services/layouts/CustomLayouts.module.css', 'utf8'), /\.restaurant/);
});

// The /servicios card reads category.hero: the operational hero lives in the layout so the shared card keeps its copy.
test('S1 restaurant refinement preserves the shared services card', () => {
  const { ServiceCategories } = h.load('src/components/services/ServiceCategories.tsx');
  const tree = expand(ServiceCategories());
  const card = links(tree).find(node => node.props.href === '/servicios/restaurantes');
  assert.ok(card, 'restaurant card');
  const tagline = byType(card, 'span').find(node => node.props.className === 'categoryText');
  assert.equal(clean(tagline), 'Que descubran tu sabor. Que sea fácil contactarte.');
});
