import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// odd/tasks/streaming-service.md S1-S6: public route rendered without a server (infraestructura harness).
// The GamesLayout CSS module proxy records every class the render reads, so an undefined module class fails S1.
const LAYOUT = 'src/components/services/layouts/GamesLayout.tsx';
const CSS = 'src/components/services/layouts/GamesLayout.module.css';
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
        if (spec === './GamesLayout.module.css') return { default: new Proxy({}, { get: (_, name) => { if (typeof name === 'string') usedClasses.add(name); return String(name); } }) };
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


const render = async () => expand(await page.default({params:Promise.resolve({categoria:'videojuegos'})}));
const category = serviceCategory('videojuegos');
const ART=['nuevo-hero','nuevo-prototipo','nuevo-inicial','nuevo-completo','nuevo-web','nuevo-graybox','nuevo-puzzle','nuevo-editor','nuevo-mundo','nuevo-cristal','nuevo-salto','nuevo-ruinas'];
test('S1 full bleed and unchanged source hero/metadata',async()=>{
 const raw=await page.default({params:Promise.resolve({categoria:'videojuegos'})});
 assert.equal(raw.props.footer.props.showClosing,false);assert.equal(raw.props.children.props.className,undefined);
 assert.equal((await page.generateMetadata({params:Promise.resolve({categoria:'videojuegos'})})).title,category.metaTitle);
 assert.equal(category.hero.title,'Desarrollo de videojuegos: ideas que se juegan, mundos que se');
 const {ServiceCategories}=h.load('src/components/services/ServiceCategories.tsx');
 assert.ok(clean(links(expand(ServiceCategories())).find(n=>n.props.href==='/servicios/videojuegos')).includes(category.hero.title));
});
test('S1 isolated styles, navbar clearance, focus, motion',async()=>{
 await render();const css=readFileSync(CSS,'utf8'),source=readFileSync(LAYOUT,'utf8');
 for(const name of usedClasses)assert.match(css,new RegExp('\\.'+name+'\\b'));
 assert.match(css,/padding-top: 76px/);assert.match(css,/scroll-margin-top: 94px/);
 assert.match(css,/:focus-visible/);assert.match(css,/prefers-reduced-motion/);
 assert.match(source,/satisfies ServiceCategory\['hero'\]/);assert.doesNotMatch(source,/CustomLayouts/);
});
test('S2 exact hero, anchors and actions',async()=>{
 const tree=await render(),hero=byType(tree,'header')[0];
 assert.deepEqual(byType(tree,'h1').map(clean),['De una idea a una experiencia que se juega.']);
 for(const copy of ['DESARROLLO Y EXPERIENCIAS INTERACTIVAS','Creamos prototipos, versiones iniciales y videojuegos con mecánicas y alcance definidos contigo.','Exploración visual · Juego conceptual'])assert.ok(clean(hero).includes(copy),copy);
 assert.equal(link(hero,'Cuéntanos tu juego').props.href,'/contacto?servicio=videojuegos');
 assert.equal(link(hero,'Explorar posibilidades').props.href,'#posibilidades');
 for(const a of links(tree).filter(n=>n.props.href.startsWith('#')))assert.ok(nodes(tree).some(n=>n.props.id===a.props.href.slice(1)));
});
test('S3 mockup sequence, copy and one plans/closing',async()=>{
 const tree=await render(),body=clean(tree);
 assert.deepEqual(byType(tree,'h2').map(clean),['Empieza por la etapa que tu idea necesita.','¿Qué quieres crear?','La experiencia se construye en cada detalle.','Imagina el mundo. Probemos cómo se juega.','Videojuegos del equipo','Primero la mecánica. Después el mundo.','Preguntas frecuentes','Definamos el alcance de tu juego.']);
 const expected=[
 ['Prototipo jugable','Prueba la mecánica principal con una versión acotada.'],['Versión inicial','Suma los niveles, menús y controles prioritarios.'],['Juego completo','Desarrolla el contenido y los ajustes acordados.'],
 ['Juegos web','Videojuegos accesibles desde el navegador, ideales para compartir y probar ideas.'],['Prototipos jugables','Versiones de prueba para validar mecánicas, ritmo y diversión.'],['Experiencias interactivas','Propuestas de juego enfocadas en explorar, aprender y resolver retos de forma lúdica.'],
 ['Mecánicas','Definimos las reglas, desafíos e interacción principal del juego.'],['Interfaz y controles','Diseñamos entradas claras, intuitivas y utilizables desde la plataforma definida.'],['Arte y sonido','Integramos recursos visuales y sonoros acordados, con licencias definidas.'],['Pruebas y ajustes','Iteramos con versiones jugables para recoger feedback y mejorar la experiencia.'],
 ['Concepto','Aterrizamos la idea, el género y la mecánica principal.'],['Prototipo','Construimos una versión jugable para validar la experiencia.'],['Desarrollo','Ampliamos niveles, contenidos y sistemas acordados.'],['Pruebas','Jugamos, recogemos feedback y realizamos ajustes.']];
 for(const [title,copy] of expected){const card=nodes(tree).find(n=>['article','li'].includes(n.type)&&byType(n,'h3').some(h=>clean(h)===title));assert.ok(card,title);assert.ok(clean(card).includes(copy),copy);}
 for(const copy of ['Aventura en islas flotantes · Ilustración de un posible juego, no publicado.','Definimos plataforma, recursos y alcance antes de desarrollar.','Arte o música original, licencias y preparación para tiendas se evalúan en la propuesta.',category.cta.text,category.scopeFeatures.note,'Desarrollo de videojuegos · Prototipos · Experiencias interactivas'])assert.ok(body.includes(copy),copy);
 assert.equal(nodes(tree).filter(n=>n.props['data-plans-link']!==undefined).length,1);assert.equal(links(tree).filter(n=>n.props.href==='/planes').length,1);
 const closing=nodes(tree).filter(n=>n.props['data-service-closing']!==undefined);assert.equal(closing.length,1);
 assert.equal(link(closing,'Cotizar mi videojuego').props.href,'/contacto?servicio=videojuegos');assert.equal(links(closing).filter(n=>n.type==='a').length,1);
 assert.equal(links(closing).find(n=>n.type==='a').props.href,whatsAppMessageUrl(category.cta.whatsapp));
});
test('S3 exact source FAQ composition, schema and fail loud',async()=>{
 const tree=await render(),details=byType(tree,'details');
 const questions=['¿Por qué empezar con un prototipo?','¿Qué plataformas podemos evaluar?','¿Qué pasa con el arte y la música?'];
 const answers=[category.faq.items[0].answer,category.scopeFeatures.items.find(s=>s.startsWith('Plataforma:'))+' '+category.faq.items[1].answer,category.faq.items[2].answer];
 assert.deepEqual(details.map(n=>clean(byType(n,'summary')[0])),questions);assert.deepEqual(details.map(n=>clean(byType(n,'p')[0])),answers);
 assert.deepEqual(JSON.parse(byType(tree,'script')[0].props.dangerouslySetInnerHTML.__html).mainEntity.map(n=>[n.name,n.acceptedAnswer.text]),questions.map((q,i)=>[q,answers[i]]));
 const {GamesLayout}=h.load(LAYOUT);
 for(const patch of [...[0,1,2].map(i=>({faq:{items:category.faq.items.filter((_,j)=>i!==j)}})),{scopeFeatures:{items:[]}},{references:{...category.references,lead:''}},{references:{...category.references,projectIds:['missing']}}])assert.throws(()=>GamesLayout({category:{...category,...patch}}),/GamesLayout/);
});
test('S4 real project evidence, no functional demos or plan cards',async()=>{
 const tree=await render(),refs=section(tree,'referencias-title');assert.ok(clean(refs).includes(category.references.lead));
 for(const id of category.references.projectIds){const p=FEATURED_PROJECTS.find(p=>p.id===id);assert.ok(srcs(refs).includes(p.image));assert.ok(clean(refs).includes(p.title));if(p.projectUrl)assert.ok(links(refs).some(n=>n.props.href===p.projectUrl));}
 for(const type of ['button','iframe','video','audio'])assert.equal(byType(tree,type).length,0);
 for(const p of category.plans.items){assert.ok(!clean(tree).includes(p.summary));assert.ok(!clean(tree).includes(p.badge));}
});
test('S5 all twelve distinct bounded illustrations and reproducible cached crops',async()=>{
 const tree=await render();
 for(const name of ART){const src='/images/services/videojuegos/'+name+'.webp';assert.ok(srcs(tree).includes(src),name);
 const bytes=readFileSync('public'+src);assert.equal(bytes.toString('ascii',8,12),'WEBP');
 const [w,h]=bytes.toString('ascii',12,16)==='VP8X'?[bytes.readUIntLE(24,3)+1,bytes.readUIntLE(27,3)+1]:[bytes.readUInt16LE(26)&0x3fff,bytes.readUInt16LE(28)&0x3fff];
 const img=images(tree).find(n=>n.props.src===src);assert.equal(img.props.width,w);assert.equal(img.props.height,h);assert.ok(Math.max(w,h)<=1536);assert.match(img.props.alt,/conceptual|ilustrativa/);}
 const script=readFileSync('scripts/enhance-videojuegos-art.py','utf8');assert.match(script,/realesrgan-x4plus/);
 for(const name of ['nuevo-web','nuevo-graybox','nuevo-cristal','nuevo-salto'])assert.ok(script.includes("'"+name+"': ("));
});
