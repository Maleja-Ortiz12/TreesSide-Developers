import Image from 'next/image';
import Link from 'next/link';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { FEATURED_PROJECTS } from '@/data/content';
import { projectEvidenceLabel } from '@/lib/projectEvidence';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './AgroLayout.module.css';

// Presentation only: shared cards, plans, metadata and source answers are unchanged.
const pageHero = {
  badge: 'SOFTWARE PARA EL CAMPO', title: 'Lo que pasa en tu finca,', highlight: 'organizado en un solo lugar.',
  lead: 'Registra actividades, cultivos, animales, insumos y costos con una herramienta diseñada para tu operación.',
  cta: 'Cotizar mi solución agropecuaria', secondary: { label: 'Explorar módulos', href: '#modulos' },
} satisfies ServiceCategory['hero'];
const ART = {
  hero: { width: 1536, height: 1024, alt: 'Interfaz ilustrativa de gestión de finca en portátil y celular; datos de ejemplo.' },
  labores: { width: 1536, height: 1024, alt: 'Interfaz ilustrativa de agenda de labores del campo.' },
  insumos: { width: 1536, height: 1024, alt: 'Interfaz ilustrativa de inventario de insumos.' },
  costos: { width: 1536, height: 1024, alt: 'Interfaz ilustrativa de costos por actividad; datos de ejemplo.' },
  campo: { width: 1536, height: 1024, alt: 'Ilustración de un agricultor consultando un celular junto al ganado.' },
  consulta: { width: 1536, height: 1024, alt: 'Interfaz ilustrativa de registros de cultivos y animales en tablet y celular.' },
  panorama: { width: 1232, height: 924, alt: '' },
  actividades: { width: 324, height: 312, alt: 'Ilustración de labores del campo.' },
  cultivos: { width: 312, height: 312, alt: 'Ilustración de cultivos.' },
  ganaderia: { width: 224, height: 312, alt: 'Ilustración de ganado.' },
  inventario: { width: 236, height: 308, alt: 'Ilustración de insumos almacenados.' },
  gastos: { width: 168, height: 308, alt: 'Ilustración de registro de gastos.' },
  reportes: { width: 124, height: 208, alt: 'Interfaz ilustrativa de reportes.' },
} as const;
function Art({ image, priority = false }: { image: keyof typeof ART; priority?: boolean }) {
  return <Image src={`/images/services/agropecuario/${image}.webp`} {...ART[image]} priority={priority} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 680px" />;
}
const benefits = [
  ['Labores con responsables', 'Organiza las actividades de la finca en un calendario, con fechas, prioridad y responsables.', 'labores'],
  ['Insumos organizados', 'Lleva el control de tus insumos (semillas, fertilizantes, concentrados, entre otros) y su existencia en la finca.', 'insumos'],
  ['Costos por actividad', 'Registra y consulta los costos de las labores y actividades de tu operación.', 'costos'],
] as const;
const modules = [
  ['Actividades', 'Registra y organiza labores, con fechas y responsables.', 'actividades'],
  ['Cultivos', 'Administra tus lotes, siembras y el seguimiento de cada cultivo.', 'cultivos'],
  ['Ganadería', 'Lleva el registro de tus animales y consulta su historial en la finca.', 'ganaderia'],
  ['Inventario', 'Controla entradas, salidas y existencias de insumos, materiales y otros recursos.', 'inventario'],
  ['Costos y gastos', 'Registra los costos de tu operación por lote, actividad o periodo.', 'gastos'],
  ['Reportes y usuarios', 'Consulta la información de tu finca en reportes prácticos y define accesos por usuario.', 'reportes'],
] as const;
const steps = [
  ['Conocemos tu operación', 'Hablamos de tus cultivos, animales, actividades y forma de trabajo.'],
  ['Definimos registros', 'Establecemos qué información registrar, quién la registra y cómo consultarla.'],
  ['Desarrollamos', 'Construimos tu solución con los módulos y ajustes acordados.'],
  ['Validamos contigo', 'Probamos la herramienta en tu contexto y realizamos los ajustes necesarios.'],
];
const FAQ_SOURCES = [
  ['¿Puede funcionar sin internet?', '¿La herramienta funciona en zonas sin internet?'],
  ['¿Puedo empezar por una actividad o proceso prioritario?', '¿Puedo empezar registrando una sola actividad del campo?'],
  ['¿Se puede conectar con sensores?', '¿Se puede conectar con sensores o equipos de medición?'],
] as const;
export function AgroLayout({ category }: { category: ServiceCategory }) {
  const contact = enquiryHref({ servicio: category.slug });
  const faq = FAQ_SOURCES.map(([question, source]) => {
    const answer = category.faq?.items.find(item => item.question === source)?.answer;
    if (!answer?.trim()) throw new Error(`AgroLayout: no FAQ answer for "${source}"`);
    return { question, answer };
  });
  const references = category.references;
  const id = 'equipo-aplicacion-de-gestion-agropecuaria';
  const project = FEATURED_PROJECTS.find(item => item.id === id);
  if (!references?.projectIds.includes(id) || !references.lead?.includes('no un desarrollo para un cliente') || !references.lead.includes('no una captura real') || !references.lead.includes('proyecto personal') || project?.image !== '/images/projects/gestion-agropecuaria-concept.webp' || !project.imageLabel || projectEvidenceLabel(project) !== 'Proyecto personal del equipo') throw new Error('AgroLayout: missing personal project or conceptual-image disclosure');
  if (!category.scopeFeatures?.note) throw new Error('AgroLayout: missing scope qualifier');
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(({question,answer}) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };
  return <div className={styles.root}>
    <header className={`${styles.dark} ${styles.hero}`}><div className={`${styles.inner} ${styles.heroGrid}`}>
      <div><nav className={styles.crumbs} aria-label="Ruta de navegación"><Link href="/">Inicio</Link><span>/</span><Link href="/servicios">Servicios</Link><span>/</span><span aria-current="page">Soluciones agropecuarias</span></nav>
        <p className={styles.eyebrow}>{pageHero.badge}</p><h1>{pageHero.title} <span>{pageHero.highlight}</span></h1><p className={styles.lead}>{pageHero.lead}</p><div className={styles.actions}><Link className={styles.primary} href={contact}>{pageHero.cta}</Link><a className={styles.secondary} href={pageHero.secondary.href}>{pageHero.secondary.label}</a></div>
      </div><figure><Art image="hero" priority/><figcaption>Interfaz ilustrativa · Datos de ejemplo</figcaption></figure>
    </div></header>
    <section className={styles.cream} aria-labelledby="informacion-title"><div className={styles.inner}><h2 id="informacion-title">Información del campo que sí puedes consultar.</h2><div className={styles.three}>{benefits.map(([title,text,image])=><article className={styles.card} key={title}><Art image={image}/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
    <section id="modulos" className={`${styles.dark} ${styles.modules}`} aria-labelledby="modulos-title"><div className={styles.backdrop} aria-hidden="true"><Art image="panorama"/></div><div className={styles.inner}><h2 id="modulos-title">Los módulos que tu finca necesita.</h2><div className={styles.moduleGrid}>{modules.map(([title,text,image])=><article className={styles.module} key={title}><div><h3>{title}</h3><p>{text}</p></div><Art image={image}/></article>)}</div><p className={styles.qualifier}>Calendario, prioridades, historial de animales y accesos se definen según los registros y el alcance acordados.</p><p data-scope-note="" className={styles.qualifier}>{category.scopeFeatures.note}</p><p data-plans-link="" className={styles.qualifier}>¿Buscas un plan? <Link href="/planes">Ver planes</Link></p></div></section>
    <section className={styles.cream} aria-labelledby="consulta-title"><div className={`${styles.inner} ${styles.consult}`}><div><h2 id="consulta-title">Del registro en campo a una consulta clara.</h2><p>Definimos qué se registra, quién lo hace y cómo necesitas consultarlo.</p></div><figure><Art image="consulta"/><figcaption>Ejemplo conceptual de organización</figcaption></figure></div></section>
    <section className={styles.dark} aria-labelledby="campo-title"><div className={`${styles.inner} ${styles.field}`}><figure><Art image="campo"/></figure><div><h2 id="campo-title">Diseñamos para tu forma de trabajar.</h2><ul><li>Procesos prioritarios</li><li>Usuarios de campo</li><li>Conectividad disponible</li></ul><p>El uso sin conexión y las integraciones con sensores requieren evaluación y alcance específico.</p></div></div></section>
    <section className={styles.projectBand} aria-labelledby="references-title"><div className={styles.inner}><h2 id="references-title">Aplicación de gestión agropecuaria</h2><p className={styles.disclosure}>{references.lead}</p><article className={styles.project}><figure><Image src={project.image} alt="Ilustración conceptual de la aplicación de gestión agropecuaria; no es una captura real." width={640} height={360} sizes="(max-width: 760px) 92vw, 360px"/><figcaption>{project.imageLabel}</figcaption></figure><div><span className={styles.badge}>{projectEvidenceLabel(project)}</span><h3>{project.title}</h3><p>Proyecto de María Alejandra Ortiz Páez para organizar ganadería, cultivos, gastos y finanzas agrícolas.</p><div className={styles.actions}><Link href={`/proyectos#${project.id}`}>Ver proyecto</Link>{project.projectUrl && <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">Visitar proyecto</a>}</div></div></article></div></section>
    <section className={styles.cream} aria-labelledby="process-title"><div className={styles.inner}><h2 id="process-title">Empecemos por el registro que más necesitas.</h2><ol className={styles.steps}>{steps.map(([title,text],i)=><li key={title}><span className={styles.number}>0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></div></section>
    <div className={`${styles.inner} ${styles.bottom}`}><section className={styles.faq} aria-labelledby="preguntas-servicio-title"><h2 id="preguntas-servicio-title">Preguntas frecuentes</h2>{faq.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/></section><section className={styles.related} aria-labelledby="relacionados-title"><h2 id="relacionados-title">Enlaces relacionados</h2><Link href="/servicios/sistemas-de-gestion">Sistemas de gestión</Link><Link href="/servicios/datos-y-analitica">Datos y analítica</Link></section></div>
    <section className={`${styles.dark} ${styles.closing}`} data-service-closing="" aria-labelledby="quote-title"><div className={styles.inner}><h2 id="quote-title">Conversemos sobre tu operación.</h2><p>Cuéntanos qué produces, qué quieres registrar y cómo es la conectividad en campo.</p><p className={styles.criteria}>{category.cta.text}</p><div className={styles.actions}><Link className={styles.primary} href={contact}>Cotizar mi herramienta agropecuaria</Link>{category.cta.whatsapp && <a className={styles.secondary} href={whatsAppMessageUrl(category.cta.whatsapp)} target="_blank" rel="noopener noreferrer">Hablemos por WhatsApp</a>}</div><p className={styles.tagline}>Soluciones de software para el agro.</p></div></section>
  </div>;
}
