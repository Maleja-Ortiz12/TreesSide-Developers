import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// service-pages-copy-v2 S1-S9: the user's exact commercial and SEO copy for restaurantes, ecommerce and sistemas-de-gestion.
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
const clean = tree => text(tree).replace(/\s+/g, ' ').trim();
const links = tree => nodes(tree).filter(node => node.type === 'next/link' || node.type === 'a');
const sections = (tree, titleId) => nodes(tree).filter(node => node.type === 'section' && node.props['aria-labelledby'] === titleId);
const section = (tree, titleId) => sections(tree, titleId)[0];
const byType = (tree, type) => nodes(tree).filter(node => node.type === type);

const h = harness();
const { SERVICE_CATEGORIES, serviceCategory } = h.load('src/data/serviceCategories/index.ts');
const { CONTACT_INFO } = h.load('src/data/content.ts');
const { CASE_STUDIES } = h.load('src/data/cases.ts');
const enquiry = h.load('src/lib/enquiry.ts');
const page = h.load('src/app/servicios/[categoria]/page.tsx');
const render = async slug => expand(await page.default({ params: Promise.resolve({ categoria: slug }) }));
const WA = 'https://wa.me/573057173986';

// S6: the same four process steps on every page.
const PROCESS = [
  ['Descubrimos', 'Entendemos el negocio y sus necesidades.'],
  ['Definimos', 'Acordamos funcionalidades, entregables y alcance.'],
  ['Diseñamos y desarrollamos', 'Compartimos avances revisables.'],
  ['Lanzamos', 'Realizamos las verificaciones y la entrega acordadas.'],
];

// S3, S4, S5 and L1 verbatim.
const PAGES = {
  restaurantes: {
    title: 'Desarrollo web para restaurantes | TreesSet Developers',
    description: 'Creamos páginas web, menús digitales y soluciones a medida para restaurantes. Presenta tu cocina y organiza pedidos o reservas según tus necesidades.',
    // restaurantes-operacion S2-S5: the updated mockup copy replaced the commercial template; SEO copy and WhatsApp message stay.
    h1: 'Pedidos, caja y cocina. Todo conectado.',
    lead: 'Una app o web para coordinar tu restaurante, desde que entra el pedido hasta el cierre de caja.',
    cta: 'Hablemos de mi restaurante',
    faq: [
      ['¿Puedo usarlo desde una tablet o computador?', 'Definimos contigo los dispositivos desde los que necesitas trabajar. La compatibilidad de las funciones operativas con tu tablet o computador se valida dentro del alcance del proyecto.'],
      ['¿Se puede conectar con mi página o carta digital?', 'Podemos desarrollar una web y carta digital con pedidos en línea, y conectar los pedidos con cocina y bar según el alcance. Si ya tienes una página o carta, evaluamos la integración antes de incluirla en la propuesta. Los pagos en línea se acuerdan por separado.'],
      ['¿Puedo comenzar con algunos módulos?', 'Sí. Podemos definir una primera versión con las funciones que necesitas hoy, por ejemplo web, menú y contacto por WhatsApp, y evaluar nuevas funciones más adelante. El alcance y las conexiones de cada etapa se acuerdan antes de iniciar.'],
    ],
    closing: ['Que cada pedido llegue a donde debe.', 'Cuéntanos cómo funcionan hoy tus pedidos, caja y cocina.', 'Cotizar mi solución'],
    whatsapp: 'Hola, quiero cotizar una solución para mi restaurante. Mi negocio es ___ y necesito ___.',
    related: ['sistemas-de-gestion'],
    concept: /Interfaz ilustrativa/,
  },
  ecommerce: {
    title: 'Desarrollo de tiendas virtuales | TreesSet Developers',
    description: 'Desarrollamos tiendas virtuales a medida con catálogo, carrito y opciones de pago y envío según tu proyecto. Cuéntanos qué necesita tu negocio.',
    h1: 'Desarrollo de tiendas virtuales para tu negocio',
    lead: 'Convierte tu catálogo en una experiencia de compra clara y fácil de usar. Creamos tiendas virtuales adaptadas a tus productos, tus clientes y la manera en que administras tu negocio.',
    cta: 'Cotizar mi tienda virtual',
    audience: 'Para marcas y comercios que quieren empezar a vender por internet, renovar su tienda o dejar de gestionar todo su catálogo y sus pedidos de forma manual.',
    problems: ['Facilita el camino entre descubrir un producto y comprarlo', [
      'Catálogos desactualizados o difíciles de consultar.',
      'Consultas repetitivas sobre precios, opciones y disponibilidad.',
      'Pedidos repartidos entre mensajes y registros manuales.',
      'Experiencias de compra que resultan confusas en el celular.',
    ]],
    develop: [
      'Catálogo organizado: categorías, fotografías y fichas de producto.',
      'Variaciones: tallas, colores u otras opciones que necesites.',
      'Carrito y compra: selección de productos y proceso de pedido.',
      'Pagos: integración de pasarelas según el país, proveedor y requisitos.',
      'Envíos: configuración de zonas, tarifas y condiciones acordadas.',
      'Administración: gestión de productos, existencias y pedidos.',
      'Cuentas de clientes: historial de compras y funciones definidas para el proyecto.',
    ],
    note: 'Las integraciones, costos de terceros y funcionalidades se especifican en la cotización.',
    process: ['Cómo definimos el alcance', undefined],
    faq: [
      ['¿Puedo empezar con un catálogo y añadir compra en línea después?', 'Podemos evaluar una implementación por etapas. Conviene definir desde el inicio qué funciones necesitarás incorporar para planear la solución.'],
      ['¿Qué métodos de pago puedo ofrecer?', 'Depende del país, de las pasarelas disponibles y de los requisitos de tu negocio. Revisamos las opciones antes de definir la integración.'],
      ['¿Puedo administrar mis productos y pedidos?', 'Podemos incluir herramientas para gestionar productos, precios, existencias y pedidos, según el alcance acordado.'],
      ['¿La cotización incluye dominio, alojamiento y comisiones de pago?', 'La propuesta debe indicar qué incluye y qué servicios tienen costos externos o recurrentes, como dominio, alojamiento, pasarelas o herramientas de terceros.'],
    ],
    closing: ['Construyamos la tienda que necesita tu marca', 'Cuéntanos qué vendes, cuántos productos tienes, a dónde realizas envíos y cómo quieres recibir los pagos.', 'Quiero cotizar mi tienda'],
    whatsapp: 'Hola, quiero cotizar una tienda virtual. Vendo ___, tengo aproximadamente ___ productos y necesito vender en ___.',
    related: ['sistemas-de-gestion', 'automatizacion'],
    concept: /Propuesta ilustrativa/,
  },
  'sistemas-de-gestion': {
    title: 'Software de gestión a medida | TreesSet Developers',
    description: 'Creamos sistemas de gestión a medida para organizar procesos, coordinar equipos y centralizar información. Define tu proyecto con TreesSet Developers.',
    // sistemas-gestion-service S2-S4: the updated mockup copy replaced the commercial template (sistemas-layout.test.mjs);
    // SEO copy, existing FAQ answers, WhatsApp message and related link stay.
    h1: 'Menos tareas dispersas. Más control de tu negocio.',
    lead: 'Conecta procesos, personas e información en un sistema diseñado para tu operación.',
    cta: 'Hablemos de mi operación',
    faq: [
      ['¿Debo reemplazar todas mis herramientas?', 'No necesariamente. Primero revisamos cuáles conviene conservar, cuáles pueden integrarse y qué procesos requieren una solución nueva.'],
      ['¿Podemos construirlo por módulos?', 'Sí, podemos proponer una primera versión con los procesos prioritarios y definir ampliaciones posteriores, según la arquitectura y el alcance acordados.'],
      ['¿Cómo se calcula el presupuesto?', 'Revisamos los procesos, roles de usuario, módulos, integraciones y necesidades de implementación. Con esa información preparamos una propuesta.'],
    ],
    closing: ['¿Qué proceso te está quitando más tiempo?', 'Conversemos sobre tu operación y cómo un sistema de gestión puede ayudarte a tener más control.', 'Cotizar mi sistema'],
    whatsapp: 'Hola, quiero cotizar un sistema de gestión. Actualmente manejamos ___ con ___ y necesitamos mejorar ___.',
    related: ['automatizacion'],
    concept: /Ejemplo ilustrativo · Datos de muestra/,
  },
};

const FORBIDDEN = [
  [/Plan (básico|medio|completo)/, 'plan badge'],
  [/\$\s?\d|\bCOP\b|por cotizar/i, 'price'],
  [/\d+\s*(semanas?|d[ií]as?|mes(es)?|horas?)\b/i, 'duration'],
  [/testimonio|reseña|calificaci|estrellas|★|\d+\s*%/i, 'testimonial or rating'],
  [/ilimitad|mantenimiento incluido|garantizad|primer lugar en Google/i, 'unconfirmed promise'],
  [/pago único|cuota recurrente/i, 'plan billing'],
];
const closing = tree => nodes(tree).find(node => node.type === 'section' && node.props['data-service-closing'] !== undefined);
const waHref = message => `${WA}?text=${encodeURIComponent(message)}`;

test('S7 the page WhatsApp helper encodes the message for the configured number', () => {
  const message = PAGES.restaurantes.whatsapp;
  assert.equal(new URL(CONTACT_INFO.whatsappUrl).pathname, '/573057173986');
  assert.equal(enquiry.whatsAppMessageUrl(message), waHref(message));
  assert.equal(new URL(enquiry.whatsAppMessageUrl(message)).searchParams.get('text'), message);
});

for (const [slug, copy] of Object.entries(PAGES)) {
  // Ecommerce now follows its dedicated mockup; the other services retain the commercial template.
  if (slug === 'ecommerce') {
    test('ecommerce mockup preserves metadata, FAQ, truthful scope and contextual actions', async () => {
      const tree = await render(slug);
      assert.equal(clean(byType(tree, 'h1')[0]), 'Dale a tus productos una tienda a su altura.');
      assert.equal(byType(tree, 'h1').length, 1);
      const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: slug }) });
      assert.equal(meta.title, copy.title);
      assert.equal(meta.description, copy.description);
      assert.equal(meta.alternates.canonical, '/servicios/ecommerce');
      assert.deepEqual(byType(tree, 'h2').map(clean), [
        'Una experiencia completa, desde el producto hasta el pedido.',
        'Tu tienda por fuera. Tu operación por dentro.',
        'Construimos lo que necesita tu forma de vender.',
        '¿Catálogo o tienda con pagos?', 'Así construimos tu tienda.',
        'Resolvamos tus dudas antes de empezar.',
        'Construyamos la tienda que necesita tu marca.'
      ]);
      assert.deepEqual(byType(tree, 'details').map(item => [clean(byType(item,'summary')[0]), clean(byType(item,'p')[0])]), copy.faq);
      const schema = byType(tree,'script').map(n => JSON.parse(n.props.dangerouslySetInnerHTML.__html)).find(s => s['@type'] === 'FAQPage');
      assert.deepEqual(schema.mainEntity.map(q => [q.name,q.acceptedAnswer.text]), copy.faq);
      assert.deepEqual(links(tree).filter(n => n.props.href === '/contacto?servicio=ecommerce').map(clean), [copy.cta, copy.closing[2]]);
      assert.equal(links(tree).find(n => clean(n) === 'WhatsApp').props.href, waHref(copy.whatsapp));
      assert.ok(links(tree).some(n => n.props.href === '#funcionalidades'));
      assert.ok(links(tree).some(n => n.props.href === '/planes' && clean(n).includes('Ver planes y alcances')));
      const features = section(tree,'features-title');
      assert.deepEqual(byType(features,'li').map(n => [clean(byType(n,'h3')[0]),clean(byType(n,'p')[0])].join(': ')),copy.develop);
      for (const [pattern, what] of FORBIDDEN) assert.doesNotMatch(clean(tree),pattern,what);
      assert.ok(byType(tree,'figcaption').every(n => clean(n) === 'Ejemplo ilustrativo'));
    });
    continue;
  }

  test(`S8 /servicios/${slug} has the exact SEO title and description, mirrored in Open Graph, canonical and no keywords`, async () => {
    const category = serviceCategory(slug);
    assert.equal(category.metaTitle, copy.title);
    assert.equal(category.metaDescription, copy.description);
    const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: slug }) });
    assert.equal(meta.title, copy.title);
    assert.equal(meta.description, copy.description);
    assert.equal(meta.openGraph.title, copy.title);
    assert.equal(meta.openGraph.description, copy.description);
    assert.equal(meta.openGraph.url, `/servicios/${slug}`);
    assert.ok(meta.openGraph.images?.length, 'Open Graph image');
    assert.equal(meta.alternates.canonical, `/servicios/${slug}`);
    assert.equal(meta.keywords, undefined, 'no meta keywords');
    assert.equal(meta.robots, undefined, 'no noindex');
  });

  // restaurantes follows its own mockup (restaurantes-layout.test.mjs); its SEO, FAQ, related links and truthfulness keep the shared checks.
  if (slug === 'restaurantes') test('restaurantes mockup keeps one exact H1, contextual quotes, one Ver planes and the WhatsApp closing', async () => {
    const tree = await render(slug);
    assert.equal(byType(tree, 'h1').length, 1, 'one h1');
    assert.equal(clean(byType(tree, 'h1')[0]), copy.h1);
    const hero = byType(tree, 'header').find(node => nodes(node).includes(byType(tree, 'h1')[0]));
    assert.ok(byType(hero, 'p').some(node => clean(node) === copy.lead), 'exact presentation');
    const contact = links(tree).filter(link => String(link.props.href).startsWith('/contacto'));
    assert.deepEqual(contact.map(link => [link.props.href, clean(link)]), [copy.cta, 'Quiero una web similar', copy.closing[2]].map(label => [`/contacto?servicio=${slug}`, label]));
    assert.equal(links(tree).filter(link => link.props.href === '/planes' && clean(link) === 'Ver planes').length, 1, 'single "Ver planes"');
    const end = closing(tree);
    assert.equal(clean(byType(end, 'h2')[0]), copy.closing[0]);
    assert.ok(byType(end, 'p').some(node => clean(node) === copy.closing[1]), 'exact closing text');
    const whatsapp = links(tree).filter(link => String(link.props.href).startsWith('https://wa.me/'));
    assert.equal(whatsapp.length, 1, 'WhatsApp only in the closing');
    assert.ok(nodes(end).includes(whatsapp[0]));
    assert.equal(whatsapp[0].props.href, waHref(copy.whatsapp));
    assert.match(whatsapp[0].props.rel, /noopener/);
  });

  // sistemas-de-gestion follows its own mockup (sistemas-layout.test.mjs): hero, contacts, plans link and closing WhatsApp.
  if (slug === 'sistemas-de-gestion') test('sistemas-de-gestion mockup keeps one exact H1, contextual quotes, one Ver planes and the WhatsApp closing', async () => {
    const tree = await render(slug);
    assert.equal(byType(tree, 'h1').length, 1, 'one h1');
    assert.equal(clean(byType(tree, 'h1')[0]), copy.h1);
    const hero = byType(tree, 'header').find(node => nodes(node).includes(byType(tree, 'h1')[0]));
    assert.ok(byType(hero, 'p').some(node => clean(node) === copy.lead), 'exact presentation');
    const contact = links(tree).filter(link => String(link.props.href).startsWith('/contacto'));
    assert.deepEqual(contact.map(link => [link.props.href, clean(link)]), [copy.cta, copy.closing[2]].map(label => [`/contacto?servicio=${slug}`, label]));
    assert.equal(links(tree).filter(link => link.props.href === '/planes' && clean(link) === 'Ver planes').length, 1, 'single "Ver planes"');
    const end = closing(tree);
    assert.equal(clean(byType(end, 'h2')[0]), copy.closing[0]);
    assert.ok(byType(end, 'p').some(node => clean(node) === copy.closing[1]), 'exact closing text');
    const whatsapp = links(tree).filter(link => String(link.props.href).startsWith('https://wa.me/'));
    assert.equal(whatsapp.length, 1, 'WhatsApp only in the closing');
    assert.ok(nodes(end).includes(whatsapp[0]));
    assert.equal(whatsapp[0].props.href, waHref(copy.whatsapp));
    assert.match(whatsapp[0].props.rel, /noopener/);
  });

  if (!['restaurantes', 'sistemas-de-gestion'].includes(slug)) test(`S3-S5 /servicios/${slug} hero: one exact H1, presentation and one principal quote CTA`, async () => {
    const tree = await render(slug);
    const h1 = byType(tree, 'h1');
    assert.equal(h1.length, 1, 'one h1');
    assert.equal(clean(h1[0]), copy.h1);
    const hero = byType(tree, 'header').find(node => nodes(node).includes(h1[0]));
    assert.ok(hero, 'hero header');
    assert.ok(byType(hero, 'p').some(node => clean(node) === copy.lead), 'exact presentation');
    const primary = links(hero).filter(link => String(link.props.className).includes('btn-primary'));
    assert.equal(primary.length, 1, 'one principal hero button');
    assert.equal(clean(primary[0]), copy.cta);
    assert.equal(primary[0].props.href, `/contacto?servicio=${slug}`);
    const secondary = links(hero).filter(link => String(link.props.className).includes('btn-secondary'));
    if (copy.secondary) {
      assert.equal(secondary.length, 1);
      assert.deepEqual([clean(secondary[0]), secondary[0].props.href], copy.secondary);
    } else assert.equal(secondary.length, 0, 'no secondary hero button');
    // The quote is the only contact action: hero and closing, both to /contacto?servicio=<slug>.
    const contact = links(tree).filter(link => String(link.props.href).startsWith('/contacto'));
    assert.deepEqual(contact.map(link => [link.props.href, clean(link)]), [[`/contacto?servicio=${slug}`, copy.cta], [`/contacto?servicio=${slug}`, copy.closing[2]]]);
    assert.equal(links(tree).filter(link => link.props.href === '/planes' && clean(link) === 'Ver planes').length, 1, 'single "Ver planes"');
  });

  if (!['restaurantes', 'sistemas-de-gestion'].includes(slug)) test(`S2 /servicios/${slug} sections follow the commercial order with the exact copy and no duplicates`, async () => {
    const tree = await render(slug), all = nodes(tree);
    const ids = ['audiencia-title', 'problemas-title', 'desarrollo-title', 'process-title', 'preguntas-servicio-title'];
    for (const id of ids) assert.equal(sections(tree, id).length, 1, `one #${id}`);
    for (const id of ['offers-title', 'alcance-title', 'modes-title', 'starts-title']) assert.equal(sections(tree, id).length, 0, `no #${id}`);
    const order = [...ids.map(id => section(tree, id)), closing(tree)].map(node => all.indexOf(node));
    assert.ok(order.every(index => index >= 0), 'every section rendered');
    assert.deepEqual([...order].sort((a, b) => a - b), order, 'sections in commercial order');

    const audience = section(tree, 'audiencia-title');
    assert.equal(clean(byType(audience, 'h2')[0]), '¿Para quién es?');
    assert.ok(byType(audience, 'p').some(node => clean(node) === copy.audience), 'exact audience');
    const problems = section(tree, 'problemas-title');
    assert.equal(clean(byType(problems, 'h2')[0]), copy.problems[0]);
    assert.deepEqual(byType(problems, 'li').map(clean), copy.problems[1]);
    const develop = section(tree, 'desarrollo-title');
    assert.equal(clean(byType(develop, 'h2')[0]), '¿Qué podemos desarrollar?');
    assert.deepEqual(byType(develop, 'li').map(clean), copy.develop);
    const notes = byType(develop, 'p').filter(node => node.props['data-scope-note'] !== undefined).map(clean);
    assert.deepEqual(notes, copy.note ? [copy.note] : []);

    const process = section(tree, 'process-title');
    assert.equal(clean(byType(process, 'h2')[0]), copy.process[0]);
    assert.equal(byType(process, 'ol').length, 1);
    const lead = byType(process, 'p').filter(node => !nodes(byType(process, 'ol')[0]).includes(node)).map(clean);
    assert.deepEqual(lead, copy.process[1] ? [copy.process[1]] : []);
    const steps = byType(byType(process, 'ol')[0], 'li').map(item => [clean(byType(item, 'h3')[0]), clean(byType(item, 'p')[0])]);
    assert.deepEqual(steps, PROCESS);

    const end = closing(tree);
    assert.equal(clean(byType(end, 'h2')[0]), copy.closing[0]);
    assert.ok(byType(end, 'p').some(node => clean(node) === copy.closing[1]), 'exact closing text');
    const button = links(end).find(link => link.props.href === `/contacto?servicio=${slug}`);
    assert.equal(clean(button), copy.closing[2]);
    assert.ok(String(button.props.className).includes('btn-primary'), 'closing button is the principal action');
    const whatsapp = links(end).filter(link => String(link.props.href).startsWith('https://wa.me/'));
    assert.equal(whatsapp.length, 1, 'one WhatsApp link');
    assert.equal(whatsapp[0].props.href, waHref(copy.whatsapp));
    assert.equal(new URL(whatsapp[0].props.href).searchParams.get('text'), copy.whatsapp);
    assert.match(whatsapp[0].props.rel, /noopener/);
    assert.match(clean(whatsapp[0]), /WhatsApp/);
    assert.equal(links(tree).filter(link => String(link.props.href).startsWith('https://wa.me/')).length, 1, 'WhatsApp only in the closing');
  });

  test(`S2 /servicios/${slug} answers its exact FAQs, mirrored once in FAQPage JSON-LD`, async () => {
    const tree = await render(slug);
    const faq = section(tree, 'preguntas-servicio-title');
    const details = byType(faq, 'details');
    assert.deepEqual(details.map(item => [clean(byType(item, 'summary')[0]), clean(byType(item, 'p')[0])]), copy.faq);
    const schemas = nodes(tree).filter(node => node.type === 'script' && node.props.type === 'application/ld+json')
      .map(node => JSON.parse(node.props.dangerouslySetInnerHTML.__html)).filter(schema => schema['@type'] === 'FAQPage');
    assert.equal(schemas.length, 1, 'one FAQPage');
    assert.deepEqual(schemas[0], {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: copy.faq.map(([name, answer]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } })),
    });
  });

  test(`S8 /servicios/${slug} links contextually to existing service routes`, async () => {
    const tree = await render(slug);
    const block = section(tree, 'relacionados-title');
    assert.ok(block, 'related services');
    const related = links(block).filter(link => String(link.props.href).startsWith('/servicios/'));
    assert.deepEqual(related.map(link => link.props.href), copy.related.map(item => `/servicios/${item}`));
    related.forEach((link, index) => {
      const target = SERVICE_CATEGORIES.find(category => category.slug === copy.related[index]);
      assert.ok(target, `route /servicios/${copy.related[index]} exists`);
      assert.ok(clean(link).includes(target.label), `descriptive label ${target.label}`);
    });
  });

  test(`S2 S9 /servicios/${slug} invents no prices, plazos, testimonials or plan badges and labels conceptual images`, async () => {
    const tree = await render(slug), body = clean(tree);
    for (const [pattern, what] of FORBIDDEN) assert.doesNotMatch(body, pattern, `no ${what}`);
    assert.match(body, copy.concept, 'visible conceptual notice');
    const images = byType(tree, 'next/image');
    assert.ok(images.length >= 2, 'illustrations kept');
    for (const image of images) {
      const src = String(image.props.src);
      if (src.startsWith('/images/services/')) assert.ok(image.props.alt === '' || /^Vista conceptual/.test(image.props.alt), `${src} alt`);
      else assert.equal(src, '/images/projects/la-lupe.webp', `only real project images: ${src}`);
    }
  });
}

test('S3 restaurantes presents La Lupe with its real image, internal case and external site, without undelivered modules', async () => {
  for (const slug of ['ecommerce', 'sistemas-de-gestion']) assert.ok(!clean(await render(slug)).includes('La Lupe'), `${slug}: no La Lupe`);
  assert.ok(CASE_STUDIES.some(item => item.slug === 'la-lupe'), '/casos/la-lupe exists');
  const tree = await render('restaurantes');
  const block = section(tree, 'lupe-title');
  assert.ok(block, 'La Lupe block');
  assert.equal(clean(byType(block, 'h2')[0]), 'Una referencia real: La Lupe.');
  assert.ok(byType(block, 'p').some(node => clean(node) === 'Presentación del restaurante, menú, platos destacados y consultas de catering por WhatsApp.'));
  const internal = links(block).filter(link => link.props.href === '/casos/la-lupe');
  assert.equal(internal.length, 1, 'internal case link');
  assert.match(clean(internal[0]), /La Lupe/);
  const external = links(block).filter(link => link.props.href === 'https://lalupe.co/');
  assert.equal(external.length, 1, 'external site button');
  assert.match(external[0].props.rel, /noopener/);
  assert.match(clean(external[0]), /La Lupe/);
  const images = byType(block, 'next/image');
  assert.deepEqual(images.map(image => image.props.src), ['/images/projects/la-lupe.webp']);
  assert.match(images[0].props.alt, /La Lupe/);
  const note = nodes(block).find(node => node.props?.['data-illustrative-note'] !== undefined);
  const claims = nodes(tree).filter(node => ['p', 'li', 'h2', 'h3', 'summary', 'figcaption'].includes(node.type) && !(note && nodes(note).includes(node)) && text(node).includes('La Lupe'));
  for (const claim of claims) assert.doesNotMatch(clean(claim), /panel|reserva|pago|inventario/i, clean(claim));
  for (const image of byType(tree, 'next/image')) if (/La Lupe/.test(image.props.alt)) assert.equal(image.props.src, '/images/projects/la-lupe.webp');
});
