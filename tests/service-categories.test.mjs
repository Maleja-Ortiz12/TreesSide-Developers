import test from 'node:test';
import assert from 'node:assert/strict';
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const site = 'https://treesset.com';
const get = async path => {
  const response = await fetch(`${base}${path}`);
  return { status: response.status, html: await response.text() };
};
// S1 (services-without-plans): visible page body only, without <head> metadata or React Flight payloads.
const bodyOf = html => html.replace(/^[\s\S]*?<body\b/, '').replace(/<script\b[\s\S]*?<\/script>/g, '');
const plansLinks = html => [...bodyOf(html).matchAll(/<a\b[^>]*href="\/planes"[^>]*>[\s\S]*?<\/a>/g)]
  .filter(([link]) => link.replace(/<!--[\s\S]*?-->|<[^>]+>/g, '').trim() === (html.includes('id="options-title"') ? 'Ver planes y alcances' : 'Ver planes'));
const assertNoPlans = (html, plans = []) => {
  const body = bodyOf(html);
  for (const id of ['planes', 'plans-title', 'planes-title']) assert.ok(!body.includes(`id="${id}"`), `no #${id} section`);
  assert.ok(!body.includes('Consultar este plan'), 'no "Consultar este plan"');
  assert.ok(!body.includes('Por cotizar'), 'no plan prices');
  assert.ok(!/href="\/contacto\?[^"]*opcion=/.test(body), 'no plan enquiry links');
  for (const plan of plans) assert.ok(!body.includes(plan), `no plan card: ${plan}`);
  assert.equal(plansLinks(html).length, 1, 'one visible "Ver planes" link to /planes');
};
// slug → [breadcrumb label, fragment of the mockup headline, first former plan name (now only on /planes)]
const CATEGORIES = {
  ecommerce: ['E-commerce', 'Dale a tus productos una tienda a su altura.', 'Catálogo digital'],
  'sistemas-de-gestion': ['Sistemas de gestión', 'Menos tareas dispersas. Más control de tu negocio.', 'Módulo esencial'],
  'datos-y-analitica': ['Datos y analítica', 'Tus datos, más claros. Tus decisiones, mejor informadas.', 'Diagnóstico de datos'],
  logistica: ['Logística empresarial', 'Tu equipo en movimiento. Tu operación, conectada.', 'Herramienta puntual'],
  'streaming-y-redes': ['Streaming y redes sociales', 'Tu contenido', 'Streaming web'],
  automatizacion: ['Automatización empresarial', 'Automatización de procesos y tareas repetitivas', 'Flujo puntual'],
  'inteligencia-artificial': ['Inteligencia artificial y APIs', 'Inteligencia artificial e integración de APIs para tu negocio', 'API a medida'],
  'reservas-y-citas': ['Reservas y citas', 'Que reservar sea fácil. Y organizarte también.', 'Agenda digital'],
  agropecuario: ['Soluciones agropecuarias', 'Lo que pasa en tu finca, organizado en un solo lugar.', 'Registro de campo'],
  'soporte-tecnico': ['Servicio técnico', 'Que tu tecnología vuelva a trabajar contigo.', 'Diagnóstico y solución puntual'],
  marketplaces: ['Marketplaces', 'Muchos vendedores. Una experiencia bien conectada.', 'Directorio especializado'],
  infraestructura: ['Infraestructura', 'Tu aplicación necesita una base bien preparada.', 'Puesta en marcha'],
  'sitios-web': ['Sitios web', 'Que tu web explique lo que haces. Y dé ganas de conocerte.', 'Web informativa'],
};

for (const [slug, [label, headline, firstPlan]] of Object.entries(CATEGORIES)) {
  test(`service category ${slug} is its own page following its mockup`, async () => {
    const { status, html } = await get(`/servicios/${slug}`);
    assert.equal(status, 200);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    const h1 = html.match(/<h1\b[\s\S]*?<\/h1>/)[0].replace(/<[^>]+>/g, '');
    assert.ok(h1.includes(headline), `headline: ${h1}`);
    const crumbs = html.match(/<nav[^>]*aria-label="Ruta de navegación"[\s\S]*?<\/nav>/)?.[0] ?? '';
    assert.ok(crumbs.includes('href="/"') && crumbs.includes('href="/servicios"') && crumbs.includes(label), 'breadcrumb');
    if (slug === 'marketplaces') {
      assertNoPlans(html, [firstPlan]);
      for (const art of ['hero','compradores','vendedores','administracion','productos','roles','perfiles','catalogo','moderacion','pedidos','panel','empaque','artesana','naturaleza']) assert.ok(html.includes('/images/services/marketplaces/'+art+'.webp'), art);
      assert.ok(html.includes('Interfaz ilustrativa · Datos de ejemplo'));
      assert.ok(html.includes('No son proyectos de clientes de TreesSet.'));
      assert.ok(!html.includes('id="closing-title"'));
      assert.equal((bodyOf(html).match(/data-service-closing/g)||[]).length,1);
      assert.ok(html.includes('id="experiencias"') && html.includes('href="#experiencias"'));
      return;
    }
    if (slug === 'agropecuario') {
      assertNoPlans(html, [firstPlan]);
      for (const art of ['hero','labores','insumos','costos','consulta','campo','panorama','actividades','cultivos','ganaderia','inventario','gastos','reportes']) assert.ok(html.includes('/images/services/agropecuario/'+art+'.webp'), art);
      assert.ok(html.includes('Ilustración conceptual · No es una captura real'));
      assert.ok(!html.includes('id="closing-title"'));
      assert.equal((html.match(/data-service-closing=/g)||[]).length,1);
      return;
    }
    if (slug === 'ecommerce') {
      assertNoPlans(html, [firstPlan]);
      assert.ok(html.includes('Ejemplo ilustrativo'));
      assert.ok(html.includes('ecommerce-store.webp'));
      assert.ok(html.includes('ecommerce-admin.webp'));
      assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
      return;
    }
    if (slug === 'datos-y-analitica') {
      assertNoPlans(html, [firstPlan]);
      for (let i = 1; i <= 5; i++) assert.ok(html.includes(`/images/services/datos/datos-${i}.webp`));
      assert.ok(html.includes('Datos de ejemplo'));
      assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
      assert.ok(!html.includes('id="closing-title"'), 'no duplicate closing');
      return;
    }
    // sistemas-gestion-service S1-S5: full-bleed mockup layout with its eight derived illustrations and a compact closing.
    if (slug === 'sistemas-de-gestion') {
      assertNoPlans(html, [firstPlan]);
      for (const art of ['hero', 'registros', 'asignacion', 'seguimiento', 'kanban', 'solicitud', 'inventario', 'tareas']) assert.ok(html.includes(`/images/services/sistemas-de-gestion/${art}.webp`), art);
      assert.ok(html.includes('Ejemplo ilustrativo · Datos de muestra'));
      assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
      assert.ok(!html.includes('id="closing-title"'), 'no duplicate closing');
      assert.ok(html.includes('id="modulos"') && html.includes('href="#modulos"'), 'modules anchor');
      return;
    }
    // reservas-service S1-S5: full-bleed mockup layout with its six derived illustrations, the real UptownHair capture and a compact closing.
    if (slug === 'reservas-y-citas') {
      assertNoPlans(html, [firstPlan]);
      for (const art of ['hero', 'horario', 'equipo', 'detalle', 'reserva', 'profesional']) assert.ok(html.includes(`/images/services/reservas-y-citas/${art}.webp`), art);
      assert.ok(html.includes('Interfaz ilustrativa · Datos de ejemplo'));
      assert.ok(html.includes('/images/projects/uptownhair.webp') && html.includes('Captura del proyecto'), 'UptownHair capture');
      assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
      assert.ok(!html.includes('id="closing-title"'), 'no duplicate closing');
      assert.ok(html.includes('id="como-funciona"') && html.includes('href="#como-funciona"'), 'how-it-works anchor');
      return;
    }
    // soporte-service S1-S5, L8: full-bleed mockup layout with its seven derived illustrations and a single closing band
    // (compact shared closing, as in the mockup).
    if (slug === 'soporte-tecnico') {
      assertNoPlans(html, [firstPlan]);
      for (const art of ['hero', 'lento', 'configuracion', 'limpieza', 'codigo', 'diagnostico', 'seguimiento']) assert.ok(html.includes(`/images/services/soporte-tecnico/${art}.webp`), art);
      assert.ok(html.includes('Ejemplo ilustrativo de seguimiento.'));
      assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
      assert.equal((bodyOf(html).match(/data-service-closing/g) || []).length, 1, 'one service closing');
      assert.ok(!html.includes('id="closing-title"'), 'compact closing: no shared "Lo que sigue" band');
      assert.ok(html.includes('id="servicios"') && html.includes('href="#servicios"'), 'services anchor');
      return;
    }
    // infraestructura-service S1-S5: full-bleed mockup layout with its six derived illustrations and a single closing band
    // (compact shared closing, as in the mockup).
    if (slug === 'infraestructura') {
      assertNoPlans(html, [firstPlan]);
      for (const art of ['hero', 'despliegue', 'accesos', 'respaldos', 'servidores', 'entornos']) assert.ok(html.includes(`/images/services/infraestructura/${art}.webp`), art);
      assert.ok(html.includes('Vista ilustrativa · Datos de ejemplo') && html.includes('Ejemplo de organización del entorno'));
      assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
      assert.equal((bodyOf(html).match(/data-service-closing/g) || []).length, 1, 'one service closing');
      assert.ok(!html.includes('id="closing-title"'), 'compact closing: no shared "Lo que sigue" band');
      assert.ok(html.includes('id="servicios"') && html.includes('href="#servicios"'), 'services anchor');
      return;
    }
    // logistica-service S1-S5: full-bleed mockup layout with its derived illustrations, the four AI-upscaled operation tiles
    // and a single closing band (compact shared closing, as in the mockup).
    if (slug === 'logistica') {
      assertNoPlans(html, [firstPlan]);
      for (const art of ['hero', 'tareas', 'rutas', 'evidencia', 'equipo', 'tablero', 'movil', 'carga', 'entregas', 'visitas', 'mantenimiento', 'activos']) assert.ok(html.includes(`/images/services/logistica/${art}.webp`), art);
      assert.ok(html.includes('Interfaz ilustrativa · Datos de ejemplo') && html.includes('Visualización conceptual'));
      assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
      assert.equal((bodyOf(html).match(/data-service-closing/g) || []).length, 1, 'one service closing');
      assert.ok(!html.includes('id="closing-title"'), 'compact closing: no shared "Lo que sigue" band');
      assert.ok(html.includes('id="funciones"') && html.includes('href="#funciones"'), 'functions anchor');
      return;
    }
    // corporativos-service S1-S5: full-bleed mockup layout with the supplied HABITA/RAÍCES/ANA art, three AI miniatures,
    // the real Bendita Gracia and La Lupe projects and a single closing band (compact shared closing).
    if (slug === 'sitios-web') {
      assertNoPlans(html, [firstPlan]);
      for (const art of ['hero', 'que-haces', 'por-que', 'contactarte', 'habita', 'raices', 'ana', 'contacto', 'pantallas']) assert.ok(html.includes(`/images/services/sitios-web/${art}.webp`), art);
      assert.ok(html.includes('Diseños ilustrativos · Contenido de ejemplo') && html.includes('Ejemplos conceptuales'));
      assert.ok(html.includes('Te mostramos solo las funciones que se entregaron.'));
      assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
      assert.equal((bodyOf(html).match(/data-service-closing/g) || []).length, 1, 'one service closing');
      assert.ok(!html.includes('id="closing-title"'), 'compact closing: no shared "Lo que sigue" band');
      assert.ok(html.includes('id="ejemplos"') && html.includes('href="#ejemplos"'), 'examples anchor');
      return;
    }
    const back = (html.match(/<a\b[^>]*href="\/servicios#categorias"[^>]*>[\s\S]*?<\/a>/) || [''])[0];
    assert.ok(back.replace(/<[^>]+>/g, '').includes('Volver a servicios'), 'back link');
    assertNoPlans(html, [firstPlan]);
    assert.ok(html.includes('Vista conceptual'));
    for (const art of ['hero', 'concept']) assert.ok(html.includes(`src="/images/services/${slug}-${art}.webp"`), art);
    assert.ok(html.includes('href="/contacto"'));
    assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
    assert.ok(html.includes(`property="og:url" content="${site}/servicios/${slug}"`));
    assert.match(html, /<meta name="description" content="[^"]{60,}"/);
    assert.match(html, /data-closing-footer|id="closing-title"/);
  });
}

test('category illustrations sit on tilting 3D stages', async () => {
  for (const slug of Object.keys(CATEGORIES)) {
    const { html } = await get(`/servicios/${slug}`);
    if (['agropecuario', 'marketplaces'].includes(slug)) { assert.ok(!html.includes('data-tilt')); continue; }
    if (slug === 'soporte-tecnico') { assert.ok(!html.includes('data-tilt')); continue; }
    if (slug === 'infraestructura') { assert.ok(!html.includes('data-tilt')); continue; }
    if (slug === 'logistica') { assert.ok(!html.includes('data-tilt')); continue; }
    if (slug === 'sitios-web') { assert.ok(!html.includes('data-tilt')); continue; }
    if (['ecommerce', 'datos-y-analitica', 'sistemas-de-gestion', 'reservas-y-citas'].includes(slug)) { assert.ok(!html.includes('data-tilt')); continue; }
    for (const art of ['hero', 'concept']) {
      const stage = html.match(new RegExp(`<div[^>]*data-art-3d="${art}"[^>]*>[\\s\\S]*?<\\/div>`))?.[0] ?? '';
      assert.match(stage, /data-tilt/, `${slug} ${art} tilts`);
      assert.ok(stage.includes(`src="/images/services/${slug}-${art}.webp"`), `${slug} ${art} inside its stage`);
    }
  }
});

const CUSTOM = {
  // restaurantes-operacion S2-S3: Pedidos y cocina, todo conectado actualizado.png, painted as full-width bands with a compact closing.
  restaurantes: {
    label: 'Restaurantes',
    headline: 'Pedidos, caja y cocina. Todo conectado.',
    texts: ['TECNOLOGÍA PARA RESTAURANTES', 'Una app o web para coordinar tu restaurante, desde que entra el pedido hasta el cierre de caja.',
      'Hablemos de mi restaurante', 'Ver cómo funciona', 'Una sola operación. Cuatro áreas conectadas.',
      'Pedidos', 'Administración', 'Caja', 'Cocina', 'Así fluye un pedido en tu restaurante.',
      'Entra el pedido', 'Cocina lo recibe', 'Se prepara y entrega', 'Se cobra y registra',
      'Ejemplo de flujo · Funciones según alcance', 'Tu menú también puede recibir pedidos.',
      'Integraciones, pagos en línea y domicilios se cotizan según alcance.',
      'Empieza con lo que tu restaurante necesita.', 'Un local', 'Varias sedes', 'Crecimiento por módulos',
      'Una referencia real: La Lupe.', 'Ver proyecto La Lupe', 'Quiero una web similar',
      'Preguntas frecuentes', 'Que cada pedido llegue a donde debe.', 'Cotizar mi solución'],
    links: ['/casos/la-lupe', 'https://lalupe.co/', '/servicios/sistemas-de-gestion'],
    art: ['hero', 'pedidos', 'admin', 'caja', 'cocina', 'foto', 'menu'],
  },
  // videojuegos-service S1-S6: isolated mockup, concept art and verified personal references.
  videojuegos: {
    label: 'Videojuegos', headline: 'De una idea a una experiencia que se juega.',
    texts: ['Exploración visual · Juego conceptual','Cuéntanos tu juego','Explorar posibilidades','Empieza por la etapa que tu idea necesita.','Prototipo jugable','Versión inicial','Juego completo','¿Qué quieres crear?','La experiencia se construye en cada detalle.','Imagina el mundo. Probemos cómo se juega.','Videojuegos del equipo','Atherium 3D Game','Dimension Shift','Proyecto personal del equipo','No son trabajos realizados para clientes.','Primero la mecánica. Después el mundo.','Preguntas frecuentes','Definamos el alcance de tu juego.','Cotizar mi videojuego'],
    links: ['/proyectos#equipo-atherium-3d-game','https://jorgepb.itch.io/atherium','/proyectos#equipo-dimension-shift'],
    art: ['nuevo-hero','nuevo-prototipo','nuevo-inicial','nuevo-completo','nuevo-web','nuevo-graybox','nuevo-puzzle','nuevo-editor','nuevo-mundo','nuevo-cristal','nuevo-salto','nuevo-ruinas'],
  },
};
const VISIBLE_SLUGS = [...Object.keys(CATEGORIES).filter(slug => slug !== 'streaming-y-redes'), ...Object.keys(CUSTOM), 'streaming', 'redes-sociales'];

for (const [slug, page] of Object.entries(CUSTOM)) {
  test(`${slug} follows its own mockup section by section`, async () => {
    const { status, html } = await get(`/servicios/${slug}`);
    assert.equal(status, 200);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    const h1 = html.match(/<h1\b[\s\S]*?<\/h1>/)[0].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    assert.equal(h1, page.headline);
    const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
    for (const expected of page.texts) assert.ok(text.includes(expected), expected);
    const crumbs = html.match(/<nav[^>]*aria-label="Ruta de navegación"[\s\S]*?<\/nav>/)?.[0] ?? '';
    assert.ok(crumbs.includes('href="/servicios"') && crumbs.includes(page.label), 'breadcrumb');
    assert.ok(!html.includes('aria-label="Otras categorías"'), 'no extra sector-category row');
    assert.ok(crumbs.includes('href="/"'), 'Inicio breadcrumb remains');
    assert.ok(crumbs.includes('aria-current="page"'), 'current breadcrumb remains');
    if (slug === 'videojuegos') {
      for(const n of page.art){const src='/images/services/videojuegos/'+n+'.webp';assert.ok(html.includes(src),src);assert.equal((await get(src)).status,200,src);}
      for(const href of [...page.links,'/contacto?servicio=videojuegos'])assert.ok(html.includes('href="'+href+'"'),href);
      assertNoPlans(html);assert.ok(!html.includes('id="closing-title"'));
      assert.equal((html.match(/data-service-closing=/g)||[]).length,1);
      for(const [,anchor] of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+anchor+'"'));
      return;
    }
    if (slug === 'restaurantes') {
      for (const n of page.art) assert.ok(html.includes(`src="/images/services/restaurantes/operacion/${n}.webp"`), `operacion/${n}.webp image`);
      assert.ok(!html.includes('data-tilt'), 'flat illustrations');
      for (const href of [...page.links, '/contacto?servicio=restaurantes']) assert.ok(html.includes(`href="${href}"`), href);
      assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
      assert.ok(!html.includes('id="closing-title"'), 'no duplicate closing');
      assert.ok(html.includes(`property="og:url" content="${site}/servicios/${slug}"`));
      assertNoPlans(html);
      const assets = [...new Set([...html.matchAll(/src="(\/images\/services\/[^"?]+\.webp)"/g)].map(match => match[1]))];
      for (const asset of assets) assert.equal((await get(asset)).status, 200, asset);
      const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
      for (const anchor of anchors) assert.ok(html.includes(`id="${anchor}"`), `anchor target ${anchor}`);
      return;
    }
    const back = (html.match(/<a\b[^>]*href="\/servicios#categorias"[^>]*>[\s\S]*?<\/a>/) || [''])[0];
    assert.ok(back.replace(/<[^>]+>/g, '').includes('Volver a categorías'), 'back link');
    assert.ok(html.includes('Vista conceptual'));
    for (const art of page.art) {
      const stage = html.match(new RegExp(`<div[^>]*data-art-3d="${art}"[^>]*>[\\s\\S]*?<\\/div>`))?.[0] ?? '';
      assert.match(stage, /data-tilt/, `${art} tilts`);
      const artPath = slug === 'restaurantes' ? `/images/services/restaurantes/${art}-ai.webp` : `/images/services/${slug}/${art}.webp`;
      assert.ok(stage.includes(`src="${artPath}"`), `${art} image`);
    }
    for (const href of [...page.links, '/contacto']) assert.ok(html.includes(`href="${href}"`), href);
    assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`));
    assert.equal((html.match(/id="closing-title"/g) || []).length, 1, 'one shared closing footer');
    assert.ok(html.includes(`property="og:url" content="${site}/servicios/${slug}"`));
    assert.match(html, /<meta name="description" content="[^"]{60,}"/);
    assertNoPlans(html);
    if (slug === 'videojuegos') {
      for (const art of ['islas', 'cueva', 'portal']) assert.ok(html.includes(`/images/services/videojuegos/${art}.webp`), art);
    }
    const assets = [...new Set([...html.matchAll(/src="(\/images\/services\/[^"?]+\.webp)"/g)].map(match => match[1]))];
    for (const asset of assets) assert.equal((await get(asset)).status, 200, asset);
    const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
    for (const anchor of anchors) assert.ok(html.includes(`id="${anchor}"`), `anchor target ${anchor}`);
  });
}

test('restaurant renders the updated mockup illustrations, not older art or icon replacements', async () => {
  const { html } = await get('/servicios/restaurantes');
  for (const old of ['restaurantes-hero.webp', 'restaurantes-concept.webp']) assert.ok(!html.includes(`src="/images/services/${old}"`), 'older mockup not substituted');
  assert.ok(!html.includes('data-service-preview='), 'no native icon/emoji preview substitutions');
  // restaurantes-operacion S6: the earlier hero/pos and plan-tier art are not reused; only the operacion/ exports render.
  for (const art of ['hero', 'pos', 'web', 'ventas', 'operacion']) assert.ok(!html.includes(`src="/images/services/restaurantes/${art}-ai.webp"`), `${art}: earlier art not reused`);
  for (const n of ['hero', 'pedidos', 'admin', 'caja', 'cocina', 'foto', 'menu']) {
    const image = `/images/services/restaurantes/operacion/${n}.webp`;
    assert.ok(html.includes(`src="${image}"`), `operacion/${n}.webp: updated-mockup image rendered`);
    const response = await fetch(`${base}${image}`);
    assert.equal(response.status, 200, image);
    assert.match(response.headers.get('content-type'), /image\/webp/);
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert.ok(bytes.length > 2000, `operacion/${n}.webp: nonempty image`);
    assert.equal(String.fromCharCode(...bytes.slice(8, 12)), 'WEBP');
  }
});

// S1: the former backup plans now live only on /planes.
const BACKUP_PLANS = {
  restaurantes: {
    names: ['Gestión integral'],
    billing: 'Implementación (pago único)',
    scope: ['Sitio web de tu restaurante.', 'Carta digital (platos, precios y categorías).', 'Información de sedes y horarios.', 'Botón de contacto por WhatsApp.', 'Todo lo del Plan 1.', 'Panel de productos y gestión de la carta.', 'Pedidos en línea (para domicilio o recoger).', 'Integración con pasarela de pagos.', 'Toma de pedidos (mesas, meseros o en línea).', 'Envío de pedidos a cocina y bar (comandas).', 'Caja y control de ventas.', 'Inventarios (insumos, existencias y consumo).', 'Administración (carta, usuarios, reportes operativos).', 'Uso continuo del sistema, con actualizaciones y soporte.', 'Implementación a la medida, según el alcance acordado.', 'Infraestructura, mantenimiento y servicios externos según alcance.'],
  },
  videojuegos: {
    names: ['Prototipo jugable', 'Juego web', 'Experiencia a medida'],
    billing: 'Implementación única',
    scope: ['Desarrollo de la mecánica principal.', 'Escenario de prueba (nivel o entorno básico).', 'Validación de la jugabilidad y la experiencia.', 'Desarrollo de la experiencia de juego.', 'Interfaz e interacción (UI) y controles.', 'Alcance definido según tus objetivos.', 'Diseño y desarrollo de mecánicas de juego.', 'Contenido (niveles, retos, progresión, etc.).', 'Arte y recursos visuales según el alcance.', 'Integraciones y funcionalidades adicionales.'],
  },
};
for (const [slug, expected] of Object.entries(BACKUP_PLANS)) {
  test(`${slug} no longer renders its backup plans and links to /planes instead`, async () => {
    const { status, html } = await get(`/servicios/${slug}`);
    assert.equal(status, 200);
    // Only the authorized stage H3 is exempt; the same name elsewhere remains a forbidden plan.
    let visible = bodyOf(html);
    if (slug === 'videojuegos') {
      const stages = visible.match(/<section[^>]*aria-labelledby="stages-title"[\s\S]*?<\/section>/)?.[0] ?? '';
      const headings = [...stages.matchAll(/<h3\b[^>]*>[\s\S]*?<\/h3>/g)].map(([h]) => h);
      const prototype = headings.filter(h => h.replace(/<[^>]+>/g, '').trim() === 'Prototipo jugable');
      assert.equal(prototype.length, 1, 'one authorized prototype stage heading');
      visible = visible.replace(stages, stages.replace(prototype[0], ''));
    }
    const text = visible.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
    for (const value of [...expected.names, expected.billing, ...expected.scope, 'El alcance, los entregables y los costos externos se acuerdan antes de iniciar.']) assert.ok(!text.includes(value), value);
    assertNoPlans(html);
    assert.ok(/href="\/contacto\?servicio=[^"]+"/.test(html), 'service enquiries kept');
  });
}

// service-pages-copy-v2 S3-S8: exact SEO copy, H1, commercial order, FAQ, page WhatsApp message and contextual links.
const V2_PAGES = {
  restaurantes: {
    title: 'Desarrollo web para restaurantes | TreesSet Developers',
    description: 'Creamos páginas web, menús digitales y soluciones a medida para restaurantes. Presenta tu cocina y organiza pedidos o reservas según tus necesidades.',
    h1: 'Pedidos, caja y cocina. Todo conectado.',
    buttons: ['Hablemos de mi restaurante', 'Quiero una web similar', 'Cotizar mi solución'],
    faq: ['¿Puedo usarlo desde una tablet o computador?', '¿Se puede conectar con mi página o carta digital?', '¿Puedo comenzar con algunos módulos?'],
    whatsapp: 'Hola, quiero cotizar una solución para mi restaurante. Mi negocio es ___ y necesito ___.',
    links: ['/servicios/sistemas-de-gestion', '/casos/la-lupe', 'https://lalupe.co/'],
  },
  ecommerce: {
    title: 'Desarrollo de tiendas virtuales | TreesSet Developers',
    description: 'Desarrollamos tiendas virtuales a medida con catálogo, carrito y opciones de pago y envío según tu proyecto. Cuéntanos qué necesita tu negocio.',
    h1: 'Dale a tus productos una tienda a su altura.',
    buttons: ['Cotizar mi tienda virtual', 'Quiero cotizar mi tienda'],
    faq: ['¿Puedo empezar con un catálogo y añadir compra en línea después?', '¿Qué métodos de pago puedo ofrecer?', '¿Puedo administrar mis productos y pedidos?', '¿La cotización incluye dominio, alojamiento y comisiones de pago?'],
    whatsapp: 'Hola, quiero cotizar una tienda virtual. Vendo ___, tengo aproximadamente ___ productos y necesito vender en ___.',
    links: ['/planes'],
  },
  'sistemas-de-gestion': {
    title: 'Software de gestión a medida | TreesSet Developers',
    description: 'Creamos sistemas de gestión a medida para organizar procesos, coordinar equipos y centralizar información. Define tu proyecto con TreesSet Developers.',
    h1: 'Menos tareas dispersas. Más control de tu negocio.',
    buttons: ['Hablemos de mi operación', 'Cotizar mi sistema'],
    faq: ['¿Debo reemplazar todas mis herramientas?', '¿Podemos construirlo por módulos?', '¿Cómo se calcula el presupuesto?'],
    whatsapp: 'Hola, quiero cotizar un sistema de gestión. Actualmente manejamos ___ con ___ y necesitamos mejorar ___.',
    links: ['/servicios/automatizacion'],
  },
};
const decode = value => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const plain = html => decode(html.replace(/<!--[\s\S]*?-->|<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const metaContent = (html, attr, name) => { const value = html.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`))?.[1]; return value === undefined ? undefined : decode(value); };
test('service pages v2 render their exact SEO copy, commercial sections, FAQ, page WhatsApp message and contextual links', async () => {
  for (const [slug, page] of Object.entries(V2_PAGES)) {
    const { status, html } = await get(`/servicios/${slug}`);
    assert.equal(status, 200);
    assert.equal(decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''), page.title, `${slug} title`);
    assert.equal(metaContent(html, 'name', 'description'), page.description, `${slug} description`);
    assert.equal(metaContent(html, 'property', 'og:title'), page.title, `${slug} og:title`);
    assert.equal(metaContent(html, 'property', 'og:description'), page.description, `${slug} og:description`);
    assert.ok(html.includes(`rel="canonical" href="${site}/servicios/${slug}"`), `${slug} canonical on treesset.com`);
    // S8 "No añadas meta keywords": the page adds none of its own; at most it inherits the existing site-wide tag.
    assert.equal(metaContent(html, 'name', 'keywords'), metaContent((await get('/')).html, 'name', 'keywords'), `${slug} adds no page keywords`);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, `${slug} indexable`);
    const body = bodyOf(html);
    assert.equal((body.match(/<h1\b/g) || []).length, 1, `${slug} one h1`);
    assert.equal(plain(body.match(/<h1\b[\s\S]*?<\/h1>/)[0]), page.h1, `${slug} h1`);
    const order = (slug === 'ecommerce' ? ['journey-title', 'operation-title', 'features-title', 'options-title', 'process-title', 'faq-title', 'quote-title']
      : slug === 'restaurantes' ? ['areas-title', 'flow-title', 'menu-title', 'growth-title', 'lupe-title', 'preguntas-servicio-title', 'quote-title']
      : slug === 'sistemas-de-gestion' ? ['connected-title', 'modules-title', 'start-title', 'process-title', 'preguntas-servicio-title', 'relacionados-title', 'quote-title']
      : ['audiencia-title', 'problemas-title', 'desarrollo-title', 'process-title', 'preguntas-servicio-title', 'cotizar-title']).map(id => body.indexOf(`id="${id}"`));
    assert.ok(order.every(index => index >= 0), `${slug} sections`);
    assert.deepEqual([...order].sort((a, b) => a - b), order, `${slug} commercial order`);
    const questions = [...body.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)].map(match => plain(match[1]));
    assert.deepEqual(questions, page.faq, `${slug} FAQ`);
    const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1])).filter(data => data['@type'] === 'FAQPage');
    assert.equal(faq.length, 1, `${slug} one FAQPage`);
    assert.deepEqual(faq[0].mainEntity.map(entry => entry.name), questions);
    for (const entry of faq[0].mainEntity) assert.ok(plain(body).includes(entry.acceptedAnswer.text), `${slug} answer visible: ${entry.name}`);
    const quotes = [...body.matchAll(/<a\b[^>]*href="\/contacto\?servicio=([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(match => [match[1], plain(match[2])]);
    assert.deepEqual(quotes, page.buttons.map(label => [slug, label]), `${slug} quote buttons`);
    const whatsapp = [...body.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map(match => decode(match[1])).filter(href => new URL(href).searchParams.get('text') === page.whatsapp);
    assert.deepEqual(whatsapp, [`https://wa.me/573057173986?text=${encodeURIComponent(page.whatsapp)}`], `${slug} encoded WhatsApp message`);
    for (const href of page.links) assert.ok(body.includes(`href="${href}"`), `${slug} links ${href}`);
    for (const href of page.links.filter(href => href.startsWith('/'))) assert.equal((await get(href)).status, 200, href);
  }
});

test('/servicios lists every category and keeps its services', async () => {
  const { html } = await get('/servicios');
  const section = html.match(/<section[^>]*id="categorias"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.ok(section, 'categorias section');
  for (const slug of VISIBLE_SLUGS) assert.equal((section.match(new RegExp(`href="/servicios/${slug}"`, 'g')) || []).length, 1, slug);
  assert.equal(VISIBLE_SLUGS.length, 16);
  assert.ok(!section.includes('href="/servicios/streaming-y-redes"'), 'legacy page is not a third category');
  assert.equal((html.match(/data-service="/g) || []).length, 9);
});

test('category pages are in the sitemap; unknown categories are 404', async () => {
  const { html: xml } = await get('/sitemap.xml');
  for (const slug of VISIBLE_SLUGS) assert.ok(xml.includes(`<loc>${site}/servicios/${slug}</loc>`), slug);
  assert.ok(!xml.includes(`<loc>${site}/servicios/streaming-y-redes</loc>`), 'legacy URL omitted from visible sitemap');
  assert.equal((await get('/servicios/no-existe')).status, 404);
});

test('Proyectos retains its 23 published cards without sector pages or submenu', async () => {
  const { html } = await get('/proyectos');
  assert.ok(!html.includes('Subcategorías de proyectos'));
  assert.equal((await get('/proyectos/restaurantes')).status, 404);
  assert.equal((html.match(/data-project="/g) || []).length, 23);
});
