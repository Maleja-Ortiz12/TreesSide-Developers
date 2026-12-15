import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/soporte-service.md S1-S6: render the public soporte-tecnico route without a server (same harness as reservas).
// `window.open` is recorded so the WhatsApp case form can be exercised through its submit handler.
const opened = [];
function harness() {
  const cache = new Map();
  const jsx = (type, props) => ({ type, props });
  const react = { useState: initial => [initial, () => {}], useSyncExternalStore: (_, __, server) => server(), useEffect: () => {}, useRef: () => ({ current: null }), useId: () => 'id' };
  const window = { open: (...args) => { opened.push(args); return null; } };
  function load(target) {
    if (cache.has(target)) return cache.get(target).exports;
    const module = { exports: {} }; cache.set(target, module);
    const code = ts.transpileModule(readFileSync(target, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
    vm.runInNewContext(code, { module, exports: module.exports, window, URL, URLSearchParams, encodeURIComponent,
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
const SLUG = 'soporte-tecnico';
const render = async () => expand(await page.default({ params: Promise.resolve({ categoria: SLUG }) }));
const art = name => `/images/services/soporte-tecnico/${name}.webp`;
const ART = ['hero', 'lento', 'configuracion', 'limpieza', 'codigo', 'diagnostico', 'seguimiento'];
const CONTACT = '/contacto?servicio=soporte-tecnico';
const BASE = 'Hola, quiero cotizar un servicio técnico. Mi equipo o sistema es ___, el problema es ___ y estoy en ___.';

// S3: the three mockup questions answered verbatim by the existing data (the "qué información enviar" item stays in data only).
const FAQ = [
  ['¿Atienden remoto o presencial?', 'Podemos atender a distancia o en sitio, según disponibilidad y ubicación. Lo confirmamos cuando nos cuentas dónde está el equipo.'],
  ['¿El diagnóstico incluye la reparación?', 'Son pasos distintos. Primero identificamos la causa y te presentamos las alternativas; la atención se realiza cuando apruebas la propuesta.'],
  ['¿Qué se cotiza por separado?', 'No. Repuestos, licencias y desplazamientos se cotizan aparte, según lo que requiera cada caso.'],
];
const FIELDS = [
  ['Equipo o programa', 'Ej. Portátil, computador de escritorio, antivirus, etc.'],
  ['Descripción de la falla', 'Cuéntanos qué ocurre, qué mensajes ves o qué no funciona.'],
  ['Desde cuándo ocurre', 'Ej. Desde esta semana, hace algunos días, etc.'],
  ['Ubicación, si requiere visita', 'Ej. Oficina en Centro, local en Zona Norte, etc.'],
];

// L8: footer as in the mockup — soporte joins FULL_BLEED_SLUGS (edge-to-edge wrapper, compact closing, single closing
// band); the dispatcher gains only that slug, no soporte-specific branch.
test('S1 soporte-tecnico gets its own full-bleed layout with compact closing and unchanged metadata and data', async () => {
  assert.equal(CUSTOM_LAYOUTS[SLUG].name, 'SoporteLayout');
  const raw = await page.default({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(raw.props.footer.props.showClosing, false, 'compact closing (only the mockup closing band)');
  assert.equal(raw.props.children.props.className, undefined, 'edge-to-edge wrapper');
  const dispatcher = readFileSync('src/app/servicios/[categoria]/page.tsx', 'utf8');
  assert.equal(dispatcher.match(/soporte/g)?.length, 1, 'dispatcher only lists the slug once');
  const meta = await page.generateMetadata({ params: Promise.resolve({ categoria: SLUG }) });
  assert.equal(meta.title, 'Servicio técnico y soporte de equipos | TreesSet Developers');
  assert.equal(meta.description, 'Diagnóstico, mantenimiento y configuración de equipos y software, con soporte remoto o presencial según disponibilidad. Cuéntanos qué está fallando.');
  assert.equal(meta.alternates.canonical, '/servicios/soporte-tecnico');
  assert.equal(SERVICE_CATEGORIES.length, 16);
  // Shared consumers keep reading the untouched data shapes (card hero, plans for /planes, FAQ, related).
  const category = serviceCategory(SLUG);
  assert.equal(`${category.hero.title} ${category.hero.highlight}`, 'Servicio técnico y soporte para tus equipos y software');
  assert.deepEqual(Array.from(category.plans.items, plan => plan.name), ['Diagnóstico y solución puntual', 'Mantenimiento programado', 'Soporte para empresas']);
  assert.deepEqual(Array.from(category.related.slugs), ['infraestructura']);
  assert.equal(category.faq.items.length, 4);
});

test('S1 soporte redesign preserves the shared services card', () => {
  const { ServiceCategories } = h.load('src/components/services/ServiceCategories.tsx');
  const tree = expand(ServiceCategories());
  const card = links(tree).find(node => node.props.href === '/servicios/soporte-tecnico');
  assert.ok(card, 'soporte card');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryLabel')), 'Servicio técnico');
  assert.equal(clean(byType(card, 'span').find(node => node.props.className === 'categoryText')), 'Servicio técnico y soporte para tus equipos y software');
});

test('S2 hero follows the mockup with contextual diagnosis CTA, services anchor and the HTML chip row over the photo', async () => {
  const tree = await render();
  assert.equal(byType(tree, 'h1').length, 1, 'one h1');
  const h1 = byType(tree, 'h1')[0];
  assert.equal(clean(h1), 'Que tu tecnología vuelva a trabajar contigo.');
  assert.deepEqual(byType(h1, 'span').map(clean), ['contigo.'], 'highlight');
  const hero = byType(tree, 'header').find(node => nodes(node).includes(h1));
  const crumbs = nodes(hero).find(node => node.props?.['aria-label'] === 'Ruta de navegación');
  assert.deepEqual(links(crumbs).map(node => [clean(node), node.props.href]), [['Inicio', '/'], ['Servicios', '/servicios']]);
  assert.equal(clean(nodes(crumbs).find(node => node.props?.['aria-current'] === 'page')), 'Servicio técnico');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'EQUIPOS Y SOFTWARE'), 'eyebrow');
  assert.ok(byType(hero, 'p').some(node => clean(node) === 'Revisamos qué falla, te explicamos las opciones y acordamos contigo cómo resolverlo.'), 'lead');
  assert.equal(link(hero, 'Solicitar diagnóstico').props.href, CONTACT);
  assert.equal(link(hero, 'Ver servicios').props.href, '#servicios');
  assert.equal(section(tree, 'atencion-title').props.id, 'servicios', 'anchor target is "La atención que necesita tu equipo."');
  assert.deepEqual(srcs(hero), [art('hero')]);
  const figure = byType(hero, 'figure')[0];
  assert.deepEqual(byType(byType(figure, 'ol')[0], 'li').map(clean), ['Diagnóstico', 'Propuesta', 'Atención'], 'chip row rendered as HTML over the photo');
});

test('S3 sections follow the mockup order and copy', async () => {
  const tree = await render(), all = nodes(tree);
  assert.deepEqual(byType(tree, 'h2').map(clean), [
    '¿Qué está frenando tu trabajo?', 'La atención que necesita tu equipo.', 'Primero entendemos la falla. Después acordamos la solución.',
    'Conoce qué se ha hecho y qué sigue.', 'Cuéntanos qué está pasando.', 'Preguntas frecuentes', 'Servicios relacionados', '¿Qué está fallando en tu equipo?',
  ]);
  const ids = ['frena-title', 'atencion-title', 'process-title', 'seguimiento-title', 'caso-title', 'preguntas-servicio-title', 'quote-title'];
  const positions = ids.map(id => all.indexOf(section(tree, id)));
  assert.ok(positions.every(index => index >= 0), 'every section rendered');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'mockup order');

  const problems = section(tree, 'frena-title');
  assert.deepEqual(cards(problems), [
    ['Equipo lento o bloqueado', 'Tu equipo tarda demasiado en responder, se congela o no te deja trabajar con normalidad.'],
    ['Programas mal configurados', 'Algún programa no funciona como esperas, presenta errores o necesita ajustes.'],
    ['Mantenimiento pendiente', 'Tu equipo acumula polvo, se calienta más de lo normal o ya lleva tiempo sin una revisión.'],
  ]);
  assert.deepEqual(srcs(problems), ['lento', 'configuracion', 'limpieza'].map(art));

  const services = section(tree, 'atencion-title');
  assert.deepEqual(srcs(services), ['limpieza', 'codigo'].map(art), 'two thumbnails');
  assert.deepEqual(cards(services), [
    ['Diagnóstico', 'Identificamos la causa del problema y te presentamos las alternativas de solución.'],
    ['Mantenimiento preventivo', 'Realizamos limpieza, revisión y ajustes para que tu equipo se mantenga estable y funcione mejor.'],
    ['Mantenimiento correctivo', 'Atendemos las fallas diagnosticadas en tu equipo o software.'],
    ['Configuración', 'Ajustamos tus equipos, programas y periféricos según tus necesidades de trabajo.'],
    ['Soporte remoto o presencial', 'Te atendemos según la disponibilidad del servicio y tu ubicación.'],
    ['Acompañamiento a empresas', 'Brindamos atención continua con visitas y canales de comunicación acordados.'],
  ]);
  assert.ok(byType(services, 'p').some(node => clean(node) === 'Repuestos, licencias y desplazamientos se cotizan aparte.'), 'quoted-apart note');
  const plans = links(tree).filter(node => node.props.href === '/planes');
  assert.deepEqual(plans.map(clean), ['Ver planes'], 'exactly one Ver planes');
  const block = nodes(tree).find(node => node.props?.['data-plans-link'] !== undefined);
  assert.ok(nodes(services).includes(block) && nodes(block).includes(plans[0]), 'plans link in the services band');
  assert.match(clean(block), /¿Buscas un plan\?/);

  const process = section(tree, 'process-title');
  assert.deepEqual(srcs(process), [art('diagnostico')]);
  const steps = byType(byType(process, 'ol')[0], 'li');
  assert.deepEqual(steps.map(item => [clean(byType(item, 'span')[0]), clean(byType(item, 'h3')[0]), clean(byType(item, 'p')[0])]), [
    ['01', 'Recibimos tu caso', 'Escuchamos qué está ocurriendo con tu equipo o programa.'],
    ['02', 'Diagnosticamos', 'Revisamos el equipo y/o el software para identificar la causa de la falla y las opciones de solución.'],
    ['03', 'Acordamos y atendemos', 'La atención se realiza con tu aprobación.'],
    ['04', 'Verificamos contigo', 'Probamos el equipo o el software y revisamos juntos que quede funcionando según lo acordado.'],
  ]);
  assert.deepEqual(steps.map(item => String(item.props.className ?? '').includes('highlight')), [false, false, true, false], 'step 03 highlighted');

  const tracking = section(tree, 'seguimiento-title');
  assert.ok(byType(tracking, 'p').some(node => clean(node) === 'Durante la atención, te explicamos los hallazgos y la próxima acción.'));
  assert.deepEqual(srcs(tracking), [art('seguimiento')]);
  assert.equal(clean(byType(tracking, 'figcaption')[0]), 'Ejemplo ilustrativo de seguimiento.');

  const closing = section(tree, 'quote-title');
  assert.equal(nodes(tree).filter(node => node.props?.['data-service-closing'] !== undefined).length, 1, 'single closing');
  assert.notEqual(closing.props['data-service-closing'], undefined, 'closing marked');
  assert.equal(clean(byType(closing, 'h2')[0]), '¿Qué está fallando en tu equipo?');
  assert.ok(byType(closing, 'p').some(node => clean(node) === 'Cuéntanos el problema y te indicamos los siguientes pasos.'));
  assert.equal(link(closing, 'Solicitar servicio técnico').props.href, CONTACT);
  const whatsapp = links(tree).filter(node => String(node.props.href).startsWith('https://wa.me/'));
  assert.equal(whatsapp.length, 1, 'one WhatsApp anchor');
  assert.ok(nodes(closing).includes(whatsapp[0]), 'WhatsApp in the closing');
  assert.equal(whatsapp[0].props.href, whatsAppMessageUrl(serviceCategory(SLUG).cta.whatsapp));
  assert.match(whatsapp[0].props.rel, /noopener/);
  assert.deepEqual(links(tree).filter(node => String(node.props.href).startsWith('/contacto')).map(node => [clean(node), node.props.href]),
    [['Solicitar diagnóstico', CONTACT], ['Solicitar servicio técnico', CONTACT]]);
});

test('S3 FAQ shows the three mockup questions with existing answers, mirrored once in FAQPage JSON-LD, beside the infraestructura card', async () => {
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
  assert.ok(nodes(faq).includes(related), 'related card beside the FAQ');
  assert.deepEqual(links(related).map(node => [clean(node), node.props.href]), [['También podemos ayudarte con infraestructura', '/servicios/infraestructura']]);
});

test('S3 a missing source FAQ answer fails loudly instead of silently shrinking the FAQ', () => {
  const category = serviceCategory(SLUG);
  const items = category.faq.items.filter(item => item.question !== '¿Los repuestos y las licencias están incluidos en el servicio técnico?');
  assert.throws(() => CUSTOM_LAYOUTS[SLUG]({ category: { ...category, faq: { ...category.faq, items } } }), /¿Los repuestos y las licencias están incluidos en el servicio técnico\?/);
});

test('S4 the case form has a labelled single-choice profile group and four labelled fields, and works without JavaScript', async () => {
  const tree = await render();
  const block = section(tree, 'caso-title');
  const radios = byType(block, 'input').filter(input => input.props.type === 'radio');
  assert.deepEqual(radios.map(input => input.props.value), ['Personas', 'Emprendimientos', 'Empresas']);
  assert.equal(new Set(radios.map(input => input.props.name)).size, 1, 'one radio group');
  const group = byType(block, 'fieldset')[0];
  assert.ok(clean(byType(group, 'legend')[0]), 'group has a legend');
  for (const radio of radios) {
    const label = byType(group, 'label').find(node => nodes(node).includes(radio));
    assert.equal(clean(label), radio.props.value, 'chip label wraps its radio');
  }
  const form = byType(block, 'form')[0];
  assert.ok(form, 'a form, not an anchor');
  assert.ok(!nodes(form).includes(radios[0]), 'profile chips stay outside the submitted form');
  const labels = byType(form, 'label');
  const fields = byType(form, 'input').filter(input => input.props.type !== 'hidden');
  assert.deepEqual(fields.map(input => [clean(labels.find(label => label.props.htmlFor === input.props.id)), input.props.placeholder]), FIELDS);
  for (const input of fields) assert.equal(input.props.name, undefined, 'visible fields are never submitted by name');
  const wa = new URL(whatsAppMessageUrl(BASE));
  assert.equal(form.props.action, `${wa.origin}${wa.pathname}`, 'same configured WhatsApp number');
  assert.equal(String(form.props.method).toLowerCase(), 'get');
  assert.equal(form.props.target, '_blank');
  const named = nodes(form).filter(node => node.props?.name !== undefined);
  assert.deepEqual(named.map(node => [node.type, node.props.type, node.props.name, node.props.value]), [['input', 'hidden', 'text', BASE]], 'only the hidden text with the default message');
  const button = byType(form, 'button')[0];
  assert.equal(button.props.type, 'submit');
  assert.equal(clean(button), 'Enviar mi caso por WhatsApp');
});

test('S4 the composed message adds only the completed fields to the existing WhatsApp text and opens it in a new tab', async () => {
  const { composeCaseMessage } = h.load('src/components/services/layouts/SoporteCaseForm.tsx');
  // With completed fields, the template sentences with ___ blanks are dropped; only the greeting stays (L8).
  const GREETING = 'Hola, quiero cotizar un servicio técnico.';
  assert.equal(composeCaseMessage(BASE, {}), BASE, 'nothing completed → default text');
  assert.equal(composeCaseMessage(BASE, { perfil: '', equipo: '  ', falla: '', desde: '', ubicacion: '' }), BASE, 'blank fields omitted');
  assert.equal(composeCaseMessage(BASE, { perfil: 'Empresas', equipo: 'Portátil', falla: 'No enciende', desde: 'Desde ayer', ubicacion: 'Oficina en Centro' }),
    `${GREETING}\n\nTipo de cliente: Empresas\nEquipo o programa: Portátil\nDescripción de la falla: No enciende\nDesde cuándo ocurre: Desde ayer\nUbicación: Oficina en Centro`);
  assert.equal(composeCaseMessage(BASE, { equipo: 'Antivirus', ubicacion: '' }), `${GREETING}\n\nEquipo o programa: Antivirus`);
  assert.doesNotMatch(composeCaseMessage(BASE, { falla: 'Lento' }), /___/, 'no template blanks once a field is completed');

  const tree = await render();
  const form = byType(section(tree, 'caso-title'), 'form')[0];
  let prevented = false;
  opened.length = 0;
  form.props.onSubmit({ preventDefault: () => { prevented = true; } });
  assert.ok(prevented, 'JavaScript path does not navigate the page');
  assert.deepEqual(opened.map(args => [...args]), [[whatsAppMessageUrl(BASE), '_blank', 'noopener,noreferrer']], 'same helper URL, new tab');
  const source = readFileSync('src/components/services/layouts/SoporteCaseForm.tsx', 'utf8');
  assert.match(source, /^'use client';/);
  assert.doesNotMatch(source, /localStorage|sessionStorage|fetch\(|document\.cookie|XMLHttpRequest|sendBeacon/, 'nothing stored or sent to the site');
});

test('S6 visible text and alts carry no prices, durations, guarantees or art-only text; each export used in mockup order', async () => {
  const tree = await render(), copy = clean(tree);
  for (const pattern of [/\$\s?\d/, /\bCOP\b/, /\d+\s*(min|semanas?|d[ií]as?|mes(es)?|horas?)\b/i, /\d+\s*%/, /24\s*\/\s*7|inmediat|respuesta en|garantiz|garantía|ilimitad/i,
    /ST-018|Solicitud ST|Caso recibido|Revisión inicial|Propuesta de atención|Atención y verificación|Diagnóstico en revisión|Portátil de oficina|Cargando|Última actividad|Próximo paso/i]) assert.doesNotMatch(copy, pattern);
  const closing = section(tree, 'quote-title');
  const outside = nodes(tree).filter(node => node.type === 'section' && node !== closing && node.props['aria-labelledby'] !== 'caso-title');
  assert.doesNotMatch(clean(outside), /WhatsApp/, 'WhatsApp only in the case form and the closing');
  const images = byType(tree, 'next/image');
  assert.deepEqual(images.map(image => image.props.src), ['hero', 'lento', 'configuracion', 'limpieza', 'limpieza', 'codigo', 'diagnostico', 'seguimiento'].map(art));
  assert.deepEqual([...new Set(images.map(image => image.props.src))], ART.map(art), 'every derived export rendered');
  for (const image of images) {
    assert.match(image.props.alt, /^(Imagen|Vista conceptual) ilustrativa: .+\.$|^Vista conceptual: .+\.$/, image.props.src);
    assert.doesNotMatch(image.props.alt, /\d|ST-|garantiz|inmediat/i, image.props.src);
  }
  assert.equal(byType(tree, 'button').length, 1, 'only the case form submits');
});

const webpSize = bytes => {
  const chunk = bytes.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1];
  if (chunk === 'VP8L') { const bits = bytes.readUInt32LE(21); return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]; }
  return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
};

test('S5 the seven derived illustrations are real WebP files within 1536px', () => {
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
});

test('S5 S6 typed art keys and isolated CSS with commented navbar clearance, focus, labelled controls and reduced-motion scrolling', () => {
  const source = readFileSync('src/components/services/layouts/SoporteLayout.tsx', 'utf8');
  assert.match(source, /from '\.\/SoporteLayout\.module\.css'/);
  assert.match(source, /\} as const;\s*type ArtKey = keyof typeof ART;/);
  assert.match(source, /satisfies ServiceCategory\['hero'\]/);
  const css = readFileSync('src/components/services/layouts/SoporteLayout.module.css', 'utf8');
  assert.match(css, /font-family: var\(--font-outfit\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\/\*[^*]*76px[^*]*\*\/\s*scroll-margin-top: 94px;/, 'commented anchor clearance');
  assert.match(css, /\/\*[^*]*76px[^*]*\*\/\s*padding-top: 76px;/, 'commented hero clearance');
  assert.doesNotMatch(css, /margin: -96px/, 'full-bleed route needs no breakout of the shared wrapper padding (L8)');
  assert.doesNotMatch(css, /!important/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /:global\(html\):has\(\.root\) \{\s*scroll-behavior: auto;/);
  assert.doesNotMatch(readFileSync('src/components/services/layouts/CustomLayouts.module.css', 'utf8'), /\.soporte/);
});
