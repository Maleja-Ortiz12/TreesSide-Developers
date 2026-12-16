import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Boxes, Gamepad2, Flag, Globe, Layers, Puzzle, Settings, Music, RefreshCw } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { FEATURED_PROJECTS } from '@/data/content';
import { caseHref } from '@/data/cases';
import { projectEvidenceLabel } from '@/lib/projectEvidence';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './GamesLayout.module.css';

// Page-local mockup copy; shared cards, metadata and commercial source data stay unchanged.
const pageHero = {
  badge: 'DESARROLLO Y EXPERIENCIAS INTERACTIVAS', title: 'De una idea a una experiencia que', highlight: 'se juega.',
  lead: 'Creamos prototipos, versiones iniciales y videojuegos con mecánicas y alcance definidos contigo.',
  cta: 'Cuéntanos tu juego', secondary: { label: 'Explorar posibilidades', href: '#posibilidades' },
} satisfies ServiceCategory['hero'];
const ART = {
  'nuevo-hero': { width: 1536, height: 1024, alt: 'Vista conceptual: salto entre islas y una tablet ilustrativa, no una demo.' },
  'nuevo-prototipo': { width: 1536, height: 510, alt: 'Vista conceptual: prototipo de salto en un escenario de bloques grises.' },
  'nuevo-inicial': { width: 1536, height: 1024, alt: 'Vista conceptual: explorador ante un cristal turquesa.' },
  'nuevo-completo': { width: 1536, height: 1024, alt: 'Vista conceptual: mapa de niveles de islas flotantes.' },
  'nuevo-web': { width: 796, height: 488, alt: 'Interfaz ilustrativa de un juego en el navegador.' },
  'nuevo-graybox': { width: 692, height: 488, alt: 'Vista conceptual: prototipo de plataformas en bloques grises.' },
  'nuevo-puzzle': { width: 1536, height: 1024, alt: 'Vista conceptual: explorador ante un puzzle del templo.' },
  'nuevo-editor': { width: 1536, height: 1024, alt: 'Interfaz ilustrativa de edición de un mundo de islas flotantes.' },
  'nuevo-mundo': { width: 1536, height: 1024, alt: 'Vista conceptual: aventura en un puente entre ruinas flotantes.' },
  'nuevo-cristal': { width: 1032, height: 324, alt: 'Vista conceptual: detalle de un cristal luminoso.' },
  'nuevo-salto': { width: 1032, height: 312, alt: 'Vista conceptual: salto entre plataformas sin tablet.' },
  'nuevo-ruinas': { width: 1536, height: 1024, alt: 'Vista conceptual: salto entre ruinas y pantalla ilustrativa.' },
} as const;
function Art({ image, priority = false }: { image: keyof typeof ART; priority?: boolean }) {
  return <Image src={`/images/services/videojuegos/${image}.webp`} {...ART[image]} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 660px" priority={priority} />;
}
const stages = [
  { title: 'Prototipo jugable', text: 'Prueba la mecánica principal con una versión acotada.', image: 'nuevo-prototipo', icon: Boxes },
  { title: 'Versión inicial', text: 'Suma los niveles, menús y controles prioritarios.', image: 'nuevo-inicial', icon: Gamepad2 },
  { title: 'Juego completo', text: 'Desarrolla el contenido y los ajustes acordados.', image: 'nuevo-completo', icon: Flag },
] as const;
const possibilities = [
  { title: 'Juegos web', text: 'Videojuegos accesibles desde el navegador, ideales para compartir y probar ideas.', image: 'nuevo-web', icon: Globe },
  { title: 'Prototipos jugables', text: 'Versiones de prueba para validar mecánicas, ritmo y diversión.', image: 'nuevo-graybox', icon: Layers },
  { title: 'Experiencias interactivas', text: 'Propuestas de juego enfocadas en explorar, aprender y resolver retos de forma lúdica.', image: 'nuevo-puzzle', icon: Puzzle },
] as const;
const features = [
  { title: 'Mecánicas', text: 'Definimos las reglas, desafíos e interacción principal del juego.', icon: Settings },
  { title: 'Interfaz y controles', text: 'Diseñamos entradas claras, intuitivas y utilizables desde la plataforma definida.', icon: Gamepad2 },
  { title: 'Arte y sonido', text: 'Integramos recursos visuales y sonoros acordados, con licencias definidas.', icon: Music },
  { title: 'Pruebas y ajustes', text: 'Iteramos con versiones jugables para recoger feedback y mejorar la experiencia.', icon: RefreshCw },
];
const steps = [
  ['Concepto', 'Aterrizamos la idea, el género y la mecánica principal.'],
  ['Prototipo', 'Construimos una versión jugable para validar la experiencia.'],
  ['Desarrollo', 'Ampliamos niveles, contenidos y sistemas acordados.'],
  ['Pruebas', 'Jugamos, recogemos feedback y realizamos ajustes.'],
];
const FAQ_SOURCES = [
  ['¿Por qué empezar con un prototipo?', '¿Qué diferencia hay entre un prototipo, una versión inicial y un juego completo?'],
  ['¿Qué plataformas podemos evaluar?', '¿Pueden publicar el juego en tiendas o plataformas?'],
  ['¿Qué pasa con el arte y la música?', '¿Ustedes crean el arte y la música del juego?'],
] as const;

export function GamesLayout({ category }: { category: ServiceCategory }) {
  const contact = enquiryHref({ servicio: category.slug });
  const platform = category.scopeFeatures?.items.find(item => item.startsWith('Plataforma:'));
  if (!platform) throw new Error('GamesLayout: missing Plataforma: scope item');
  const faq = FAQ_SOURCES.map(([question, source], index) => {
    const answer = category.faq?.items.find(item => item.question === source)?.answer;
    if (!answer) throw new Error(`GamesLayout: no FAQ answer for "${source}"`);
    return { question, answer: index === 1 ? `${platform} ${answer}` : answer };
  });
  const references = category.references;
  if (!references?.lead?.includes('No son trabajos realizados para clientes.') || !references.lead.includes('proyectos personales') || !['equipo-atherium-3d-game','equipo-dimension-shift'].every(id => references.projectIds.includes(id))) throw new Error('GamesLayout: missing personal-project disclosure or required references');
  const projects = references.projectIds.map(id => {
    const project = FEATURED_PROJECTS.find(item => item.id === id);
    if (!project?.image || projectEvidenceLabel(project) !== 'Proyecto personal del equipo' || !references.summaries?.[id]) throw new Error(`GamesLayout: missing personal project ${id}`);
    return project;
  });
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(({question,answer}) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };
  return <div className={styles.root}>
    <header className={`${styles.dark} ${styles.hero}`} aria-labelledby="games-title"><div className={`${styles.inner} ${styles.heroGrid}`}>
      <div><nav className={styles.crumbs} aria-label="Ruta de navegación"><Link href="/">Inicio</Link><span>/</span><Link href="/servicios">Servicios</Link><span>/</span><span aria-current="page">Videojuegos</span></nav>
        <p className={styles.eyebrow}>{pageHero.badge}</p><h1 id="games-title">{pageHero.title} <span>{pageHero.highlight}</span></h1><p className={styles.lead}>{pageHero.lead}</p>
        <div className={styles.actions}><Link className={styles.primary} href={contact}><Gamepad2 size={20} aria-hidden="true"/>{pageHero.cta}</Link><a className={styles.secondary} href={pageHero.secondary.href}>{pageHero.secondary.label}</a></div>
      </div><figure><Art image="nuevo-hero" priority/><figcaption>Exploración visual · Juego conceptual</figcaption></figure>
    </div></header>
    <section className={styles.cream} aria-labelledby="stages-title"><div className={styles.inner}><h2 id="stages-title">Empieza por la etapa que tu idea necesita.</h2><div className={styles.three}>{stages.map(({title,text,image,icon: Icon})=><article className={styles.stage} key={title}><Art image={image}/><div><h3><Icon size={24} aria-hidden="true"/>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
    <section id="posibilidades" className={styles.dark} aria-labelledby="offers-title"><div className={styles.inner}><h2 id="offers-title">¿Qué quieres crear?</h2><div className={styles.three}>{possibilities.map(({title,text,image,icon: Icon})=><article className={styles.option} key={title}><Art image={image}/><div><Icon size={24} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
    <section className={styles.cream} aria-labelledby="mechanics-title"><div className={styles.inner}><h2 id="mechanics-title">La experiencia se construye en cada detalle.</h2><div className={styles.experience}><figure><Art image="nuevo-editor"/><figcaption>Vista conceptual</figcaption></figure><div className={styles.features}>{features.map(({title,text,icon: Icon})=><article key={title}><h3><Icon size={26} aria-hidden="true"/>{title}</h3><p>{text}</p></article>)}</div></div></div></section>
    <section className={styles.dark} aria-labelledby="exploration-title"><div className={`${styles.inner} ${styles.exploration}`}><div className={styles.world}><Art image="nuevo-mundo"/><div><h2 id="exploration-title">Imagina el mundo. Probemos cómo se juega.</h2><p>Aventura en islas flotantes · Ilustración de un posible juego, no publicado.</p></div></div><div className={styles.gallery}><Art image="nuevo-cristal"/><Art image="nuevo-salto"/><Art image="nuevo-ruinas"/></div></div></section>
    <section className={styles.cream} aria-labelledby="referencias-title"><div className={styles.inner}><h2 id="referencias-title">Videojuegos del equipo</h2><p className={styles.disclosure}>{references.lead}</p><div className={styles.two}>{projects.map(project=><article className={styles.project} key={project.id}><Image src={project.image} alt={`Imagen real del proyecto ${project.title}.`} width={640} height={360} sizes="(max-width: 760px) 92vw, 480px"/><div><span className={styles.badge}>Proyecto personal</span><p>{projectEvidenceLabel(project)}</p>{project.imageLabel && <p>{project.imageLabel}</p>}<h3>{project.title}</h3><p>{project.id==='equipo-atherium-3d-game'?'Ambientación medieval · Unity y C#':'Combate 3D · Unity y C#'}</p><div className={styles.actions}><Link href={caseHref(project.title) ?? `/proyectos#${project.id}`}>Ver proyecto <ArrowRight size={16} aria-hidden="true"/></Link>{project.projectUrl && <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">Visitar {project.title}</a>}</div></div></article>)}</div></div></section>
    <aside className={styles.scope}><div className={styles.inner}><strong>Definimos plataforma, recursos y alcance antes de desarrollar.</strong><p>Arte o música original, licencias y preparación para tiendas se evalúan en la propuesta.</p><p>{category.scopeFeatures?.note}</p><p data-plans-link="">¿Buscas un plan? <Link href="/planes">Ver planes</Link></p></div></aside>
    <div className={`${styles.inner} ${styles.bottom}`}><section aria-labelledby="process-title"><h2 id="process-title">Primero la mecánica. Después el mundo.</h2><ol className={styles.steps}>{steps.map(([title,text],i)=><li key={title}><span className={styles.number}>0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <section className={styles.faq} aria-labelledby="preguntas-servicio-title"><h2 id="preguntas-servicio-title">Preguntas frecuentes</h2>{faq.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/></section></div>
    <section className={`${styles.dark} ${styles.closing}`} data-service-closing="" aria-labelledby="quote-title"><div className={styles.inner}><h2 id="quote-title">Definamos el alcance de tu juego.</h2><p>Cuéntanos el género, la plataforma y la mecánica que imaginas.</p><p className={styles.criteria}>{category.cta.text}</p><div className={styles.actions}><Link className={styles.primary} href={contact}>Cotizar mi videojuego <ArrowRight size={18} aria-hidden="true"/></Link><a className={styles.secondary} href={whatsAppMessageUrl(category.cta.whatsapp!)} target="_blank" rel="noopener noreferrer">Hablemos por WhatsApp</a></div><p className={styles.tagline}>Desarrollo de videojuegos · Prototipos · Experiencias interactivas</p></div></section>
  </div>;
}
