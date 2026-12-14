import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/restaurantes-service.md S1-S6: render the public restaurantes route without a server (same harness as datos).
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
const art = n => `/images/services/restaurantes/restaurante-${n}.webp`;
const CONTACT = '/contacto?servicio=restaurantes';

// FAQ: the four mockup questions; answers reuse restaurantes.ts content (see the task Log for the mapping).
const FAQ = [
  ['¿Puedo empezar solo con menú y WhatsApp?', 'Sí. Podemos definir una primera versión enfocada en presentar tu restaurante, mostrar el menú y facilitar el contacto, y evaluar nuevas funciones más adelante.'],
  ['¿Podré actualizar platos y precios?', 'Podemos incluir un panel para gestionar esa información. Esta funcionalidad debe formar parte del alcance acordado.'],
  ['¿Se pueden agregar pedidos o pagos después?', 'Son funciones distintas. Podemos plantear pedidos enviados por WhatsApp o evaluar una integración de pagos, según lo que necesite el proyecto.'],
  ['¿Qué imágenes y contenidos necesitan?', 'Para la web del restaurante: concepto, fotografías, platos destacados, horarios y sedes. Para el menú digital: categorías, productos, descripciones y precios.'],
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

test('S2 hero follows the mockup copy with contextual quote, in-page anchor, chips and illustrative art', async () => {
  const tree = await render('restaurantes');
  assert.equal(byType(tree, 'h1').length, 1, 'one h1');
  assert.equal(clean(byType(tree, 'h1')[0]), 'Que descubran tu sabor. Que sea fácil contactarte.');
  const hero = byType(tree, 'header').find(node => nodes(node).includes(byType(tree, 'h1')[0]));
  const crumbs = nodes(hero).find(node => node.props?.['aria-label'] === 'Ruta de navegación');
  assert.deepEqual(links(crumbs).map(node => [clean(node), node.props.href]), [['Inicio', '/'], ['Servicios', '/servicios']]);
  assert.equal(clean(nodes(crumbs).find(node => node.props?.['aria-current'] === 'page')), 'Restaurantes');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'SOLUCIONES PARA RESTAURANTES'), 'eyebrow');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'Una web con la identidad de tu restaurante, un menú fácil de explorar y canales claros para recibir consultas.'), 'lead');
  assert.equal(link(hero, 'Cotizar mi web de restaurante').props.href, CONTACT);
  assert.equal(link(hero, 'Explorar soluciones').props.href, '#soluciones');
  assert.ok(nodes(tree).some(node => node.type === 'section' && node.props.id === 'soluciones'), 'anchor target');
  assert.deepEqual(byType(byType(hero, 'ul')[0], 'li').map(clean), ['Menú desde el celular', 'Ubicación y sedes', 'Contacto por WhatsApp']);
  assert.deepEqual(srcs(hero), [art(1)]);
  assert.equal(clean(byType(hero, 'figcaption')[0]), 'Propuesta ilustrativa. No representa un cliente real.');
});

test('S3 sections follow the mockup order and copy', async () => {
  const tree = await render('restaurantes'), all = nodes(tree);
  const ids = ['journey-title', 'solutions-title', 'identity-title', 'lupe-title', 'process-title', 'preguntas-servicio-title', 'quote-title'];
  const positions = ids.map(id => all.indexOf(section(tree, id)));
  assert.ok(positions.every(index => index >= 0), 'every section rendered');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'mockup order');
  assert.deepEqual(byType(tree, 'h2').map(clean), [
    'Del antojo a la conversación.', 'Una solución para la etapa de tu restaurante.', 'La identidad de tu restaurante, en cada detalle.',
    'Una referencia real: La Lupe.', 'Así damos forma a tu proyecto.', 'Preguntas frecuentes', 'Hagamos que tu restaurante se vea tan bien como sabe.',
  ]);

  const journey = section(tree, 'journey-title');
  assert.deepEqual(byType(journey, 'h3').map(clean), ['01 Descubre tu restaurante', '02 Explora el menú', '03 Consulta por WhatsApp']);
  assert.deepEqual(srcs(journey), [art(3), art(2), art(4)], 'card 02 uses restaurante-2');
  assert.ok(byType(journey, 'p').some(node => clean(node) === 'La selección de productos es opcional según el alcance. No se confirman pedidos por un simple clic en WhatsApp.'));

  const solutions = section(tree, 'solutions-title');
  assert.equal(solutions.props.id, 'soluciones');
  const panels = byType(solutions, 'article');
  assert.deepEqual(panels.map(panel => clean(byType(panel, 'h3')[0])), ['Tu restaurante en internet', 'Más herramientas para tu operación']);
  assert.deepEqual(byType(panels[0], 'li').map(clean), ['Menú y platos destacados', 'Sedes y horarios', 'Contacto directo']);
  assert.deepEqual(byType(panels[1], 'li').map(clean), ['Catálogo administrable', 'Gestión de pedidos', 'Inventario y reportes']);
  assert.ok(byType(panels[1], 'p').some(node => clean(node) === 'MÓDULOS ADICIONALES'), 'additional-modules badge');
  assert.deepEqual(panels.map(srcs), [[art(1)], [art(5)]]);
  assert.ok(byType(solutions, 'p').some(node => clean(node) === 'Se cotizan según las necesidades del negocio.'));

  const identity = section(tree, 'identity-title');
  assert.deepEqual(byType(identity, 'li').map(item => [clean(byType(item, 'h3')[0]), clean(byType(item, 'p')[0])]), [
    ['Menú claro', 'Tus platos organizados por categorías, con precios visibles.'],
    ['Fotografías protagonistas', 'Imágenes de tus platos que invitan a probar.'],
    ['Sedes y ubicación', 'Muestra tus sedes y horarios de atención.'],
    ['Experiencia móvil', 'Un sitio pensado para consultarse cómodamente desde el celular.'],
  ]);

  const process = section(tree, 'process-title');
  assert.deepEqual(byType(process, 'li').map(item => [clean(byType(item, 'h3')[0]), clean(byType(item, 'p')[0])]), [
    ['Conocemos tu restaurante', 'Entendemos tu propuesta, platos, sedes y cómo atiendes hoy.'],
    ['Definimos el alcance', 'Acordamos las funciones y contenidos de tu sitio.'],
    ['Diseñamos y desarrollamos', 'Creamos una web alineada a la identidad de tu restaurante.'],
    ['Publicamos y entregamos', 'Dejamos tu sitio en línea, listo para que lo uses.'],
  ]);

  const closing = all.find(node => node.type === 'section' && node.props['data-service-closing'] !== undefined);
  assert.equal(closing, section(tree, 'quote-title'));
  assert.ok(byType(closing, 'p').some(node => clean(node) === 'Cuéntanos qué ofreces, cuántas sedes tienes y cómo atiendes hoy a tus clientes.'));
  assert.equal(link(closing, 'Quiero cotizar mi proyecto').props.href, CONTACT);
  const whatsapp = link(closing, 'WhatsApp');
  assert.equal(whatsapp.props.href, whatsAppMessageUrl(serviceCategory('restaurantes').cta.whatsapp));
  assert.match(whatsapp.props.rel, /noopener/);
});

test('S3 S4 FAQ shows the mockup questions with existing answers, mirrored once in FAQPage JSON-LD', async () => {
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
  assert.equal(serviceImages.length, 6, 'hero, three cards, two panels');
  for (const image of serviceImages) {
    assert.match(image.props.src, /^\/images\/services\/restaurantes\/restaurante-[1-5]\.webp$/);
    assert.match(image.props.alt, /^Vista conceptual/, image.props.src);
    const figure = figures.find(node => nodes(node).includes(image));
    assert.ok(figure, `${image.props.src} inside a figure`);
    assert.match(clean(byType(figure, 'figcaption')[0]), /Propuesta ilustrativa/, image.props.src);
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

test('S5 derived restaurant illustrations, including card 02 (T2), are real WebP files', () => {
  for (const n of [1, 2, 3, 4, 5]) {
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
