import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import { createHash } from 'node:crypto';

// odd/tasks/marketplaces-service.md S1-S6: render the public marketplaces route without a server (infraestructura harness).
// The MarketplacesLayout CSS module proxy records every class the render reads, so an undefined module class fails S1.
const LAYOUT = 'src/components/services/layouts/MarketplacesLayout.tsx';
const CSS = 'src/components/services/layouts/MarketplacesLayout.module.css';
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
        if (spec === './MarketplacesLayout.module.css') return { default: new Proxy({}, { get: (_, name) => { if (typeof name === 'string') usedClasses.add(name); return String(name); } }) };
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
const images = tree => byType(tree, 'next/image');
const srcs = tree => images(tree).map(node => node.props.src);
const cards = block => byType(block, 'article').map(card => [clean(byType(card, 'h3')[0]), clean(byType(card, 'p')[0])]);


const h=harness(), {serviceCategory}=h.load('src/data/serviceCategories/index.ts'), page=h.load('src/app/servicios/[categoria]/page.tsx');
const category=serviceCategory('marketplaces'), render=async()=>expand(await page.default({params:Promise.resolve({categoria:'marketplaces'})}));
const headings=['Una plataforma. Tres experiencias conectadas.','De la publicación al seguimiento del pedido.','Define qué necesita tu marketplace.','Primero definimos cómo se cobra.','Tu administración, con una visión compartida.','Experiencia relacionada del equipo.','Primero las reglas. Después la plataforma.','Preguntas frecuentes','Servicios relacionados','¿Cómo funcionará tu marketplace?'];
test('S1-S3 isolated full bleed, exact hero, ordered bands and preserved source',async()=>{
 const raw=await page.default({params:Promise.resolve({categoria:'marketplaces'})}); assert.equal(raw.props.footer.props.showClosing,false);assert.equal(raw.props.children.props.className,undefined);
 const t=await render(); assert.deepEqual(byType(t,'h1').map(clean),['Muchos vendedores. Una experiencia bien conectada.']);assert.deepEqual(byType(t,'h2').map(clean),headings);
 assert.equal(link(t,'Cotizar mi marketplace').props.href,'/contacto?servicio=marketplaces');assert.equal(link(t,'Explorar la plataforma').props.href,'#experiencias');
 assert.ok(clean(t).includes(category.scopeFeatures.note));assert.ok(clean(t).includes(category.cta.text));
 assert.equal(nodes(t).filter(n=>n.props?.['data-plans-link']!==undefined).length,1);assert.equal(nodes(t).filter(n=>n.props?.['data-service-closing']!==undefined).length,1);
 assert.equal(links(t).filter(n=>String(n.props.href).startsWith('https://wa.me/')).length,1);
 assert.equal(category.hero.title,'Desarrollo de marketplaces');assert.equal(category.faq.items.length,4);assert.equal(category.plans.items.length,3);
 for(const a of links(t).filter(n=>String(n.props.href).startsWith('#')))assert.ok(nodes(t).some(n=>n.props?.id===a.props.href.slice(1)));
});
test('S3-S4 real employment evidence, exact FAQ answers/schema and scope qualifications',async()=>{
 const t=await render();assert.match(clean(t),/Participación de Ronaldo Delgado Correa como empleado de otra empresa. No son proyectos de clientes de TreesSet./);
 for(const id of ['gudfy','tanku']){assert.ok(srcs(t).includes('/images/projects/'+id+'.webp'));assert.ok(links(t).some(n=>n.props.href==='/proyectos#equipo-'+id));}
 assert.match(clean(t),/Stock, moderación y aprobación antes de publicar dependen del alcance acordado/);assert.match(clean(t),/El flujo completo se valida únicamente para las funcionalidades acordadas/);
 const q=['¿Qué lo diferencia de una tienda virtual?','¿Puede cobrar comisiones?','¿Se puede empezar sin pagos en línea?'];const details=byType(t,'details');
 assert.deepEqual(details.map(n=>clean(byType(n,'summary')[0])),q);assert.deepEqual(details.map(n=>clean(byType(n,'p')[0])),Array.from(category.faq.items.slice(0,3),n=>n.answer));
 const schema=JSON.parse(byType(t,'script')[0].props.dangerouslySetInnerHTML.__html);assert.deepEqual(schema.mainEntity.map(n=>[n.name,n.acceptedAnswer.text]),details.map(n=>[clean(byType(n,'summary')[0]),clean(byType(n,'p')[0])]));
 assert.doesNotMatch(clean(t),/\$\s*\d|\d+\s*%|garantiz|escrow/i);
});
test('S1 S6 CSS classes, static layout, focus/reduced motion and header clearance',async()=>{
 const t=await render(),css=readFileSync(CSS,'utf8'),source=readFileSync(LAYOUT,'utf8');
 for(const [,name] of source.matchAll(/styles\.([A-Za-z_]\w*)/g))assert.ok(css.includes('.'+name),name);
 assert.doesNotMatch(source,/data-tilt/);assert.match(css,/:focus-visible/);assert.match(css,/prefers-reduced-motion/);assert.match(css,/76px/);assert.match(css,/94px/);
 for(const n of nodes(t))assert.ok(!String(n.props?.className).includes('undefined')||n.props?.className===undefined);
});
test('S5 persisted WebPs have complete crop/hash provenance',async()=>{
 const t=await render(),report=JSON.parse(readFileSync('public/images/services/marketplaces/provenance.json','utf8'));
 assert.equal(report.model,'realesrgan-x4plus');assert.equal(report.assets.length,15);
 for(const a of report.assets){assert.ok(existsSync(a.output));assert.match(a.sha256,/^[a-f0-9]{64}$/);assert.equal(createHash('sha256').update(readFileSync(a.output)).digest('hex'),a.sha256);assert.equal(createHash('sha256').update(readFileSync(a.source)).digest('hex'),a.source_sha256);assert.match(a.source_sha256,/^[a-f0-9]{64}$/);assert.ok(Math.max(...a.size)<=1536);assert.equal(a.quality,85);}
 assert.equal(report.assets.filter(a=>a.crop).length,9);
 for(const src of srcs(t))assert.ok(existsSync('public'+src),src);
});

test('S3 missing or blank FAQ and missing provenance fail closed',()=>{
 const {MarketplacesLayout}=h.load(LAYOUT);
 for(const question of category.faq.items.slice(0,3).map(i=>i.question)){
  const broken={...category,faq:{...category.faq,items:category.faq.items.filter(i=>i.question!==question)}};
  assert.throws(()=>MarketplacesLayout({category:broken}),/no FAQ answer/);
  assert.throws(()=>MarketplacesLayout({category:{...category,faq:{...category.faq,items:category.faq.items.map(i=>i.question===question?{...i,answer:' '}:i)}}}),/no FAQ answer/);
 }
 assert.throws(()=>MarketplacesLayout({category:{...category,references:undefined}}),/missing employment disclosure/);
 assert.throws(()=>MarketplacesLayout({category:{...category,references:{...category.references,projectIds:[]}}}),/missing employment reference/);
 assert.throws(()=>MarketplacesLayout({category:{...category,scopeFeatures:{...category.scopeFeatures,note:''}}}),/missing payment scope note/);
});

test('S2-S3 exact role, feature, flow and administration copy and image placement',async()=>{
 const t=await render();
 assert.deepEqual(cards(section(t,'experiencias-title')),[
 ['Compradores','Encuentran y exploran productos de distintos vendedores, con filtros y búsqueda para llegar a lo que necesitan.'],
 ['Vendedores','Gestionan sus productos, stock y pedidos desde su propia tienda dentro del marketplace.'],
 ['Administración','Supervisa publicaciones, vendedores y pedidos, aplicando reglas y permisos según tu operación.']]);
 assert.deepEqual(cards(section(t,'features-title')),[
 ['Roles y permisos','Define quién puede vender, moderar, administrar y comprar.'],
 ['Perfiles de vendedores','Cada vendedor tiene su espacio con información, productos y contacto.'],
 ['Catálogo y búsqueda','Un catálogo atractivo, con filtros y búsqueda para encontrar productos fácilmente.'],
 ['Moderación','Revisa y aprueba publicaciones, manteniendo la calidad de la plataforma.'],
 ['Pedidos y estados','Gestiona los pedidos y su estado, con una vista clara para vendedores y administración.'],
 ['Panel administrativo','Una vista central para supervisar vendedores, publicaciones, pedidos y usuarios.']]);
 assert.deepEqual(cards(section(t,'admin-title')),[
 ['Publicaciones revisables','Evalúa y aprueba productos antes de que se publiquen.'],
 ['Permisos por rol','Define qué puede hacer cada tipo de usuario dentro de la plataforma.'],
 ['Estados visibles','Consulta el estado de pedidos y publicaciones de forma clara y organizada.']]);
 const expected={
 'flow-title':[['Publicar','Los vendedores crean y gestionan sus productos.'],['Revisar','La administración valida y organiza las publicaciones.'],['Comprar o contactar','Los compradores exploran, compran o contactan al vendedor.'],['Dar seguimiento','Se consultan los pedidos y sus estados desde la plataforma.']],
 'process-title':[['Modelo','Definimos cómo operará tu marketplace.'],['Experiencia','Diseñamos la experiencia para compradores, vendedores y administración.'],['Desarrollo e integración','Construimos la plataforma e integramos las funcionalidades necesarias.'],['Validación','Probamos el flujo completo y ajustamos detalles antes del lanzamiento.']]
 };
 for(const [id,want] of Object.entries(expected))assert.deepEqual(byType(section(t,id),'li').map(n=>[clean(byType(n,'h3')[0]),clean(byType(n,'p')[0])]),want);
 const art=n=>'/images/services/marketplaces/'+n+'.webp';
 assert.deepEqual(srcs(byType(t,'header')[0]),[art('hero')]);assert.deepEqual(srcs(section(t,'experiencias-title')),['compradores','vendedores','administracion'].map(art));
 assert.deepEqual(srcs(section(t,'flow-title')),[art('productos')]);assert.deepEqual(srcs(section(t,'features-title')),['roles','perfiles','catalogo','moderacion','pedidos','panel'].map(art));
 assert.deepEqual(srcs(section(t,'admin-title')),[art('administracion')]);
 for(const text of ['PLATAFORMAS MULTIVENDEDOR','Creamos marketplaces que conectan compradores, negocios y administración bajo reglas claras.','Administrador · Vendedor · Comprador','Pagos en línea, comisiones y liquidaciones se evalúan según tu modelo, país y proveedor.','También podemos empezar con publicaciones y contacto entre usuarios.','Cuéntanos quiénes venderán, dónde operará y cómo esperas gestionar los pagos.','Marketplaces · E-commerce · Sistemas de gestión','Desarrollo de plataformas digitales a medida.'])assert.ok(clean(t).includes(text),text);
});
test('S1 PRESERVE shared card, metadata, registry and unchanged backup plan names',async()=>{
 const {ServiceCategories}=h.load('src/components/services/ServiceCategories.tsx');
 const card=links(expand(ServiceCategories())).find(n=>n.props.href==='/servicios/marketplaces');
 assert.ok(clean(card).includes('Desarrollo de marketplaces para varios vendedores'));
 const meta=await page.generateMetadata({params:Promise.resolve({categoria:'marketplaces'})});assert.equal(meta.title,category.metaTitle);assert.equal(meta.description,category.metaDescription);
 assert.deepEqual(Array.from(category.plans.items,n=>n.name),['Directorio especializado','Marketplace administrable','Plataforma transaccional']);
 assert.equal(readFileSync('src/components/services/layouts/index.ts','utf8').match(/MarketplacesLayout/g).length,3);
 assert.equal(readFileSync('src/app/servicios/[categoria]/page.tsx','utf8').match(/marketplaces/g).length,1);
});
