import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/infraestructura-service.md S1-S6: render the public infraestructura route without a server (soporte harness).
// The InfraLayout CSS module proxy records every class the render reads, so an undefined module class fails S1.
const LAYOUT = 'src/components/services/layouts/InfraLayout.tsx';
const CSS = 'src/components/services/layouts/InfraLayout.module.css';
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
        if (spec === './InfraLayout.module.css') return { default: new Proxy({}, { get: (_, name) => { if (typeof name === 'string') usedClasses.add(name); return String(name); } }) };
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
const SLUG = 'infraestructura';
const render = async () => expand(await page.default({ params: Promise.resolve({ categoria: SLUG }) }));
const art = name => `/images/services/infraestructura/${name}.webp`;
const ART = ['hero', 'despliegue', 'accesos', 'respaldos', 'servidores', 'entornos'];
const CONTACT = '/contacto?servicio=infraestructura';
const HONESTY = 'Proveedores de nube, dominios, licencias y consumo se pagan según cada contratación. No prometemos disponibilidad absoluta (uptime) ni seguridad total.';

// S3: the three mockup questions answered verbatim by the existing data items 1, 2 and 0 (item 3 stays in data only).
const FAQ = [
  ['¿Pueden trabajar con mi proveedor actual?', 'Revisamos tu proveedor y tu arquitectura actuales antes de proponer cambios. La viabilidad depende de los accesos y servicios disponibles en tu cuenta.'],
  ['¿Quién paga la nube y el dominio?', 'Se pagan aparte del servicio, según la contratación con cada proveedor. Antes de iniciar te indicamos qué servicios externos se necesitan.'],
  ['¿Qué incluye la administración recurrente?', 'La implementación deja configurado el entorno acordado. La administración recurrente es un servicio aparte para dar seguimiento, mantener los respaldos y hacer ajustes dentro de un alcance definido.'],
];

test('S1 infraestructura gets its own full-bleed layout with compact closing and unchanged metadata and data', async () => {
  assert.equal(CUSTOM_LAYOUTS[SLUG].name, 'InfraLayout');
  const raw = await page.default({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(raw.props.footer.props.showClosing, false, 'compact closing (only the mockup closing band)');
  assert.equal(raw.props.children.props.className, undefined, 'edge-to-edge wrapper');
  const dispatcher = readFileSync('src/app/servicios/[categoria]/page.tsx', 'utf8');
  assert.equal(dispatcher.match(/infraestructura/g)?.length, 1, 'dispatcher only lists the slug once');
  assert.match(dispatcher, /const FULL_BLEED_SLUGS = new Set\(\[[^\]]*'soporte-tecnico', 'infraestructura', 'logistica', 'streaming', 'videojuegos', 'agropecuario', 'marketplaces', 'sitios-web'\]\);/);
  const registry = readFileSync('src/components/services/layouts/index.ts', 'utf8');
  assert.equal(registry.match(/InfraLayout/g)?.length, 3, 'one import (name + path) and one entry');
  const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(meta.title, 'Infraestructura en la nube y despliegues | TreesSet Developers');
  assert.equal(meta.description, 'Configuramos servidores en la nube, redes, despliegues, dominios, respaldos y monitoreo para tus aplicaciones. Implementación o administración recurrente.');
  assert.equal(meta.alternates.canonical, '/servicios/infraestructura');
  assert.equal(SERVICE_CATEGORIES.length, 16);
  // Shared consumers keep reading the untouched data shapes (card hero, plans for /planes, FAQ, related).
  const category = serviceCategory(SLUG);
  assert.equal(`${category.hero.title} ${category.hero.highlight}`, 'Infraestructura en la nube para tus aplicaciones');
  assert.deepEqual(Array.from(category.plans.items, plan => plan.name), ['Puesta en marcha', 'Infraestructura conectada', 'Administración continua']);
  assert.deepEqual(Array.from(category.related.slugs), ['soporte-tecnico', 'sistemas-de-gestion']);
  assert.equal(category.faq.items.length, 4);
  assert.equal(category.scopeFeatures.note, HONESTY);
});

test('S1 infraestructura redesign preserves the shared services card', () => {
  const { ServiceCategories } = h.load('src/components/services/ServiceCategories.tsx');
  const tree = expand(ServiceCategories());
  const card = links(tree).find(node => node.props.href === '/servicios/infraestructura');
  assert.ok(card, 'infraestructura card');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryLabel')), 'Infraestructura');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryText')), 'Infraestructura en la nube para tus aplicaciones');
});

test('S1 every className the layout uses is a class defined in InfraLayout.module.css', async () => {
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

test('S2 hero follows the mockup with contextual CTA, services anchor and the captioned illustration', async () => {
  const tree = await render();
  assert.equal(byType(tree, 'h1').length, 1, 'one h1');
  const h1 = byType(tree, 'h1')[0];
  assert.equal(clean(h1), 'Tu aplicación necesita una base bien preparada.');
  assert.deepEqual(byType(h1, 'span').map(clean), ['una base bien preparada.'], 'highlight');
  const hero = byType(tree, 'header').find(node => nodes(node).includes(h1));
  const crumbs = nodes(hero).find(node => node.props?.['aria-label'] === 'Ruta de navegación');
  assert.deepEqual(links(crumbs).map(node => [clean(node), node.props.href]), [['Inicio', '/'], ['Servicios', '/servicios']]);
  assert.equal(clean(nodes(crumbs).find(node => node.props?.['aria-current'] === 'page')), 'Infraestructura');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'NUBE Y DESPLIEGUES'), 'eyebrow');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'Configuramos servidores, despliegues, dominios y respaldos para poner tu proyecto en marcha y ordenar su operación.'), 'lead');
  assert.equal(link(hero, 'Hablemos de mi infraestructura').props.href, CONTACT);
  assert.equal(link(hero, 'Explorar servicios').props.href, '#servicios');
  const target = section(tree, 'sostiene-title');
  assert.equal(target.props.id, 'servicios', 'anchor target is "Lo que sostiene tu aplicación."');
  assert.equal(clean(byType(target, 'h2')[0]), 'Lo que sostiene tu aplicación.');
  assert.deepEqual(srcs(hero), [art('hero')]);
  assert.equal(clean(byType(byType(hero, 'figure')[0], 'figcaption')[0]), 'Vista ilustrativa · Datos de ejemplo');
});

test('S3 sections follow the mockup order and copy', async () => {
  const tree = await render(), all = nodes(tree);
  assert.deepEqual(byType(tree, 'h2').map(clean), [
    'Una base técnica más clara y ordenada.', 'Lo que sostiene tu aplicación.', 'Producción, pruebas y desarrollo. Cada entorno en su lugar.',
    'Implementar y administrar son servicios distintos.', 'De tu entorno actual a una operación más ordenada.', 'Preguntas frecuentes', 'Servicios relacionados',
    '¿Tu aplicación está lista para el siguiente paso?',
  ]);
  const ids = ['base-title', 'sostiene-title', 'entornos-title', 'modalidades-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'];
  const positions = ids.map(id => all.indexOf(section(tree, id)));
  assert.ok(positions.every(index => index >= 0), 'every section rendered');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'mockup order');

  const base = section(tree, 'base-title');
  assert.deepEqual(cards(base), [
    ['Despliegues definidos', 'Ordenamos el despliegue de tu aplicación en pasos claros, para que cada cambio se realice de forma controlada.'],
    ['Accesos organizados', 'Definimos roles y permisos de acceso según las responsabilidades de tu equipo.'],
    ['Respaldos visibles', 'Configuramos respaldos y te mostramos cuándo se realizaron, para que tengas claridad sobre su estado.'],
  ]);
  assert.deepEqual(srcs(base), ['despliegue', 'accesos', 'respaldos'].map(art));

  const services = section(tree, 'sostiene-title');
  assert.deepEqual(cards(services), [
    ['Servidores en la nube', 'Configuramos los servidores necesarios para que tu aplicación funcione y crezca según su uso.'],
    ['Redes y accesos', 'Ordenamos la conectividad y los accesos de tu equipo, con roles definidos.'],
    ['Despliegues', 'Preparamos y ejecutamos el despliegue de tu aplicación de forma controlada.'],
    ['Dominios', 'Conectamos tu aplicación con su dominio, para que sea accesible con una dirección propia.'],
    ['Respaldos', 'Configuramos respaldos periódicos de tu aplicación y su información, con un esquema acorde a tu proyecto.'],
    ['Monitoreo', 'Revisamos el estado del entorno y de la aplicación para detectar y atender incidencias de forma oportuna.'],
  ]);
  assert.deepEqual(srcs(services), [art('servidores')], 'server photo');
  assert.ok(byType(services, 'p').some(node => clean(node) === 'Configuración según las necesidades y el alcance de tu proyecto.'), 'scope note');
  const plans = links(tree).filter(node => node.props.href === '/planes');
  assert.deepEqual(plans.map(clean), ['Ver planes'], 'exactly one Ver planes');
  const block = nodes(tree).find(node => node.props?.['data-plans-link'] !== undefined);
  assert.ok(nodes(services).includes(block) && nodes(block).includes(plans[0]), 'plans link in the services band');

  const environments = section(tree, 'entornos-title');
  assert.deepEqual(srcs(environments), [art('entornos')], 'full environments panel');
  assert.equal(clean(byType(environments, 'figcaption')[0]), 'Ejemplo de organización del entorno');
  assert.deepEqual(cards(environments), [
    ['Entornos identificados', 'Separamos producción, pruebas y desarrollo, para que cada uno tenga un propósito claro.'],
    ['Cambios con seguimiento', 'Registramos y controlamos los despliegues para mantener el orden en tu aplicación.'],
    ['Estado y respaldos a la vista', 'Consulta el estado de cada entorno y cuándo se realizó su último respaldo.'],
  ]);
});

test('S3 implementation and administration cards, with the providers note followed by the visible honesty note', async () => {
  const tree = await render();
  const modes = section(tree, 'modalidades-title');
  assert.deepEqual(cards(modes), [
    ['Implementación', 'Configuramos y validamos el entorno acordado.'],
    ['Administración recurrente', 'Acompañamiento posterior con un alcance propio.'],
  ]);
  assert.deepEqual(byType(modes, 'article').map(card => byType(card, 'li').map(clean)), [
    ['Servidores y accesos', 'Publicación de la aplicación', 'Dominio y respaldos definidos'],
    ['Seguimiento del entorno', 'Mantenimiento y ajustes', 'Gestión de respaldos'],
  ]);
  const [implementation, administration] = byType(modes, 'article');
  assert.ok(!clean(implementation).includes('Opcional'), 'implementation has no badge');
  assert.equal(clean(byType(administration, 'span').find(node => clean(node) === 'Opcional')), 'Opcional', 'Opcional badge');
  assert.equal(clean(byType(administration, 'h3')[0]), 'Administración recurrente', 'badge outside the heading');
  const notes = byType(modes, 'p').map(clean);
  const providers = notes.indexOf('Nube, dominios, licencias y consumo se pagan aparte según cada proveedor.');
  assert.ok(providers >= 0, 'providers note');
  assert.equal(notes[providers + 1], HONESTY, 'honesty note verbatim from data, right after');
  const honesty = byType(modes, 'p').find(node => clean(node) === HONESTY);
  assert.notEqual(honesty.props['data-scope-note'], undefined, 'honesty note marked');
  assert.notEqual(honesty.props.className, 'srOnly', 'honesty note visible');
});

test('S3 process steps and the single closing with contextual contact and one WhatsApp', async () => {
  const tree = await render();
  const process = section(tree, 'process-title');
  const steps = byType(byType(process, 'ol')[0], 'li');
  assert.deepEqual(steps.map(step => [clean(byType(step, 'span').find(node => /^0\d$/.test(clean(node)))), clean(byType(step, 'h3')[0]), clean(byType(step, 'p')[0])]), [
    ['01', 'Diagnóstico', 'Revisamos tu situación actual, objetivos y necesidades.'],
    ['02', 'Arquitectura', 'Definimos la configuración del entorno y los componentes que se requieren.'],
    ['03', 'Implementación', 'Configuramos y desplegamos los entornos y validamos su operación.'],
    ['04', 'Administración opcional', 'Acompañamiento posterior para dar seguimiento, realizar ajustes y gestionar respaldos.'],
  ]);

  const closing = section(tree, 'quote-title');
  assert.equal(nodes(tree).filter(node => node.props?.['data-service-closing'] !== undefined).length, 1, 'single closing');
  assert.notEqual(closing.props['data-service-closing'], undefined, 'closing marked');
  assert.equal(clean(byType(closing, 'h2')[0]), '¿Tu aplicación está lista para el siguiente paso?');
  assert.ok(byType(closing, 'p').some(node => clean(node) === 'Cuéntanos dónde funciona hoy y qué necesitas resolver.'));
  assert.equal(link(closing, 'Cotizar mi infraestructura').props.href, CONTACT);
  const whatsapp = links(tree).filter(node => String(node.props.href).startsWith('https://wa.me/'));
  assert.equal(whatsapp.length, 1, 'one WhatsApp anchor');
  assert.ok(nodes(closing).includes(whatsapp[0]), 'WhatsApp in the closing');
  assert.equal(whatsapp[0].props.href, whatsAppMessageUrl(serviceCategory(SLUG).cta.whatsapp));
  assert.match(whatsapp[0].props.rel, /noopener/);
  assert.deepEqual(links(tree).filter(node => String(node.props.href).startsWith('/contacto')).map(node => [clean(node), node.props.href]),
    [['Hablemos de mi infraestructura', CONTACT], ['Cotizar mi infraestructura', CONTACT]]);
  assert.equal(byType(tree, 'form').length + byType(tree, 'button').length + byType(tree, 'input').length, 0, 'no form on this page');
});

test('S3 FAQ shows the three mockup questions with existing answers, mirrored once in FAQPage JSON-LD, beside the related services', async () => {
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
  const related = section(tree, 'relacionados-title');
  assert.ok(nodes(faq).includes(related), 'related services beside the FAQ');
  assert.notEqual(byType(related, 'h2')[0].props.className, 'srOnly', 'visible "Servicios relacionados" title');
  assert.deepEqual(links(related).map(node => [clean(node), node.props.href]), [['Servicio técnico', '/servicios/soporte-tecnico'], ['Sistemas de gestión', '/servicios/sistemas-de-gestion']]);
});

test('S3 a missing source FAQ answer fails loudly instead of silently shrinking the FAQ', () => {
  const category = serviceCategory(SLUG);
  const items = category.faq.items.filter(item => item.question !== '¿Quién paga los servidores, el dominio y el consumo?');
  assert.throws(() => CUSTOM_LAYOUTS[SLUG]({ category: { ...category, faq: { ...category.faq, items } } }), /¿Quién paga los servidores, el dominio y el consumo\?/);
});

test('S4 visible text and alts carry no prices, durations, uptime, brands, certificates or art-only text; each export used in mockup order', async () => {
  const tree = await render(), copy = clean(tree);
  // The honesty note (data, verbatim) is the only place "uptime" may appear, and only as a negation.
  const claims = copy.replace(HONESTY, '');
  assert.equal(copy.split(HONESTY).length, 2, 'honesty note once');
  for (const pattern of [/\$\s?\d/, /\bCOP\b/, /\d+\s*(min|semanas?|d[ií]as?|mes(es)?|horas?)\b/i, /\d+\s*%/, /uptime|AWS|Amazon|Azure|Google Cloud|GCP/i,
    /SSL|TLS|certificad|24\s*\/\s*7|garantiz|garantía|siempre disponible|sin caídas|a prueba de/i,
    /app\.example\.com|Hoy \d|Ayer \d|\d\d:\d\d|restauración|Web empresarial|Revisar configuración|Ver historial|En revisión|No configurado|Completada|En curso/i,
    // Art-only role names (case-sensitive: the copy itself says "su operación" and "Consulta el estado").
    /Administrador|\bOperación\b|Solo lectura|Gestión de despliegues/]) assert.doesNotMatch(claims, pattern);
  const closing = section(tree, 'quote-title');
  const outside = nodes(tree).filter(node => node.type === 'section' && node !== closing);
  assert.doesNotMatch(clean(outside), /WhatsApp/, 'WhatsApp only in the closing');
  const images = byType(tree, 'next/image');
  assert.deepEqual(images.map(image => image.props.src), ART.map(art), 'every export once, in mockup order');
  for (const image of images) {
    assert.match(image.props.alt, /^(Imagen ilustrativa|Vista conceptual): .+\.$/, image.props.src);
    assert.doesNotMatch(image.props.alt, /\d|uptime|AWS|Azure|Google|SSL|TLS|certificad|garantiz|24\/7|Administrador|Solo lectura|example/i, image.props.src);
  }
  for (const caption of byType(tree, 'figcaption')) assert.doesNotMatch(clean(caption), /\d|uptime|garantiz/i);
});

const webpSize = bytes => {
  const chunk = bytes.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1];
  if (chunk === 'VP8L') { const bits = bytes.readUInt32LE(21); return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]; }
  return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
};

test('S5 the six derived illustrations are real WebP files within 1536px, beside the untouched card art', () => {
  for (const name of ART) {
    const file = 'public' + art(name);
    assert.ok(existsSync(file), `asset exists: ${file}`);
    const bytes = readFileSync(file);
    assert.ok(bytes.length > 2000, `nonempty: ${file}`);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', file);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', file);
    const [width, height] = webpSize(bytes);
    assert.ok(width > 0 && width <= 1536 && height > 0, `${file} ${width}x${height}`);
  }
  for (const old of ['hero', 'concept']) assert.ok(existsSync(`public/images/services/infraestructura-${old}.webp`), `kept infraestructura-${old}.webp`);
});

test('S5 S6 typed art keys and isolated CSS with commented navbar clearance, focus and reduced-motion scrolling', () => {
  const source = readFileSync(LAYOUT, 'utf8');
  assert.match(source, /from '\.\/InfraLayout\.module\.css'/);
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
  assert.doesNotMatch(readFileSync('src/components/services/layouts/CustomLayouts.module.css', 'utf8'), /\.infra/);
});
