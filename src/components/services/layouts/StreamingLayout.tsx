import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Radio, CalendarDays, Smartphone, CirclePlay, Layers, Settings, Users, Link2 } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { FEATURED_PROJECTS } from '@/data/content';
import { caseHref } from '@/data/cases';
import { projectEvidenceLabel } from '@/lib/projectEvidence';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './StreamingLayout.module.css';

// Page-only presentation: shared service cards and commercial data remain unchanged.
const pageHero = {
  badge: 'AUDIO Y VIDEO EN TU PROPIA WEB.', title: 'Tu contenido merece', highlight: 'un lugar propio.',
  lead: 'Integramos tu señal o desarrollamos una plataforma para disfrutar audio y video, en vivo o bajo demanda.',
  cta: 'Cotizar mi proyecto', secondary: { label: 'Explorar opciones', href: '#opciones' },
} satisfies ServiceCategory['hero'];
const ART = {
  hero: { alt: 'Vista conceptual: ONDA en un portátil y un celular, con audio y video de ejemplo.', width: 1536, height: 1024 },
  programacion: { alt: 'Vista conceptual: programación de ONDA por días.', width: 1536, height: 1024 },
  senal: { alt: 'Vista conceptual: reproductor ilustrativo junto a un locutor.', width: 1536, height: 1024 },
  estudio: { alt: 'Imagen ilustrativa: conversación en un estudio junto a pantallas de ONDA.', width: 1536, height: 1024 },
  portal: { alt: 'Vista conceptual: directorio y episodios de una plataforma de contenido.', width: 1536, height: 1024 },
  movil: { alt: 'Vista conceptual: podcast en un celular junto a unos auriculares.', width: 1536, height: 1024 },
  integrado: { alt: 'Interfaz ilustrativa de una web con reproductor integrado.', width: 612, height: 340 },
  personalizada: { alt: 'Interfaz ilustrativa de una plataforma personalizada.', width: 660, height: 340 },
} as const;
type ArtKey = keyof typeof ART;
function Art({ image, priority = false }: { image: ArtKey; priority?: boolean }) {
  return <Image src={`/images/services/streaming/${image}.webp`} {...ART[image]} sizes="(max-width: 700px) 92vw, (max-width: 1000px) 46vw, 640px" priority={priority} />;
}
const benefits = [
  { title: 'Tu señal, a la vista', text: 'Un reproductor claro y atractivo para transmitir tu audio o video en tu propia web.', image: 'senal', icon: Radio },
  { title: 'Programación organizada', text: 'Presenta tu programación por días, con secciones y contenidos destacados.', image: 'programacion', icon: CalendarDays },
  { title: 'Experiencia móvil', text: 'Tu contenido se disfruta también en celulares, con una interfaz cómoda y moderna.', image: 'movil', icon: Smartphone },
] as const;
const options = [
  { title: 'Web con reproductor integrado', text: 'Tu señal actual, programación y contacto en una web propia.', note: 'La transmisión sigue a cargo de tu proveedor.', image: 'integrado' },
  { title: 'Plataforma personalizada', text: 'Directorio, episodios, usuarios y accesos según tu proyecto.', note: 'Requiere desarrollo e infraestructura adicional.', image: 'personalizada' },
] as const;
const features = [
  { title: 'Reproductor adaptable', text: 'Audio y video en vivo o bajo demanda, en tu propia web.', icon: CirclePlay },
  { title: 'Directorio y programación', text: 'Organiza tus contenidos por categorías, días y horarios.', icon: CalendarDays },
  { title: 'Contenido bajo demanda', text: 'Publica episodios, programas y videos para ver o escuchar cuando se quiera.', icon: Layers },
  { title: 'Panel de administración', text: 'Administra contenidos, programación y secciones de forma sencilla.', icon: Settings },
  { title: 'Usuarios y accesos', text: 'Gestiona usuarios, accesos y permisos según tu proyecto.', icon: Users },
  { title: 'Integraciones', text: 'Conecta tu plataforma con servicios compatibles según tus necesidades.', icon: Link2 },
];
const steps = [
  ['Fuente y objetivos', 'Conocemos tu señal, tu contenido y lo que quieres lograr.'],
  ['Experiencia', 'Definimos la estructura, secciones y tipo de reproducción.'],
  ['Desarrollo e integración', 'Implementamos la solución y conectamos los servicios necesarios.'],
  ['Pruebas de reproducción', 'Validamos la transmisión, el contenido y la experiencia de uso.'],
];
const FAQ_SOURCES = [
  ['¿Puedo usar mi proveedor actual?', '¿Puedo usar el servicio de transmisión que ya tengo?'],
  ['¿Puedo reservar contenido para usuarios registrados?', '¿Pueden limitar el contenido a usuarios registrados?'],
  ['¿Qué costos externos debo considerar?', '¿Qué costos externos debo tener en cuenta?'],
] as const;

export function StreamingLayout({ category }: { category: ServiceCategory }) {
  const contact = enquiryHref({ servicio: category.slug });
  const faq = FAQ_SOURCES.map(([question, source]) => {
    const answer = category.faq?.items.find(item => item.question === source)?.answer;
    if (!answer) throw new Error(`StreamingLayout: no FAQ answer for "${source}"`);
    return { question, answer };
  });
  const references = category.references;
  if (!references?.lead || !references.projectIds.includes('equipo-emisoras-latinas') || !references.projectIds.includes('equipo-radio-navidad')) throw new Error('StreamingLayout: missing projects or personal-project disclosure');
  const projects = references.projectIds.map(id => {
    const project = FEATURED_PROJECTS.find(item => item.id === id);
    if (!project || projectEvidenceLabel(project) !== 'Proyecto personal del equipo' || !references.summaries?.[id]) throw new Error(`StreamingLayout: missing personal project ${id}`);
    return project;
  });
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };
  return <div className={styles.root}>
    <header className={`${styles.dark} ${styles.hero}`} aria-labelledby="streaming-title">
      <div className={`${styles.inner} ${styles.heroGrid}`}>
        <div><nav className={styles.crumbs} aria-label="Ruta de navegación"><Link href="/">Inicio</Link><span>/</span><Link href="/servicios">Servicios</Link><span>/</span><span aria-current="page">Streaming</span></nav>
          <p className={styles.eyebrow}>{pageHero.badge}</p><h1 id="streaming-title">{pageHero.title} <span>{pageHero.highlight}</span></h1><p className={styles.lead}>{pageHero.lead}</p>
          <div className={styles.actions}><Link className={styles.primary} href={contact}>{pageHero.cta}<ArrowRight size={18} aria-hidden="true" /></Link><a className={styles.secondary} href={pageHero.secondary.href}>{pageHero.secondary.label}</a></div>
        </div><figure><Art image="hero" priority /><figcaption>Interfaz ilustrativa · Contenido de ejemplo</figcaption></figure>
      </div>
    </header>
    <section className={styles.cream} aria-labelledby="facil-title"><div className={styles.inner}><h2 id="facil-title">Fácil de encontrar. Cómodo de reproducir.</h2><div className={styles.three}>{benefits.map(({title,text,image,icon: Icon})=><article key={title}><Art image={image}/><h3><Icon size={20} aria-hidden="true"/>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section id="opciones" className={styles.dark} aria-labelledby="opciones-title"><div className={`${styles.inner} ${styles.options}`}><h2 id="opciones-title">Dos caminos para llevar tu contenido a la web.</h2>{options.map(({title,text,note,image})=><article className={styles.option} key={title}><Art image={image}/><div><h3>{title}</h3><p>{text}</p><p className={styles.note}>{note}</p></div></article>)}</div></section>
    <section id="vista-conceptual" className={styles.cream} aria-labelledby="experiencia-title"><div className={styles.inner}><h2 id="experiencia-title">Una experiencia completa alrededor de tu contenido.</h2><div className={styles.experience}><figure><Art image="portal"/><figcaption>Ejemplo conceptual de plataforma</figcaption></figure><div className={styles.features}>{features.map(({title,text,icon: Icon})=><article key={title}><h3><Icon size={24} aria-hidden="true"/>{title}</h3><p>{text}</p></article>)}</div></div></div></section>
    <section className={styles.dark} aria-labelledby="estudio-title"><div className={`${styles.inner} ${styles.studio}`}><div><h2 id="estudio-title">Del estudio a la pantalla de tu audiencia.</h2><p>Integramos servicios compatibles con tu señal, tu contenido y tu alcance.</p></div><Art image="estudio"/></div></section>
    <section className={styles.mint} aria-labelledby="alcances-title"><div className={styles.inner}><h2 id="alcances-title">La plataforma y la transmisión tienen alcances distintos.</h2><p>Definimos qué desarrollamos y qué servicios externos necesita tu proyecto.</p><ul className={styles.pills}>{['Alojamiento','Ancho de banda','Proveedor de transmisión'].map(text=><li key={text}>{text}</li>)}</ul><p>Costos externos y derechos de contenido se revisan en la propuesta.</p><p data-plans-link="" className={styles.plans}>¿Buscas un plan? <Link href="/planes">Ver planes</Link></p></div></section>
    <section id="referencias" className={styles.cream} aria-labelledby="referencias-title"><div className={styles.inner}><h2 id="referencias-title">{references.title}</h2><p className={styles.disclosure}>{references.lead}</p><div className={styles.two}>{projects.map(project=><article className={styles.project} key={project.id}><Image src={project.image} alt={`Imagen del proyecto ${project.title}.`} width={640} height={360} sizes="(max-width: 700px) 92vw, 460px"/><div><span className={styles.badge}>Proyecto personal</span><p>{projectEvidenceLabel(project)}</p><h3>{project.title}</h3>{project.id==='equipo-radio-navidad' && <p className={styles.note}>Experiencia del equipo: Radio Navidad</p>}<p>{project.id==='equipo-radio-navidad' ? 'Radio web con reproducción en vivo y administración visual.' : references.summaries?.[project.id]}</p><div className={styles.actions}><Link href={caseHref(project.title) ?? `/proyectos#${project.id}`}>Ver proyecto <ArrowRight size={16} aria-hidden="true"/></Link>{project.projectUrl && <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">Visitar {project.title}</a>}</div></div></article>)}</div></div></section>
    <section id="proceso" className={styles.cream} aria-labelledby="proceso-title"><div className={styles.inner}><h2 id="proceso-title">Primero revisamos tu señal y tus objetivos.</h2><ol className={styles.steps}>{steps.map(([title,text],i)=><li key={title}><span className={styles.number}>0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></div></section>
    <div className={`${styles.cream} ${styles.inner} ${styles.two}`}><section className={styles.faq} aria-labelledby="preguntas-servicio-title"><h2 id="preguntas-servicio-title">Preguntas frecuentes</h2>{faq.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/></section><section className={styles.related} aria-labelledby="relacionados-title"><h2 id="relacionados-title">Enlaces relacionados</h2><Link href="/servicios/sitios-web"><h3>Webs corporativas</h3><p>Sitios a la medida para proyectos y organizaciones.</p></Link><Link href="/servicios/infraestructura"><h3>Infraestructura</h3><p>Alojamiento, dominio y servicios compatibles para tu proyecto.</p></Link></section></div>
    <section className={`${styles.dark} ${styles.closing}`} aria-labelledby="cotizar-title" data-service-closing=""><div className={styles.inner}><h2 id="cotizar-title">Demos una plataforma a tu contenido.</h2><p>Cuéntanos qué transmites y cómo quieres compartirlo.</p><p className={styles.note}>{category.cta.text}</p><div className={styles.actions}><Link className={styles.primary} href={contact}>{category.cta.button}<ArrowRight size={18} aria-hidden="true"/></Link>{category.cta.whatsapp && <a className={styles.secondary} href={whatsAppMessageUrl(category.cta.whatsapp)} rel="noopener noreferrer">WhatsApp</a>}</div><p className={styles.tagline}>Desarrollo web · Plataformas de contenido · Streaming</p></div></section>
  </div>;
}
