import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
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
const { serviceCategory } = h.load('src/data/serviceCategories/index.ts');
const category = serviceCategory('agropecuario');
const page = h.load('src/app/servicios/[categoria]/page.tsx');
const render = async () => expand(await page.default({params:Promise.resolve({categoria:'agropecuario'})}));
test('S1-S4 isolated agro route, copy, FAQ, references and single closing', async () => {
 const tree=await render(), all=nodes(tree), body=clean(tree);
 assert.equal(clean(byType(tree,'h1')[0]), 'Lo que pasa en tu finca, organizado en un solo lugar.');
 assert.equal(byType(tree,'h1').length,1);
 assert.equal(all.find(n=>n.type==='SitePage').props.footer.props.showClosing,false);
 const ids=['informacion-title','modulos-title','consulta-title','campo-title','references-title','process-title','preguntas-servicio-title','relacionados-title','quote-title'];
 const order=ids.map(id=>{const s=section(tree,id);assert.ok(s,id);return all.indexOf(s)});
 assert.deepEqual([...order].sort((a,b)=>a-b),order);
 assert.equal(all.filter(n=>n.props?.['data-plans-link']!==undefined).length,1);
 assert.equal(all.filter(n=>n.props?.['data-service-closing']!==undefined).length,1);
 assert.equal(links(section(tree,'quote-title')).filter(n=>n.props.href.startsWith('/contacto')).length,1);
 assert.equal(links(tree).filter(n=>n.props.href==='/contacto?servicio=agropecuario').length,2);
 assert.equal(byType(tree,'summary').length,3);
 const questions=['¿Puede funcionar sin internet?','¿Puedo empezar por una actividad o proceso prioritario?','¿Se puede conectar con sensores?'];
 assert.deepEqual(byType(tree,'summary').map(clean),questions);
 const schema=JSON.parse(byType(tree,'script')[0].props.dangerouslySetInnerHTML.__html);
 assert.deepEqual(schema.mainEntity.map(n=>n.name),questions);
 for(let i=0;i<3;i++){assert.equal(schema.mainEntity[i].acceptedAnswer.text,category.faq.items[i].answer);assert.ok(body.includes(category.faq.items[i].answer));}
 for(const s of [category.scopeFeatures.note,category.references.lead,category.cta.text,'Proyecto personal del equipo','Ilustración conceptual · No es una captura real'])assert.ok(body.includes(s),s);
 assert.ok(all.some(n=>n.props?.src==='/images/projects/gestion-agropecuaria-concept.webp'));
 assert.ok(links(tree).some(n=>n.props.href==='/proyectos#equipo-aplicacion-de-gestion-agropecuaria'));
 for(const link of links(tree).filter(n=>n.props.href.startsWith('#'))) assert.ok(all.some(n=>n.props?.id===link.props.href.slice(1)));
 for(const image of all.filter(n=>n.type==='next/image'))assert.ok(existsSync('public'+image.props.src),image.props.src);
 assert.doesNotMatch(body,/El Arrayán|430.000|80 kg|garantiz|incluye sensores/);
});
test('S3 fail loudly for missing FAQ or conceptual project disclosure',()=>{
 const {AgroLayout}=h.load('src/components/services/layouts/AgroLayout.tsx');
 for(const bad of [{...category,faq:{items:[]}}, {...category,references:{...category.references,lead:''}}, {...category,references:{...category.references,projectIds:[]}}])assert.throws(()=>AgroLayout({category:bad}),/AgroLayout:/);
});
test('S1 S5 scoped CSS classes, clearance, keyboard and motion; persisted asset provenance',()=>{
 const source=readFileSync('src/components/services/layouts/AgroLayout.tsx','utf8');
 const css=readFileSync('src/components/services/layouts/AgroLayout.module.css','utf8');
 const defined=new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m=>m[1]));
 for(const [,name]of source.matchAll(/styles\.(\w+)/g))assert.ok(defined.has(name),name);
 for(const value of ['76px','94px',':focus-visible','prefers-reduced-motion','--font-outfit'])assert.ok(css.includes(value),value);
 const report=JSON.parse(readFileSync('public/images/services/agropecuario/provenance.json','utf8'));
 assert.equal(report.model,'realesrgan-x4plus');assert.equal(report.assets.length,13);
 for(const asset of report.assets){const bytes=readFileSync(asset.output);assert.equal(bytes.toString('ascii',8,12),'WEBP');assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256);assert.equal(createHash('sha256').update(readFileSync(asset.source)).digest('hex'),asset.source_sha256);assert.ok(Math.max(...asset.size)<=1536);assert.equal(asset.quality,85);}
 assert.equal(report.assets.filter(a=>a.crop).length,7);
});
test('S2 S3 exact page-only copy and previous shared data contracts remain available',async()=>{
 const tree=await render(), body=clean(tree);
 for(const copy of ['SOFTWARE PARA EL CAMPO','Registra actividades, cultivos, animales, insumos y costos con una herramienta diseñada para tu operación.','Cotizar mi solución agropecuaria','Explorar módulos','Interfaz ilustrativa · Datos de ejemplo','Información del campo que sí puedes consultar.','Los módulos que tu finca necesita.','Del registro en campo a una consulta clara.','Definimos qué se registra, quién lo hace y cómo necesitas consultarlo.','Ejemplo conceptual de organización','Diseñamos para tu forma de trabajar.','Procesos prioritarios','Usuarios de campo','Conectividad disponible','El uso sin conexión y las integraciones con sensores requieren evaluación y alcance específico.','Empecemos por el registro que más necesitas.','Conversemos sobre tu operación.','Cuéntanos qué produces, qué quieres registrar y cómo es la conectividad en campo.','Cotizar mi herramienta agropecuaria','Soluciones de software para el agro.'])assert.ok(body.includes(copy),copy);
 assert.deepEqual(byType(section(tree,'informacion-title'),'h3').map(clean),['Labores con responsables','Insumos organizados','Costos por actividad']);
 assert.deepEqual(byType(section(tree,'modulos-title'),'h3').map(clean),['Actividades','Cultivos','Ganadería','Inventario','Costos y gastos','Reportes y usuarios']);
 assert.deepEqual(byType(section(tree,'process-title'),'h3').map(clean),['Conocemos tu operación','Definimos registros','Desarrollamos','Validamos contigo']);
 assert.equal(category.hero.title,'Software a medida');assert.equal(category.hero.highlight,'para la gestión agropecuaria');assert.equal(category.plans.items[0].name,'Registro de campo');assert.equal(category.faq.items.length,4);
 assert.equal(category.metaTitle,'Software para la gestión agropecuaria | TreesSet Developers');
 assert.ok(!body.includes('Registro de campo'));assert.equal(byType(tree,'button').length,0);
 for(const n of nodes(tree).filter(n=>n.props?.className))assert.ok(!n.props.className.includes('undefined'));
});
