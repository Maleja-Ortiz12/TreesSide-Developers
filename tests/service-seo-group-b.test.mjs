import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// service-pages-remaining T2 (S2, S11-S20): soporte-tecnico, marketplaces, infraestructura, sitios-web and agropecuario
// with service-specific commercial and SEO content. Production modules rendered without a server (harness of
// service-seo-content.test.mjs).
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
const { FEATURED_PROJECTS } = h.load('src/data/content.ts');
const page = h.load('src/app/servicios/[categoria]/page.tsx');
const { CUSTOM_LAYOUTS } = h.load('src/components/services/layouts/index.ts');
const render = async slug => expand(await page.default({ params: Promise.resolve({ categoria: slug }) }));
const WA = 'https://wa.me/573057173986';
const SUFFIX = ' | TreesSet Developers';

// Per page: exact H1, WhatsApp message (S19 template), related slugs, verified references and the service rules of S11-S15.
const PAGES = {
  // soporte-service S1-S4: the updated mockup copy replaced the generic template (soporte-layout.test.mjs); metadata, the
  // WhatsApp message and the related link stay; the FAQ shows three mockup questions answered by data items 0, 1 and 2.
  'soporte-tecnico': {
    h1: 'Que tu tecnología vuelva a trabajar contigo.',
    whatsapp: 'Hola, quiero cotizar un servicio técnico. Mi equipo o sistema es ___, el problema es ___ y estoy en ___.',
    related: ['infraestructura'],
    references: [],
    must: [/[Dd]iagnóstico/, /[Mm]antenimiento preventivo/, /[Mm]antenimiento correctivo/, /[Cc]onfiguración/, /remot[oa] o presencial/, /según disponibilidad/, /[Rr]epuestos, licencias y desplazamientos/],
    mustNot: [/24\s*\/\s*7|cobertura|repuestos incluidos|atención permanente|atención inmediata|respuesta en/i],
    isolated: '#servicios',
    quote: [/problema/, /siguientes pasos/],
    faq: [['¿Atienden remoto o presencial?', 0], ['¿El diagnóstico incluye la reparación?', 1], ['¿Qué se cotiza por separado?', 2]],
    concept: /Ejemplo ilustrativo de seguimiento\./,
    ids: ['frena-title', 'atencion-title', 'process-title', 'seguimiento-title', 'caso-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'],
  },
  marketplaces: {
    h1: 'Muchos vendedores. Una experiencia bien conectada.',
    isolated: '#experiencias',
    quote: [/venderán/, /pagos/],
    faq: [['¿Qué lo diferencia de una tienda virtual?', 0], ['¿Puede cobrar comisiones?', 1], ['¿Se puede empezar sin pagos en línea?', 2]],
    concept: /Vista conceptual · Datos de ejemplo/,
    ids: ['experiencias-title', 'flow-title', 'features-title', 'payments-title', 'admin-title', 'references-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'],
    whatsapp: 'Hola, quiero cotizar un marketplace. Mi modelo de negocio es ___, los vendedores serían ___ y necesito ___.',
    related: ['ecommerce', 'sistemas-de-gestion'],
    references: ['equipo-gudfy', 'equipo-tanku'],
    provenance: [/experiencia laboral/, /no (son )?proyectos de clientes de TreesSet/],
    must: [/tienda propia/, /varios vendedores/, /[Rr]oles/, /[Pp]agos divididos/, /comisiones/, /liquidaciones/, /requisitos/, /proveedor/],
    mustNot: [/Gudfy[^.]*cliente de TreesSet|clientes? como Gudfy|clientes? como Tanku/i],
  },
  // infraestructura-service S1-S4: the updated mockup copy replaced the generic template (infraestructura-layout.test.mjs);
  // metadata, the WhatsApp message, the related links and the visible honesty note stay; the FAQ shows three mockup
  // questions answered by data items 1, 2 and 0.
  infraestructura: {
    h1: 'Tu aplicación necesita una base bien preparada.',
    whatsapp: 'Hola, quiero cotizar un servicio de infraestructura. Mi aplicación es ___, hoy usamos ___ y necesito ___.',
    related: ['soporte-tecnico', 'sistemas-de-gestion'],
    references: [],
    must: [/[Ss]ervidores en la nube/, /[Dd]espliegue/, /[Dd]ominio/, /[Rr]espaldos/, /[Mm]onitoreo/, /[Ii]mplementación/, /[Aa]dministración recurrente/, /disponibilidad absoluta/, /seguridad total/],
    mustNot: [/certificad|SSL|TLS|100\s*%|99[.,]\d|siempre disponible|sin caídas|a prueba de/i],
    isolated: '#servicios',
    quote: [/dónde funciona hoy/, /necesitas resolver/],
    faq: [['¿Pueden trabajar con mi proveedor actual?', 1], ['¿Quién paga la nube y el dominio?', 2], ['¿Qué incluye la administración recurrente?', 0]],
    concept: /Vista ilustrativa · Datos de ejemplo/,
    ids: ['base-title', 'sostiene-title', 'entornos-title', 'modalidades-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'],
  },
  // corporativos-service S1-S4: the updated mockup copy replaced the generic template (corporativos-layout.test.mjs);
  // metadata, the WhatsApp message, related links, references and provenance stay; the FAQ shows three mockup questions
  // answered by data items 0, 1 and 3, and the source accessibility caveat stays visible.
  'sitios-web': {
    h1: 'Que tu web explique lo que haces. Y dé ganas de conocerte.',
    isolated: '#ejemplos',
    quote: [/público/, /idiomas/],
    faq: [['¿Qué materiales necesito?', 0], ['¿Podré actualizar el contenido?', 1], ['¿Puede estar en varios idiomas?', 3]],
    concept: /Diseños ilustrativos · Contenido de ejemplo/,
    ids: ['clara-title', 'organizacion-title', 'secciones-title', 'pantallas-title', 'references-title', 'incluye-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'],
    // S4: the one authorized guarantee wording is this exact SEO negation; every other guarantee check still applies.
    seoNegation: 'Las posiciones en buscadores no se garantizan.',
    whatsapp: 'Hola, quiero cotizar un sitio web corporativo. Mi organización es ___ y necesito ___.',
    related: ['ecommerce', 'redes-sociales'],
    references: ['equipo-bendita-gracia', 'equipo-la-lupe'],
    provenance: [/solo las funciones que se entregaron/],
    must: [/[Ss]ervicios/, /[Pp]royectos/, /[Ff]ormulario/, /[Cc]ontacto/, /idiomas/, /certificaciones de accesibilidad/],
    mustNot: [/primer(a|o)? (lugar|página|puesto) en Google|posicionamiento asegurado|sitio accesible certificado/i],
    lupe: /panel|reserva|pago|inventario/i,
  },
  agropecuario: {
    h1: 'Lo que pasa en tu finca, organizado en un solo lugar.',
    isolated: '#modulos',
    quote: [/qué produces/, /conectividad/],
    faq: [['¿Puede funcionar sin internet?', 0], ['¿Puedo empezar por una actividad o proceso prioritario?', 1], ['¿Se puede conectar con sensores?', 2]],
    concept: /Ejemplo conceptual de organización/,
    ids: ['informacion-title', 'modulos-title', 'consulta-title', 'campo-title', 'references-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title'],
    whatsapp: 'Hola, quiero cotizar una solución agropecuaria. Mi operación es ___ y necesito registrar ___.',
    related: ['sistemas-de-gestion', 'datos-y-analitica'],
    references: ['equipo-aplicacion-de-gestion-agropecuaria'],
    provenance: [/proyecto personal/, /no (es )?un desarrollo para un cliente/, /ilustración conceptual/],
    must: [/[Cc]ultivos/, /[Gg]anadería/, /[Ii]nventario/, /[Cc]ostos/, /conectividad/, /sin conexión/, /sensores/],
    mustNot: [/funciona sin conexión en todo|incluye sensores|monitoreo en tiempo real incluido/i],
  },
};

const FORBIDDEN = [
  [/Plan (básico|medio|completo)/, 'plan badge'],
  [/\$\s?\d|\bCOP\b|por cotizar/i, 'price'],
  [/\d+\s*(semanas?|d[ií]as?|mes(es)?|horas?)\b/i, 'duration'],
  [/testimonio|reseña|calificaci|estrellas|★|\d+\s*%/i, 'testimonial or rating'],
  [/ilimitad|mantenimiento incluido|garantizad|primer lugar en Google/i, 'unconfirmed promise'],
  [/pago único|cuota recurrente/i, 'plan billing'],
  [/garantiz|garantía/i, 'guarantee'],
];
// L2: first-plan names pinned out of the service pages.
const BANNED_PLAN_NAMES = ['Datos: Diagnóstico de datos', 'Herramienta puntual', 'Flujo puntual', 'API a medida', 'Agenda digital', 'Registro de campo',
  'Diagnóstico y solución puntual', 'Directorio especializado', 'Puesta en marcha', 'Web informativa'];
const closing = tree => nodes(tree).find(node => node.type === 'section' && node.props['data-service-closing'] !== undefined);
const waHref = message => `${WA}?text=${encodeURIComponent(message)}`;
const meta = slug => page.generateMetadata({ params: Promise.resolve({ categoria: slug }) });

for (const [slug, copy] of Object.entries(PAGES)) {
  test(`S20 /servicios/${slug} has a unique title and description of 70-160 characters, mirrored in metadata`, async () => {
    const category = serviceCategory(slug);
    assert.ok(category.metaTitle.endsWith(SUFFIX), `title suffix: ${category.metaTitle}`);
    const { length } = category.metaDescription;
    assert.ok(length >= 70 && length <= 160, `description length ${length}: ${category.metaDescription}`);
    for (const other of SERVICE_CATEGORIES.filter(item => item.slug !== slug)) {
      assert.notEqual(other.metaTitle, category.metaTitle, `title shared with ${other.slug}`);
      assert.notEqual(other.metaDescription, category.metaDescription, `description shared with ${other.slug}`);
    }
    const data = await meta(slug);
    assert.equal(data.title, category.metaTitle);
    assert.equal(data.description, category.metaDescription);
    assert.equal(data.openGraph.title, category.metaTitle);
    assert.equal(data.alternates.canonical, `/servicios/${slug}`);
    assert.equal(data.keywords, undefined, 'no meta keywords');
    assert.equal(data.robots, undefined, 'no noindex');
  });

  test(`S16 /servicios/${slug} has one specific H1 and a hero quote CTA to /contacto?servicio=${slug}`, async () => {
    const tree = await render(slug);
    const h1 = byType(tree, 'h1');
    assert.equal(h1.length, 1, 'one h1');
    assert.equal(clean(h1[0]), copy.h1);
    const hero = byType(tree, 'header').find(node => nodes(node).includes(h1[0]));
    const lead = byType(hero, 'p').map(clean).filter(item => item.length > 80);
    assert.equal(lead.length, 1, 'one brief presentation');
    assert.ok(lead[0].length <= 260, `brief presentation: ${lead[0].length}`);
    // Isolated mockup layout (soporte): route-local button classes and an in-page anchor as the secondary action.
    if (copy.isolated) {
      assert.ok(CUSTOM_LAYOUTS[slug], `isolated ${slug} layout`);
      const own = links(hero).filter(link => String(link.props.className) === 'primary');
      assert.equal(own.length, 1, 'one principal hero button');
      assert.equal(own[0].props.href, `/contacto?servicio=${slug}`);
      assert.ok(links(hero).some(link => link.props.href === copy.isolated), 'in-page anchor');
      const quotes = links(tree).filter(link => String(link.props.href).startsWith('/contacto'));
      assert.equal(quotes.length, 2, 'hero and closing quote CTAs');
      for (const link of quotes) assert.equal(link.props.href, `/contacto?servicio=${slug}`);
      return;
    }
    const primary = links(hero).filter(link => String(link.props.className).includes('btn-primary'));
    assert.equal(primary.length, 1, 'one principal hero button');
    assert.equal(primary[0].props.href, `/contacto?servicio=${slug}`);
    const contact = links(tree).filter(link => String(link.props.href).startsWith('/contacto'));
    assert.equal(contact.length, 2, 'hero and closing quote CTAs');
    for (const link of contact) assert.equal(link.props.href, `/contacto?servicio=${slug}`);
  });

  test(`S2 S16 /servicios/${slug} renders audience, problems, scope, process, FAQ and closing in order`, async () => {
    const tree = await render(slug), all = nodes(tree), category = serviceCategory(slug);
    if (copy.ids) {
      const order = copy.ids.map(id => { assert.equal(sections(tree, id).length, 1, id); return all.indexOf(section(tree, id)); });
      assert.deepEqual([...order].sort((a, b) => a - b), order, 'sections in mockup order');
      assert.equal(byType(tree, 'h2').filter(node => !clean(node)).length, 0, 'no empty headings');
      const steps = byType(byType(section(tree, 'process-title'), 'ol')[0], 'li');
      assert.ok(steps.length >= 3 && steps.length <= 5, `process steps ${steps.length}`);
      for (const step of steps) assert.ok(clean(byType(step, 'h3')[0]) && clean(byType(step, 'p')[0]), 'step title and text');
      assert.equal(sections(tree, 'offers-title').length, 0, 'no generic offers');
      const end = closing(tree);
      assert.equal(end, section(tree, 'quote-title'), 'mockup closing');
      const asks = byType(end, 'p').map(clean).join(' ');
      for (const pattern of copy.quote) assert.match(asks, pattern);
      const whatsapp = links(end).filter(link => String(link.props.href).startsWith('https://wa.me/'));
      assert.equal(whatsapp.length, 1, 'one WhatsApp link');
      assert.equal(whatsapp[0].props.href, waHref(copy.whatsapp));
      assert.match(whatsapp[0].props.rel, /noopener/);
      assert.equal(links(tree).filter(link => String(link.props.href).startsWith('https://wa.me/')).length, 1, 'WhatsApp only in the closing');
      return;
    }
    const ids = ['audiencia-title', 'problemas-title', 'desarrollo-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title'];
    for (const id of ids) assert.equal(sections(tree, id).length, 1, `one #${id}`);
    assert.equal(sections(tree, 'offers-title').length, 0, 'mockup offers replaced by the scope');
    const order = [...ids.map(id => section(tree, id)), closing(tree)].map(node => all.indexOf(node));
    assert.ok(order.every(index => index >= 0), 'every section rendered');
    assert.deepEqual([...order].sort((a, b) => a - b), order, 'sections in commercial order');

    assert.ok(clean(byType(section(tree, 'audiencia-title'), 'p')[0]).length > 40, 'audience text');
    const problems = byType(section(tree, 'problemas-title'), 'li');
    assert.ok(problems.length >= 3 && problems.length <= 6, `problems: ${problems.length}`);
    const develop = section(tree, 'desarrollo-title');
    const items = byType(develop, 'li').map(clean);
    assert.ok(items.length >= 4 && items.length <= 8, `scope items: ${items.length}`);
    for (const item of items) assert.match(item, /^[^:]+: .+\.$/, `"Label: detail." ${item}`);
    const notes = byType(develop, 'p').filter(node => node.props['data-scope-note'] !== undefined);
    assert.equal(notes.length, 1, 'scope note');
    assert.equal(clean(notes[0]), category.scopeFeatures.note);

    const process = section(tree, 'process-title');
    const steps = byType(byType(process, 'ol')[0], 'li');
    assert.ok(steps.length >= 3 && steps.length <= 5, `process steps: ${steps.length}`);
    for (const step of steps) assert.ok(clean(byType(step, 'h3')[0]) && clean(byType(step, 'p')[0]), 'step title and text');

    const end = closing(tree);
    assert.ok(clean(byType(end, 'h2')[0]), 'closing title');
    assert.ok(byType(end, 'p').some(node => clean(node).length > 60), 'what to send to quote');
    const whatsapp = links(end).filter(link => String(link.props.href).startsWith('https://wa.me/'));
    assert.equal(whatsapp.length, 1, 'one WhatsApp link');
    assert.equal(whatsapp[0].props.href, waHref(copy.whatsapp));
    const url = new URL(whatsapp[0].props.href);
    assert.equal(`${url.origin}${url.pathname}`, WA);
    assert.equal(url.searchParams.get('text'), copy.whatsapp);
    assert.match(copy.whatsapp, /^Hola, quiero cotizar .+___/);
    assert.match(whatsapp[0].props.rel, /noopener/);
    assert.equal(links(tree).filter(link => String(link.props.href).startsWith('https://wa.me/')).length, 1, 'WhatsApp only in the closing');
  });

  test(`S16 /servicios/${slug} answers 3-5 own FAQs, mirrored once in FAQPage JSON-LD and not reused by other pages`, async () => {
    const tree = await render(slug), category = serviceCategory(slug);
    const details = byType(section(tree, 'preguntas-servicio-title'), 'details');
    const faq = details.map(item => [clean(byType(item, 'summary')[0]), clean(byType(item, 'p')[0])]);
    assert.ok(faq.length >= 3 && faq.length <= 5, `FAQ count ${faq.length}`);
    // Mockup questions answered verbatim by the listed data items; own questions/answers stay unique across pages.
    if (copy.faq) {
      assert.deepEqual(faq, copy.faq.map(([question, index]) => [question, category.faq.items[index].answer]));
      const ld = nodes(tree).filter(node => node.type === 'script' && node.props.type === 'application/ld+json')
        .map(node => JSON.parse(node.props.dangerouslySetInnerHTML.__html)).filter(schema => schema['@type'] === 'FAQPage');
      assert.equal(ld.length, 1, 'one FAQPage');
      assert.deepEqual(ld[0], {
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: faq.map(([name, answer]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } })),
      });
      for (const other of SERVICE_CATEGORIES.filter(item => item.slug !== slug)) {
        for (const item of other.faq?.items ?? []) {
          assert.ok(!faq.some(([question]) => question === item.question), `question reused from ${other.slug}: ${item.question}`);
          assert.ok(!faq.some(([, answer]) => answer === item.answer), `answer reused from ${other.slug}`);
        }
      }
      return;
    }
    assert.deepEqual(faq, Array.from(category.faq.items, item => [item.question, item.answer]));
    const schemas = nodes(tree).filter(node => node.type === 'script' && node.props.type === 'application/ld+json')
      .map(node => JSON.parse(node.props.dangerouslySetInnerHTML.__html)).filter(schema => schema['@type'] === 'FAQPage');
    assert.equal(schemas.length, 1, 'one FAQPage');
    assert.deepEqual(schemas[0], {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faq.map(([name, answer]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } })),
    });
    for (const other of SERVICE_CATEGORIES.filter(item => item.slug !== slug)) {
      for (const item of other.faq?.items ?? []) {
        assert.ok(!faq.some(([question]) => question === item.question), `question reused from ${other.slug}: ${item.question}`);
        assert.ok(!faq.some(([, answer]) => answer === item.answer), `answer reused from ${other.slug}`);
      }
    }
  });

  test(`S20 /servicios/${slug} links to related existing services`, async () => {
    const tree = await render(slug);
    const related = links(section(tree, 'relacionados-title')).filter(link => String(link.props.href).startsWith('/servicios/'));
    assert.deepEqual(related.map(link => link.props.href), copy.related.map(item => `/servicios/${item}`));
    for (const item of copy.related) {
      assert.notEqual(item, slug, 'no self link');
      assert.ok(SERVICE_CATEGORIES.some(category => category.slug === item), `route /servicios/${item} exists`);
    }
  });

  test(`S17 /servicios/${slug} shows only verified references with honest provenance`, async () => {
    const tree = await render(slug), category = serviceCategory(slug);
    const block = section(tree, 'references-title');
    if (!copy.references.length) {
      assert.equal(block, undefined, 'no references');
      assert.equal(category.references, undefined, 'no reference data');
      return;
    }
    assert.ok(block, 'references block');
    for (const id of copy.references) assert.ok(FEATURED_PROJECTS.some(project => project.id === id), `verified project ${id}`);
    assert.deepEqual([...category.references.projectIds].sort(), [...copy.references].sort());
    const titles = byType(block, 'h3').map(clean);
    assert.deepEqual(titles.sort(), Array.from(FEATURED_PROJECTS.filter(project => copy.references.includes(project.id)), project => project.title).sort());
    const lead = clean(byType(block, 'p')[0]);
    for (const pattern of copy.provenance) assert.match(lead, pattern, 'provenance wording');
    if (copy.lupe) {
      const claims = byType(tree, 'p').concat(byType(tree, 'li'), byType(tree, 'summary')).filter(node => text(node).includes('La Lupe'));
      for (const claim of claims) assert.doesNotMatch(clean(claim), copy.lupe, `La Lupe undelivered feature: ${clean(claim)}`);
    }
  });

  test(`S11-S16 /servicios/${slug} keeps the confirmed service scope and invents no prices, plazos, %, guarantees or plans`, async () => {
    const tree = await render(slug), full = clean(tree), category = serviceCategory(slug);
    if (copy.seoNegation) assert.ok(full.includes(copy.seoNegation), 'exact SEO negation present');
    const body = copy.seoNegation ? full.split(copy.seoNegation).join(' ') : full;
    for (const [pattern, what] of FORBIDDEN) assert.doesNotMatch(body, pattern, `no ${what}`);
    for (const pattern of copy.must) assert.match(body, pattern, `service content ${pattern}`);
    for (const pattern of copy.mustNot) assert.doesNotMatch(body, pattern, `no unconfirmed claim ${pattern}`);
    for (const name of BANNED_PLAN_NAMES) assert.ok(!body.includes(name), `no plan name ${name}`);
    const raw = text(tree);
    for (const plan of category.plans.items) {
      assert.ok(!raw.includes(plan.name), `no plan name ${plan.name}`);
      assert.ok(!raw.includes(plan.summary), `no plan summary ${plan.name}`);
      for (const item of plan.scope) assert.ok(!raw.includes(item), `no plan scope "${item}"`);
    }
    if (copy.concept) {
      assert.match(body, copy.concept, 'visible illustrative notice');
      assert.ok(category.plans.items.length, 'plans data kept for /planes');
      return;
    }
    assert.match(body, /Vista conceptual/, 'visible conceptual notice');
    assert.ok(category.plans.items.length, 'plans data kept for /planes');
  });
}
