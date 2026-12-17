import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// Render the public datos route without a server; preserve the sibling wrapper contract.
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
const closing = tree => nodes(tree).find(node => node.type === 'section' && node.props['data-service-closing'] !== undefined);

const h = harness();
const { SERVICE_CATEGORIES, serviceCategory } = h.load('src/data/serviceCategories/index.ts');
const { CUSTOM_LAYOUTS } = h.load('src/components/services/layouts/index.ts');
const { FEATURED_PROJECTS } = h.load('src/data/content.ts');
const page = h.load('src/app/servicios/[categoria]/page.tsx');
const render = async slug => expand(await page.default({ params: Promise.resolve({ categoria: slug }) }));

test('datos S1-S5 rendered route follows the supplied design and keeps real contracts', async () => {
 const tree = await render('datos-y-analitica'), all = nodes(tree), copy = clean(tree);
 assert.equal(clean(byType(tree, 'h1')[0]), 'Tus datos, más claros. Tus decisiones, mejor informadas.');
 assert.equal(byType(tree, 'h1').length, 1);
 const ids = ['journey-title', 'questions-title', 'features-title', 'references-title', 'process-title', 'preguntas-servicio-title', 'quote-title'];
 const positions = ids.map(id => all.indexOf(section(tree, id)));
 assert.ok(positions.every(i => i >= 0));
 assert.deepEqual([...positions].sort((a,b) => a-b), positions);
 assert.ok(links(tree).some(n => clean(n) === 'Explorar ejemplos' && n.props.href === '#ejemplos'));
 assert.ok(all.some(n => n.props?.id === 'ejemplos'));
 const raw = await page.default({params: Promise.resolve({categoria: 'datos-y-analitica'})});
 assert.equal(raw.props.footer.props.showClosing, false);
 for (const title of ['Limpieza y organización', 'Conexión de fuentes', 'Reportes a medida', 'Tableros con filtros', 'Análisis exploratorio', 'Vistas y accesos']) assert.ok(copy.includes(title), title);
 assert.match(copy, /según sus accesos/);
 assert.match(copy, /vistas según quién consulta/i);
 assert.match(copy, /La actualización automática depende de las fuentes y los accesos disponibles/);
 assert.match(copy, /Ejercicios personales de análisis de Jorge Luis Puentes Brochero. No son proyectos para clientes./);
 const category = serviceCategory('datos-y-analitica');
 for (const id of category.references.projectIds) {
   const project = FEATURED_PROJECTS.find(p => p.id === id);
   assert.ok(links(tree).some(n => n.props.href === '/proyectos#' + id));
   assert.ok(nodes(section(tree, 'references-title')).some(n => n.props?.src === project.image));
   assert.ok(existsSync('public' + project.image), `original catalogue asset: ${id}`);
 }
 const referenceSources = nodes(section(tree, 'references-title')).filter(n => n.props?.src).map(n => n.props.src);
 assert.deepEqual(referenceSources, Array.from(category.references.projectIds, id => FEATURED_PROJECTS.find(p => p.id === id).image));
 const details = byType(tree, 'details');
 assert.deepEqual(details.map(d => [clean(byType(d,'summary')[0]), clean(byType(d,'p')[0])]), Array.from(category.faq.items, f => [f.question,f.answer]));
 const schemas = byType(tree,'script').map(n => JSON.parse(n.props.dangerouslySetInnerHTML.__html));
 assert.equal(schemas.length, 1);
 assert.deepEqual(schemas[0].mainEntity.map(q => [q.name,q.acceptedAnswer.text]), details.map(d => [clean(byType(d,'summary')[0]), clean(byType(d,'p')[0])]));
 for (const n of links(tree).filter(n => String(n.props.href).startsWith('/contacto'))) assert.equal(n.props.href, '/contacto?servicio=datos-y-analitica');
 assert.equal(links(tree).find(n => String(n.props.href).startsWith('https://wa.me/')).props.href, 'https://wa.me/573057173986?text=' + encodeURIComponent(category.cta.whatsapp));
 for (let i = 1; i <= 5; i++) {
   const src = '/images/services/datos/datos-' + i + '.webp';
   assert.ok(all.some(n => n.props?.src === src), `rendered ${src}`);
   assert.ok(existsSync('public' + src), `asset exists: ${src}`);
   const bytes = readFileSync('public' + src);
   assert.ok(bytes.length > 2000, `nonempty illustration: ${src}`);
   assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', src);
   assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', src);
 }
 assert.equal(byType(tree,'button').length, 0, 'illustrations are not working dashboard controls');
 assert.equal(links(tree).filter(n => n.props.href === '/planes').length, 1);
 assert.ok(!copy.includes(category.plans.items[0].summary));
});
test('datos scopes typography, focus, anchors and reduced-motion scrolling', () => {
 const css = readFileSync('src/components/services/layouts/DatosLayout.module.css', 'utf8');
 assert.match(css, /font-family: var\(--font-outfit\)/);
 assert.match(css, /:focus-visible/);
 assert.match(css, /scroll-margin-top: 94px/);
 assert.match(css, /padding-top: 76px/);
 assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
 assert.match(css, /:global\(html\):has\(\.root\) \{ scroll-behavior: auto;/);
});
test('only ecommerce, sistemas, datos, restaurantes, social, reservas, soporte, infraestructura and logistica get edge-to-edge wrappers and compact closing', async () => {
 for (const category of SERVICE_CATEGORIES) {
   const raw = await page.default({params: Promise.resolve({categoria: category.slug})});
   const compact = ['ecommerce','sistemas-de-gestion','datos-y-analitica','restaurantes','redes-sociales','reservas-y-citas','soporte-tecnico','infraestructura','logistica','streaming','videojuegos','agropecuario','marketplaces','sitios-web'].includes(category.slug);
   assert.equal(raw.props.footer.props.showClosing, CUSTOM_LAYOUTS[category.slug] ? !compact : undefined, category.slug);
   if (CUSTOM_LAYOUTS[category.slug]) assert.equal(raw.props.children.props.className === undefined, compact, category.slug);
 }
});
