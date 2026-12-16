import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/streaming-service.md S1-S6: public route rendered without a server (infraestructura harness).
// The StreamingLayout CSS module proxy records every class the render reads, so an undefined module class fails S1.
const LAYOUT = 'src/components/services/layouts/StreamingLayout.tsx';
const CSS = 'src/components/services/layouts/StreamingLayout.module.css';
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
        if (spec === './StreamingLayout.module.css') return { default: new Proxy({}, { get: (_, name) => { if (typeof name === 'string') usedClasses.add(name); return String(name); } }) };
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

const h = harness();
const { SERVICE_CATEGORIES, serviceCategory } = h.load('src/data/serviceCategories/index.ts');
const { CUSTOM_LAYOUTS } = h.load('src/components/services/layouts/index.ts');
const { FEATURED_PROJECTS } = h.load('src/data/content.ts');
const { whatsAppMessageUrl } = h.load('src/lib/enquiry.ts');
const page = h.load('src/app/servicios/[categoria]/page.tsx');

const render = async () => expand(await page.default({params:Promise.resolve({categoria:'streaming'})}));
const category = serviceCategory('streaming');
const art = name => '/images/services/streaming/'+name+'.webp';
const ART = ['hero','programacion','senal','estudio','portal','movil','integrado','personalizada'];
test('S1 compact footer, registry, metadata and original card remain', async()=>{
 const raw=await page.default({params:Promise.resolve({categoria:'streaming'})});
 assert.equal(raw.props.footer.props.showClosing,false);
 assert.equal(raw.props.children.props.className,undefined);
 assert.equal(CUSTOM_LAYOUTS.streaming.name,'StreamingLayout');
 assert.equal((await page.generateMetadata({params:Promise.resolve({categoria:'streaming'})})).title,category.metaTitle);
 assert.equal(category.hero.title,'Webs y plataformas de streaming.');
 const {ServiceCategories}=h.load('src/components/services/ServiceCategories.tsx');
 assert.ok(clean(links(expand(ServiceCategories())).find(n=>n.props.href==='/servicios/streaming')).includes('Webs y plataformas de streaming.'));
});
test('S1 all CSS classes exist, clear navbar, focus and reduced motion',async()=>{
 const tree=await render(), css=readFileSync(CSS,'utf8'), source=readFileSync(LAYOUT,'utf8');
 const defined=new Set([...css.matchAll(/\.([A-Za-z_][\w-]*)/g)].map(m=>m[1]));
 for(const m of source.matchAll(/styles\.([A-Za-z_]\w*)/g)) assert.ok(defined.has(m[1]),m[1]);
 for(const name of usedClasses) assert.ok(defined.has(name),name);
 for(const n of nodes(tree)) assert.doesNotMatch(String(n.props.className??''),/undefined/);
 assert.match(css,/padding-top: 76px/); assert.match(css,/scroll-margin-top: 94px/);
 assert.match(css,/:focus-visible/);assert.match(css,/prefers-reduced-motion/);
 assert.match(source,/satisfies ServiceCategory\['hero'\]/);
});
test('S2 exact hero and contextual actions, illustrative only',async()=>{
 const tree=await render(),hero=byType(tree,'header')[0];
 assert.deepEqual(byType(tree,'h1').map(clean),['Tu contenido merece un lugar propio.']);
 for(const copy of ['AUDIO Y VIDEO EN TU PROPIA WEB.','Integramos tu señal o desarrollamos una plataforma para disfrutar audio y video, en vivo o bajo demanda.','Interfaz ilustrativa · Contenido de ejemplo']) assert.ok(clean(hero).includes(copy),copy);
 assert.equal(link(hero,'Cotizar mi proyecto').props.href,'/contacto?servicio=streaming');
 assert.equal(link(hero,'Explorar opciones').props.href,'#opciones');
 assert.deepEqual(links(nodes(hero).find(n=>n.props['aria-label']==='Ruta de navegación')).map(n=>n.props.href),['/','/servicios']);
});
test('S3 exact sections, options, scope, process and single closing',async()=>{
 const tree=await render(),body=clean(tree);
 assert.deepEqual(byType(tree,'h2').map(clean),[
 'Fácil de encontrar. Cómodo de reproducir.','Dos caminos para llevar tu contenido a la web.',
 'Una experiencia completa alrededor de tu contenido.','Del estudio a la pantalla de tu audiencia.',
 'La plataforma y la transmisión tienen alcances distintos.',category.references.title,
 'Primero revisamos tu señal y tus objetivos.','Preguntas frecuentes','Enlaces relacionados','Demos una plataforma a tu contenido.']);
 for(const copy of ['Tu señal, a la vista','Programación organizada','Experiencia móvil','La transmisión sigue a cargo de tu proveedor.','Requiere desarrollo e infraestructura adicional.','Reproductor adaptable','Directorio y programación','Contenido bajo demanda','Panel de administración','Usuarios y accesos','Integraciones','Costos externos y derechos de contenido se revisan en la propuesta.','Cuéntanos qué transmites y cómo quieres compartirlo.','Desarrollo web · Plataformas de contenido · Streaming',category.cta.text]) assert.ok(body.includes(copy),copy);
 assert.equal(links(tree).filter(n=>n.props.href==='/planes').length,1);
 assert.equal(nodes(tree).filter(n=>n.props['data-plans-link']!==undefined).length,1);
 assert.equal(nodes(tree).filter(n=>n.props['data-service-closing']!==undefined).length,1);
 assert.deepEqual(byType(section(tree,'proceso-title'),'h3').map(clean),['Fuente y objetivos','Experiencia','Desarrollo e integración','Pruebas de reproducción']);
 assert.deepEqual(links(section(tree,'relacionados-title')).map(n=>n.props.href),['/servicios/sitios-web','/servicios/infraestructura']);
 assert.equal(links(tree).filter(n=>String(n.props.href).startsWith('https://wa.me/'))[0].props.href,whatsAppMessageUrl(category.cta.whatsapp));
});
test('S3 both real personal references and fail-loud missing disclosure/FAQ',async()=>{
 const tree=await render(), refs=section(tree,'referencias-title');
 assert.ok(clean(refs).includes(category.references.lead));
 for(const id of category.references.projectIds){
 const project=FEATURED_PROJECTS.find(p=>p.id===id);
 assert.ok(images(refs).some(n=>n.props.src===project.image));
 assert.ok(clean(refs).includes(project.title));
 }
 const questions=['¿Puedo usar mi proveedor actual?','¿Puedo reservar contenido para usuarios registrados?','¿Qué costos externos debo considerar?'];
 const details=byType(tree,'details'), answers=[0,2,3].map(i=>category.faq.items[i].answer);
 assert.deepEqual(details.map(n=>clean(byType(n,'summary')[0])),questions);
 assert.deepEqual(details.map(n=>clean(byType(n,'p')[0])),answers);
 const schema=JSON.parse(byType(tree,'script')[0].props.dangerouslySetInnerHTML.__html);
 assert.deepEqual(schema.mainEntity.map(n=>[n.name,n.acceptedAnswer.text]),questions.map((q,i)=>[q,answers[i]]));
 const {StreamingLayout}=h.load(LAYOUT);
 for(const patch of [{faq:{items:[]}},{references:{...category.references,lead:''}},{references:{...category.references,projectIds:['missing']}}]) assert.throws(()=>StreamingLayout({category:{...category,...patch}}),/StreamingLayout/);
});
test('S4 no fake playback, imported claims or plan cards',async()=>{
 const tree=await render();
 for(const type of ['audio','video','button','iframe'])assert.equal(byType(tree,type).length,0,type);
 assert.doesNotMatch(clean(tree),/24\/7|15\.000|visitas diarias|garantiz|Lo que sigue/);
 for(const plan of category.plans.items)assert.ok(!clean(tree).includes(plan.summary));
});
test('S5 eight real bounded WebP exports and recorded cached x4 crops',async()=>{
 const tree=await render();for(const name of ART){
 assert.ok(srcs(tree).includes(art(name)),name);
 const bytes=readFileSync('public'+art(name));assert.equal(bytes.toString('ascii',8,12),'WEBP');
 const chunk=bytes.toString('ascii',12,16);
 const [w,h]=chunk==='VP8X' ? [bytes.readUIntLE(24,3)+1,bytes.readUIntLE(27,3)+1] : [bytes.readUInt16LE(26)&0x3fff,bytes.readUInt16LE(28)&0x3fff];
 assert.ok(w>0 && h>0 && Math.max(w,h)<=1536,name);
 const image=images(tree).find(n=>n.props.src===art(name));assert.equal(image.props.width,w);assert.equal(image.props.height,h);
 assert.match(image.props.alt,/conceptual|ilustrativa/);

 }
 const script=readFileSync('scripts/enhance-streaming-art.py','utf8');
 assert.match(script,/realesrgan-x4plus/);assert.match(script,/'integrado': \(\d+, \d+, \d+, \d+\)/);assert.match(script,/'personalizada': \(\d+, \d+, \d+, \d+\)/);
});

test('S3 exact benefit, option, feature and process descriptions',async()=>{
 const tree=await render();
 const expected=[
 ['Tu señal, a la vista','Un reproductor claro y atractivo para transmitir tu audio o video en tu propia web.'],
 ['Programación organizada','Presenta tu programación por días, con secciones y contenidos destacados.'],
 ['Experiencia móvil','Tu contenido se disfruta también en celulares, con una interfaz cómoda y moderna.'],
 ['Web con reproductor integrado','Tu señal actual, programación y contacto en una web propia.'],
 ['Plataforma personalizada','Directorio, episodios, usuarios y accesos según tu proyecto.'],
 ['Reproductor adaptable','Audio y video en vivo o bajo demanda, en tu propia web.'],
 ['Directorio y programación','Organiza tus contenidos por categorías, días y horarios.'],
 ['Contenido bajo demanda','Publica episodios, programas y videos para ver o escuchar cuando se quiera.'],
 ['Panel de administración','Administra contenidos, programación y secciones de forma sencilla.'],
 ['Usuarios y accesos','Gestiona usuarios, accesos y permisos según tu proyecto.'],
 ['Integraciones','Conecta tu plataforma con servicios compatibles según tus necesidades.'],
 ];
 for(const [title,copy] of expected){
 const card=byType(tree,'article').find(n=>byType(n,'h3').some(h=>clean(h)===title));
 assert.ok(card,title);assert.ok(byType(card,'p').some(n=>clean(n)===copy),copy);
 }
 assert.deepEqual(byType(section(tree,'proceso-title'),'li').map(n=>[clean(byType(n,'span')[0]),clean(byType(n,'p')[0])]),[
 ['01','Conocemos tu señal, tu contenido y lo que quieres lograr.'],
 ['02','Definimos la estructura, secciones y tipo de reproducción.'],
 ['03','Implementamos la solución y conectamos los servicios necesarios.'],
 ['04','Validamos la transmisión, el contenido y la experiencia de uso.'],
 ]);
});
