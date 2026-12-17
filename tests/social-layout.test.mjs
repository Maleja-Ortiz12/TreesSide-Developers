import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/redes-sociales-service.md S1-S6: public route rendered offline, following the sibling harness.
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
const art = n => `/images/services/redes-sociales/redessociales-${n}.webp`;
const CONTACT = '/contacto?servicio=redes-sociales';


test('S1-S3 social renders the new full-bleed narrative and contextual actions', async () => {
  const raw = await page.default({params: Promise.resolve({categoria: 'redes-sociales'})});
  assert.equal(raw.props.footer.props.showClosing, false);
  assert.equal(raw.props.children.props.className, undefined);
  const tree = await render('redes-sociales');
  assert.deepEqual(byType(tree, 'h1').map(clean), ['Haz que tu marca se reconozca. Y tenga algo que decir.']);
  assert.deepEqual(byType(tree, 'h2').map(clean), [
    'Tu marca, en cada punto de contacto.', 'Lo que podemos trabajar contigo.',
    'Del producto a una historia visual.', 'Una propuesta clara, desde el inicio.',
    'Así construimos una presencia coherente.', 'Antes de comenzar.',
    'Conecta tu contenido con tu web o tienda.', 'Démosle una presencia clara a tu marca.',
  ]);
  const hero = byType(tree, 'header')[0];
  const crumbs = nodes(hero).find(n => n.props?.['aria-label'] === 'Ruta de navegación');
  assert.deepEqual(links(crumbs).map(n => [clean(n),n.props.href]), [['Inicio','/'],['Servicios','/servicios']]);
  assert.equal(clean(nodes(crumbs).find(n => n.props?.['aria-current'] === 'page')), 'Redes sociales y marca');
  for (const copy of ['CONTENIDO, ESTRATEGIA Y MARCA', 'Estrategia, fotografía y contenido para comunicar lo que hace especial a tu negocio.']) assert.ok(byType(hero,'p').some(n => clean(n) === copy));
  assert.deepEqual(byType(hero,'li').map(clean), ['Una identidad coherente','Contenido con propósito','Acciones con objetivos']);
  assert.deepEqual(srcs(hero), [art(1)]);
  assert.equal(clean(byType(hero,'figcaption')[0]), 'Propuesta ilustrativa');
  assert.equal(link(tree, 'Explorar soluciones').props.href, '#soluciones');
  assert.ok(nodes(tree).some(n => n.props?.id === 'soluciones'));
  for (const label of ['Hablemos de tu marca', 'Quiero una propuesta']) assert.equal(link(tree, label).props.href, CONTACT);
  assert.deepEqual(byType(tree,'h3').slice(0,3).map(clean), ['01 Identidad', '02 Contenido', '03 Planificación editorial']);
  assert.equal(link(tree,'WhatsApp').props.href, whatsAppMessageUrl(serviceCategory('redes-sociales').cta.whatsapp));
  assert.equal(nodes(tree).filter(n => n.props?.['data-service-closing'] !== undefined).length, 1);
  assert.equal(links(tree).filter(n => n.props.href === '/planes').length, 1);
  assert.equal(clean(link(tree, 'Ver planes')), 'Ver planes');
});

test('S4-S5 source qualifications, native FAQ/schema and honest static fictional art', async () => {
  const tree = await render('redes-sociales'), category = serviceCategory('redes-sociales');
  const faq = byType(tree,'details').map(d => [clean(byType(d,'summary')[0]),clean(byType(d,'p')[0])]);
  assert.deepEqual(faq, Array.from(category.faq.items, f => [f.question,f.answer]));
  const schema = JSON.parse(byType(tree,'script')[0].props.dangerouslySetInnerHTML.__html);
  assert.deepEqual(schema.mainEntity.map(f => [f.name,f.acceptedAnswer.text]), faq);
  for (const item of category.scopeFeatures.items) assert.ok(clean(tree).includes(item),item);
  for (const item of category.problems.items) assert.ok(clean(tree).includes(item),item);
  assert.ok(clean(tree).includes(category.audience.text));
  assert.match(clean(tree), /No garantizamos seguidores ni ventas/);
  assert.match(clean(tree), /RAÍZ es una marca ficticia/);
  assert.match(clean(tree), /no son videos reproducibles/);
  assert.equal(byType(tree,'button').length,0);
  assert.equal(byType(tree,'video').length,0);
  for (const image of byType(tree,'next/image')) {
    assert.match(image.props.alt,/RAÍZ/);
    assert.ok(byType(tree,'figure').some(f => nodes(f).includes(image) && byType(f,'figcaption').length));
  }
  for (const n of [1,2,3,4,5]) {
    assert.ok(srcs(tree).includes(art(n)));
    const bytes=readFileSync('public'+art(n));
    assert.equal(bytes.toString('ascii',8,12),'WEBP');
  }
  for (const slug of ['sitios-web','ecommerce']) assert.ok(links(tree).some(n=> n.props.href === '/servicios/'+slug));
  assert.doesNotMatch(clean(tree), /creación de logo|producción audiovisual|clientes satisfechos/i);
});

test('S1 siblings preserve their wrapper and metadata dispatch', async () => {
  for (const category of SERVICE_CATEGORIES.filter(c=>c.slug !== 'redes-sociales')) {
    const raw=await page.default({params:Promise.resolve({categoria:category.slug})});
    if (['ecommerce','sistemas-de-gestion','datos-y-analitica','restaurantes','reservas-y-citas','soporte-tecnico','infraestructura','logistica','streaming','videojuegos','agropecuario','marketplaces','sitios-web'].includes(category.slug)) assert.equal(raw.props.footer.props.showClosing,false);
    else assert.notEqual(raw.props.footer.props.showClosing,false);
    const meta=await page.generateMetadata({params:Promise.resolve({categoria:category.slug})});
    assert.equal(meta.title,category.metaTitle);
  }
});

test('S6 scoped styles retain focus, responsive grids and reduced-motion anchor clearance', () => {
  const css=readFileSync('src/components/services/layouts/SocialLayout.module.css','utf8');
  for (const pattern of [/:focus-visible/,/scroll-margin-top: 94px/,/padding-top: 76px/,/prefers-reduced-motion: reduce/,/:global\(html\):has\(\.root\)/,/minmax\(0, 1fr\)/]) assert.match(css,pattern);
});
