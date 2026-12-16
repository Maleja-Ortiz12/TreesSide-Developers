import Image from 'next/image';
import Link from 'next/link';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { FEATURED_PROJECTS } from '@/data/content';
import { projectEvidenceLabel } from '@/lib/projectEvidence';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './MarketplacesLayout.module.css';

// Presentation only: source cards, metadata, plans and FAQ answers stay unchanged.
const pageHero = {
  badge: 'PLATAFORMAS MULTIVENDEDOR', title: 'Muchos vendedores.', highlight: 'Una experiencia bien conectada.',
  lead: 'Creamos marketplaces que conectan compradores, negocios y administración bajo reglas claras.',
  cta: 'Cotizar mi marketplace', secondary: {label: 'Explorar la plataforma', href: '#experiencias'},
} satisfies ServiceCategory['hero'];
const ART = {
  hero: [1536,1024,'Interfaz ilustrativa de NEXO en laptop y celular.'],
  compradores: [1536,1024,'Interfaz ilustrativa de búsqueda de productos.'],
  vendedores: [1536,1024,'Interfaz ilustrativa de edición de productos.'],
  administracion: [1536,1024,'Interfaz ilustrativa de supervisión del marketplace.'],
  productos: [1536,433,'Catálogo conceptual de productos y detalle.'],
  roles: [400,212,''], perfiles: [384,212,''], catalogo: [400,212,''], moderacion: [404,196,''], pedidos: [396,196,''], panel: [336,196,''],
  empaque: [1536,1024,'Ilustración de una artesana empacando un jarrón.'],
  artesana: [1324,484,'Ilustración de una artesana consultando un portátil.'],
  naturaleza: [1304,484,'Composición ilustrativa de productos artesanales.'],
} as const satisfies Record<string, readonly [number,number,string]>;
function Art({image,priority=false}:{image:keyof typeof ART;priority?:boolean}) {
  const [width,height,alt]=ART[image];
  return <Image src={`/images/services/marketplaces/${image}.webp`} width={width} height={height} alt={alt} priority={priority} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 720px"/>;
}
const roles = [
  ['Compradores','Encuentran y exploran productos de distintos vendedores, con filtros y búsqueda para llegar a lo que necesitan.','compradores'],
  ['Vendedores','Gestionan sus productos, stock y pedidos desde su propia tienda dentro del marketplace.','vendedores'],
  ['Administración','Supervisa publicaciones, vendedores y pedidos, aplicando reglas y permisos según tu operación.','administracion'],
] as const;
const flow = [['Publicar','Los vendedores crean y gestionan sus productos.'],['Revisar','La administración valida y organiza las publicaciones.'],['Comprar o contactar','Los compradores exploran, compran o contactan al vendedor.'],['Dar seguimiento','Se consultan los pedidos y sus estados desde la plataforma.']];
const features = [
  ['Roles y permisos','Define quién puede vender, moderar, administrar y comprar.','roles'],
  ['Perfiles de vendedores','Cada vendedor tiene su espacio con información, productos y contacto.','perfiles'],
  ['Catálogo y búsqueda','Un catálogo atractivo, con filtros y búsqueda para encontrar productos fácilmente.','catalogo'],
  ['Moderación','Revisa y aprueba publicaciones, manteniendo la calidad de la plataforma.','moderacion'],
  ['Pedidos y estados','Gestiona los pedidos y su estado, con una vista clara para vendedores y administración.','pedidos'],
  ['Panel administrativo','Una vista central para supervisar vendedores, publicaciones, pedidos y usuarios.','panel'],
] as const;
const admin = [['Publicaciones revisables','Evalúa y aprueba productos antes de que se publiquen.'],['Permisos por rol','Define qué puede hacer cada tipo de usuario dentro de la plataforma.'],['Estados visibles','Consulta el estado de pedidos y publicaciones de forma clara y organizada.']];
const steps = [['Modelo','Definimos cómo operará tu marketplace.'],['Experiencia','Diseñamos la experiencia para compradores, vendedores y administración.'],['Desarrollo e integración','Construimos la plataforma e integramos las funcionalidades necesarias.'],['Validación','Probamos el flujo completo y ajustamos detalles antes del lanzamiento.']];
const FAQ_SOURCES = [
  ['¿Qué lo diferencia de una tienda virtual?','¿Qué diferencia hay entre un marketplace y una tienda virtual propia?'],
  ['¿Puede cobrar comisiones?','¿El marketplace puede cobrar comisiones a los vendedores?'],
  ['¿Se puede empezar sin pagos en línea?','¿Puedo lanzar el marketplace sin pagos en línea?'],
] as const;
export function MarketplacesLayout({category}:{category:ServiceCategory}) {
  const contact=enquiryHref({servicio:category.slug});
  const faq=FAQ_SOURCES.map(([question,source])=>{
    const answer=category.faq?.items.find(item=>item.question===source)?.answer;
    if(!answer?.trim()) throw new Error(`MarketplacesLayout: no FAQ answer for "${source}"`);
    return {question,answer};
  });
  const references=category.references;
  if(!references?.lead?.includes('empleado de otra empresa') || !references.lead.includes('no proyectos de clientes de TreesSet')) throw new Error('MarketplacesLayout: missing employment disclosure');
  const projects=['equipo-gudfy','equipo-tanku'].map(id=>{
    const project=FEATURED_PROJECTS.find(item=>item.id===id);
    if(!references.projectIds.includes(id)||!project||project.image!==`/images/projects/${id.slice(7)}.webp`||projectEvidenceLabel(project)!=='Experiencia laboral') throw new Error(`MarketplacesLayout: missing employment reference ${id}`);
    return project;
  });
  if(!category.scopeFeatures?.note?.trim()) throw new Error('MarketplacesLayout: missing payment scope note');
  const schema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(({question,answer})=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))};
  return <div className={styles.root}>
    <header className={`${styles.dark} ${styles.hero}`}><div className={`${styles.inner} ${styles.heroGrid}`}><div>
      <nav className={styles.crumbs} aria-label="Ruta de navegación"><Link href="/">Inicio</Link><span>/</span><Link href="/servicios">Servicios</Link><span>/</span><span aria-current="page">Marketplaces</span></nav>
      <p className={styles.eyebrow}>{pageHero.badge}</p><h1>{pageHero.title} <span>{pageHero.highlight}</span></h1><p className={styles.lead}>{pageHero.lead}</p>
      <div className={styles.actions}><Link className={styles.primary} href={contact}>{pageHero.cta}</Link><a className={styles.secondary} href={pageHero.secondary.href}>{pageHero.secondary.label}</a></div>
      <p className={styles.roles}>Administrador · Vendedor · Comprador</p>
    </div><figure><Art image="hero" priority/><figcaption>Interfaz ilustrativa · Datos de ejemplo</figcaption></figure></div></header>
    <section id="experiencias" className={styles.cream} aria-labelledby="experiencias-title"><div className={styles.inner}><h2 id="experiencias-title">Una plataforma. Tres experiencias conectadas.</h2><div className={styles.three}>{roles.map(([title,text,image])=><article className={styles.card} key={title}><Art image={image}/><h3>{title}</h3><p>{text}</p></article>)}</div><p className={styles.note}>Stock, moderación y aprobación antes de publicar dependen del alcance acordado; la revisión no certifica la calidad ni verifica a los vendedores.</p></div></section>
    <section className={styles.dark} aria-labelledby="flow-title"><div className={styles.inner}><div className={styles.flow}><h2 id="flow-title">De la publicación al seguimiento del pedido.</h2><Art image="productos"/></div><ol className={styles.steps}>{flow.map(([title,text])=><li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol></div></section>
    <section className={styles.cream} aria-labelledby="features-title"><div className={styles.inner}><h2 id="features-title">Define qué necesita tu marketplace.</h2><div className={styles.features}>{features.map(([title,text,image])=><article className={styles.feature} key={title}><div><h3>{title}</h3><p>{text}</p></div><Art image={image}/></article>)}</div><p className={styles.note}>Las funcionalidades, el stock y las reglas de moderación se definen según tu operación y el alcance acordado; no son prestaciones incluidas por defecto.</p></div></section>
    <section className={styles.mint} aria-labelledby="payments-title"><div className={styles.inner}><h2 id="payments-title">Primero definimos cómo se cobra.</h2><p>Pagos en línea, comisiones y liquidaciones se evalúan según tu modelo, país y proveedor.</p><ul className={styles.pills}>{['Modelo de negocio','Países de operación','Proveedor de pagos'].map(t=><li key={t}>{t}</li>)}</ul><p>También podemos empezar con publicaciones y contacto entre usuarios.</p><p data-scope-note="">{category.scopeFeatures.note}</p><p data-plans-link="">¿Buscas un plan? <Link href="/planes">Ver planes</Link></p></div></section>
    <section className={styles.cream} aria-labelledby="admin-title"><div className={styles.inner}><h2 id="admin-title">Tu administración, con una visión compartida.</h2><div className={styles.admin}><figure><Art image="administracion"/><figcaption>Vista conceptual · Datos de ejemplo</figcaption></figure><div>{admin.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}<p className={styles.note}>La aprobación previa y los permisos se acuerdan según tu operación; no certifican la calidad de las publicaciones.</p></div></div></div></section>
    <div className={styles.triptych}><Art image="empaque"/><Art image="artesana"/><Art image="naturaleza"/></div>
    <section className={styles.cream} aria-labelledby="references-title"><div className={styles.inner}><h2 id="references-title">Experiencia relacionada del equipo.</h2><p className={styles.disclosure}>{references.lead}</p><p>Participación de Ronaldo Delgado Correa como empleado de otra empresa. No son proyectos de clientes de TreesSet.</p><div className={styles.two}>{projects.map(project=><article className={styles.project} key={project.id}><Image src={project.image} width={640} height={360} alt={`Imagen del proyecto ${project.title}.`} sizes="(max-width: 760px) 92vw, 460px"/><div><span className={styles.badge}>Experiencia laboral de un integrante</span><h3>{project.title}</h3><p>{project.id==='equipo-gudfy'?'Comercio multivendedor de productos digitales.':'Comercio electrónico con comunicación y funciones sociales.'}</p><Link href={`/proyectos#${project.id}`}>Ver proyecto</Link></div></article>)}</div></div></section>
    <section className={styles.cream} aria-labelledby="process-title"><div className={styles.inner}><h2 id="process-title">Primero las reglas. Después la plataforma.</h2><ol className={styles.steps}>{steps.map(([title,text],i)=><li key={title}><span className={styles.number}>0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol><p className={styles.note}>El flujo completo se valida únicamente para las funcionalidades acordadas; las integraciones y los pagos requieren evaluación específica.</p></div></section>
    <div className={`${styles.inner} ${styles.bottom}`}><section className={styles.faq} aria-labelledby="preguntas-servicio-title"><h2 id="preguntas-servicio-title">Preguntas frecuentes</h2>{faq.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/></section><section className={styles.related} aria-labelledby="relacionados-title"><h2 id="relacionados-title">Servicios relacionados</h2><Link href="/servicios/ecommerce"><strong>E-commerce</strong><span>Tiendas en línea para una sola marca o negocio.</span></Link><Link href="/servicios/sistemas-de-gestion"><strong>Sistemas de gestión</strong><span>Herramientas a medida para operar y administrar tu negocio.</span></Link></section></div>
    <section className={`${styles.dark} ${styles.closing}`} data-service-closing="" aria-labelledby="quote-title"><div className={styles.inner}><h2 id="quote-title">¿Cómo funcionará tu marketplace?</h2><p>Cuéntanos quiénes venderán, dónde operará y cómo esperas gestionar los pagos.</p><p className={styles.criteria}>{category.cta.text}</p><div className={styles.actions}><Link className={styles.primary} href={contact}>Quiero cotizar mi marketplace</Link>{category.cta.whatsapp&&<a className={styles.secondary} href={whatsAppMessageUrl(category.cta.whatsapp)} rel="noopener noreferrer">WhatsApp</a>}</div><p className={styles.tagline}>Marketplaces · E-commerce · Sistemas de gestión</p><p>Desarrollo de plataformas digitales a medida.</p></div></section>
  </div>;
}
