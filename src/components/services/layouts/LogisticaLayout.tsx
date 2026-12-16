import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight, Box, Building2, Camera, ChartColumn, ChevronRight, ClipboardCheck, CodeXml, ExternalLink, FlaskConical, History,
  Info, Layers, MapPin, MapPinned, MessageCircle, Search, Settings, Truck, UsersRound, Wrench, type LucideIcon,
} from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { serviceCategory } from '@/data/serviceCategories';
import { FEATURED_PROJECTS } from '@/data/content';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './LogisticaLayout.module.css';

// Page-only copy from `logistica actualizada.png` (odd/tasks/logistica-service.md S2-S3).
// Not `category.hero`: that object keeps feeding the /servicios card, so this headline never leaks into shared consumers.
const pageHero = {
  badge: 'SOFTWARE PARA OPERACIONES',
  title: 'Tu equipo en movimiento.',
  highlight: 'Tu operación, conectada.',
  lead: 'Coordina tareas, visitas y rutas desde una herramienta adaptada a tu forma de trabajar.',
  cta: 'Cotizar mi solución logística',
  secondary: { label: 'Explorar funciones', href: '#funciones' },
} satisfies ServiceCategory['hero'];

// Each derived export (S5) with its alt, intrinsic size and responsive size; a misspelt key fails `tsc`.
// The panels and photos are generated illustrations, so their alts say so; art-only text (codes, times, names, statuses)
// stays out of the DOM (S4). Empty alts: the phone overlay repeats the board's idea and each tile sits beside its label.
const ART = {
  hero: { alt: 'Vista conceptual: portátil con un mapa de rutas y una lista de tareas, junto a un celular con el detalle de una visita, en un almacén.', width: 1536, height: 1024, sizes: '(max-width: 900px) 92vw, 720px' },
  tareas: { alt: 'Vista conceptual: lista de tareas asignadas con su responsable, prioridad y estado.', width: 1536, height: 1024, sizes: '(max-width: 600px) 92vw, (max-width: 900px) 46vw, 420px' },
  rutas: { alt: 'Vista conceptual: mapa con dos rutas de visitas y sus paradas numeradas.', width: 1000, height: 914, sizes: '(max-width: 600px) 92vw, (max-width: 900px) 46vw, 420px' },
  evidencia: { alt: 'Vista conceptual: celular con la foto de una entrega registrada como evidencia al cerrar la tarea.', width: 1536, height: 1024, sizes: '(max-width: 600px) 92vw, (max-width: 900px) 46vw, 420px' },
  equipo: { alt: 'Vista conceptual: integrante de un equipo de campo consulta su celular junto a una furgoneta de reparto.', width: 1536, height: 1024, sizes: '(max-width: 900px) 92vw, 460px' },
  tablero: { alt: 'Vista conceptual: tablero de tareas por columnas de estado, con el responsable y la prioridad de cada tarea.', width: 1536, height: 1024, sizes: '(max-width: 900px) 92vw, 1000px' },
  movil: { alt: '', width: 444, height: 908, sizes: '(max-width: 600px) 30vw, 220px' },
  carga: { alt: 'Vista conceptual: tableta con una vista en tres dimensiones de cajas y palés distribuidos dentro de un contenedor.', width: 1536, height: 1024, sizes: '(max-width: 900px) 92vw, 560px' },
  entregas: { alt: '', width: 652, height: 196, sizes: '(max-width: 900px) 46vw, 300px' },
  visitas: { alt: '', width: 648, height: 196, sizes: '(max-width: 900px) 46vw, 300px' },
  mantenimiento: { alt: '', width: 652, height: 196, sizes: '(max-width: 900px) 46vw, 300px' },
  activos: { alt: '', width: 648, height: 196, sizes: '(max-width: 900px) 46vw, 300px' },
} as const;
type ArtKey = keyof typeof ART;

function Art({ image, className, priority = false }: { image: ArtKey; className?: string; priority?: boolean }) {
  const { alt, width, height, sizes } = ART[image];
  return (
    <Image
      src={`/images/services/logistica/${image}.webp`}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}

type Card = { title: string; text: string; icon: LucideIcon };

const clarity: (Card & { image: ArtKey })[] = [
  { title: 'Tareas claras', text: 'Define, asigna y prioriza el trabajo de tu equipo en un solo lugar.', icon: ClipboardCheck, image: 'tareas' },
  { title: 'Rutas y visitas visibles', text: 'Consulta en el mapa las rutas, visitas y puntos de trabajo asignados.', icon: MapPin, image: 'rutas' },
  { title: 'Cierres con evidencia', text: 'Registra fotos, notas o firmas para cerrar cada tarea con respaldo.', icon: Camera, image: 'evidencia' },
];

// Mockup wording kept verbatim (S4): "ubicación de la tarea" differs from the data's "posición del personal" and is reported.
const functions: Card[] = [
  { title: 'Asignación y prioridades', text: 'Organiza el trabajo y destaca lo más urgente.', icon: Layers },
  { title: 'Rutas y visitas', text: 'Gestiona recorridos, visitas y puntos de atención.', icon: MapPin },
  { title: 'Propiedades y equipos', text: 'Administra sedes, activos o equipos relacionados.', icon: Box },
  { title: 'Estados y historial', text: 'Da seguimiento al avance y consulta el registro de cada tarea.', icon: History },
  { title: 'Ubicación opcional', text: 'Permite registrar la ubicación de la tarea según el alcance.', icon: MapPinned },
  { title: 'Evidencias y reportes', text: 'Captura fotos, notas o firmas y consulta reportes de la operación.', icon: Camera },
];

const flow: Card[] = [
  { title: 'Asignar', text: 'Define la tarea y su prioridad.', icon: ClipboardCheck },
  { title: 'Realizar', text: 'El equipo atiende la tarea en campo.', icon: Wrench },
  { title: 'Registrar', text: 'Captura evidencias y el avance.', icon: Camera },
  { title: 'Consultar', text: 'Revisa el estado y consulta el historial.', icon: ChartColumn },
];

const operations: { label: string; icon: LucideIcon; image: ArtKey }[] = [
  { label: 'Entregas', icon: Box, image: 'entregas' },
  { label: 'Visitas técnicas', icon: Wrench, image: 'visitas' },
  { label: 'Mantenimiento', icon: Settings, image: 'mantenimiento' },
  { label: 'Gestión de activos', icon: Layers, image: 'activos' },
];

// "en un entorno real" goes beyond the data process wording and is kept verbatim (S4, reported).
const steps: Card[] = [
  { title: 'Conocemos tu operación', text: 'Analizamos tus procesos, tareas y necesidades.', icon: Search },
  { title: 'Definimos roles y zonas', text: 'Configuramos usuarios, ubicación de la tarea y áreas de trabajo.', icon: UsersRound },
  { title: 'Desarrollamos', text: 'Adaptamos la solución a tu operación.', icon: CodeXml },
  { title: 'Probamos con tu equipo', text: 'Validamos el uso en un entorno real antes de ponerla en marcha.', icon: FlaskConical },
];

// Related-system icons as in the mockup; any other related slug falls back to the building icon.
const RELATED_ICONS: Record<string, LucideIcon> = { 'sistemas-de-gestion': Layers, automatizacion: Settings, 'datos-y-analitica': ChartColumn };

// Visible mockup question → existing data question whose answer is reused verbatim (the cotización item stays in data only).
const FAQ_SOURCES = [
  ['¿Puede registrar ubicación?', '¿La herramienta puede registrar la ubicación del personal?'],
  ['¿Se pueden adjuntar fotos o firmas?', '¿Mi equipo puede adjuntar fotos o firmas al terminar un servicio?'],
  ['¿Sirve para diferentes operaciones?', '¿Sirve para distintos tipos de operación?'],
] as const;

/** Fails the render (and so the static build) when a source answer disappears, instead of silently shrinking the FAQ. */
function faqItems(category: ServiceCategory) {
  return FAQ_SOURCES.map(([question, source]) => {
    const answer = category.faq?.items.find(item => item.question === source)?.answer;
    if (!answer) throw new Error(`LogisticaLayout: no FAQ answer for "${source}" in ${category.slug}`);
    return { question, answer };
  });
}

/** The personal-project card always shows its data disclosure; a missing project or disclosure fails the build. */
function referenceOf(category: ServiceCategory) {
  const project = FEATURED_PROJECTS.find(item => item.id === category.references?.projectIds[0]);
  const disclosure = category.references?.lead;
  if (!project || !disclosure) throw new Error(`LogisticaLayout: referenced project or disclosure missing for ${category.slug}`);
  return { project, disclosure };
}

function CardHead({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className={styles.cardHead}>
      <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
      <h3>{title}</h3>
    </div>
  );
}

export function LogisticaLayout({ category }: { category: ServiceCategory }) {
  const { cta } = category;
  const contact = enquiryHref({ servicio: category.slug });
  const faq = faqItems(category);
  const { project, disclosure } = referenceOf(category);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <div className={styles.root}>
      <header className={`${styles.dark} ${styles.hero}`}>
        <div className={`${styles.inner} ${styles.heroGrid}`}>
          <div>
            <nav aria-label="Ruta de navegación" className={styles.crumbs}>
              <Link href="/">Inicio</Link><span aria-hidden="true">/</span>
              <Link href="/servicios">Servicios</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{category.label}</span>
            </nav>
            <p className={styles.eyebrow}>{pageHero.badge}</p>
            <h1>{pageHero.title} <span>{pageHero.highlight}</span></h1>
            <p className={styles.lead}>{pageHero.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={contact}><Truck size={18} aria-hidden="true" /> {pageHero.cta}</Link>
              <a className={styles.secondary} href={pageHero.secondary.href}>{pageHero.secondary.label}</a>
            </div>
          </div>
          <figure className={styles.heroArt}>
            <Art image="hero" priority />
            <figcaption>Interfaz ilustrativa · Datos de ejemplo</figcaption>
          </figure>
        </div>
      </header>

      <section className={styles.cream} aria-labelledby="saber-title">
        <div className={styles.inner}>
          <h2 id="saber-title">Saber qué se asignó, a quién y en qué estado.</h2>
          <div className={styles.three}>
            {clarity.map(({ title, text, icon, image }) => (
              <article className={styles.clarity} key={title}>
                <Art image={image} className={styles.cardArt} />
                <div className={styles.clarityBody}>
                  <CardHead icon={icon} title={title} />
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="funciones" className={styles.dark} aria-labelledby="funciones-title">
        <div className={`${styles.inner} ${styles.functions}`}>
          <div>
            <h2 id="funciones-title">Lo que tu operación necesita coordinar.</h2>
            <div className={styles.functionGrid}>
              {functions.map(({ title, text, icon }) => (
                <article className={styles.function} key={title}>
                  <CardHead icon={icon} title={title} />
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className={styles.notes}>
              <p className={styles.note}><Info size={16} aria-hidden="true" /> Ubicación y evidencias según alcance. Mapas y almacenamiento pueden tener costos de terceros.</p>
              <p data-plans-link="" className={styles.plans}>¿Buscas un plan? <Link href="/planes">Ver planes</Link></p>
            </div>
          </div>
          <Art image="equipo" className={styles.photo} />
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="flujo-title">
        <div className={styles.inner}>
          <div className={styles.flowHead}>
            <h2 id="flujo-title">Del trabajo asignado al cierre de la tarea.</h2>
            <ol className={styles.flow}>
              {flow.map(({ title, text, icon: Icon }, index) => (
                <li key={title}>
                  <span className={styles.icon}><Icon size={20} aria-hidden="true" /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  {index < flow.length - 1 && <ChevronRight className={styles.chevron} size={18} aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </div>
          {/* S3: the task board with the delivery-evidence phone overlaid on its right edge, as composed in the mockup. */}
          <div className={styles.board}>
            <Art image="tablero" className={styles.boardArt} />
            <Art image="movil" className={styles.phone} />
          </div>
        </div>
      </section>

      <section className={styles.mint} aria-labelledby="carga-title">
        <div className={`${styles.inner} ${styles.carga}`}>
          <figure className={styles.cargaArt}>
            <Art image="carga" />
            <figcaption>Visualización conceptual</figcaption>
          </figure>
          <div>
            <h2 id="carga-title">También podemos ayudarte a organizar la carga.</h2>
            {/* Personal project of a team member (data references); the data disclosure stays visible under the mockup line. */}
            <section className={styles.project} aria-labelledby="references-title">
              <div className={styles.projectHead}>
                <span className={styles.icon}><CodeXml size={20} aria-hidden="true" /></span>
                <h2 id="references-title">{project.title}</h2>
                <span className={styles.badge}>Proyecto personal del equipo</span>
              </div>
              <p>Proyecto de Ronaldo Delgado Correa para explorar la distribución de cajas y palés.</p>
              <p data-references-note="" className={styles.disclosure}>{disclosure}</p>
              <Link className={styles.projectLink} href={`/proyectos#${project.id}`}><ExternalLink size={18} aria-hidden="true" /> Conocer el proyecto</Link>
            </section>
          </div>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="operaciones-title">
        <div className={`${styles.inner} ${styles.operations}`}>
          <h2 id="operaciones-title">Diseñado para tu tipo de operación.</h2>
          <ul className={styles.tiles}>
            {operations.map(({ label, icon: Icon, image }) => (
              <li className={styles.tile} key={label}>
                <Art image={image} />
                <span className={styles.tileLabel}><Icon size={18} aria-hidden="true" />{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="process-title">
        <div className={`${styles.inner} ${styles.process}`}>
          <h2 id="process-title">Primero entendemos cómo trabaja tu equipo.</h2>
          <ol className={styles.steps}>
            {steps.map(({ title, text }, index) => (
              <li key={title}>
                <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                {index < steps.length - 1 && <ChevronRight className={styles.chevron} size={18} aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="preguntas-servicio-title">
        <div className={`${styles.inner} ${styles.faq}`}>
          <div>
            <h2 id="preguntas-servicio-title">Preguntas frecuentes</h2>
            {faq.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
          {category.related && (
            <section className={styles.related} aria-labelledby="relacionados-title">
              <h2 id="relacionados-title">Sistemas relacionados</h2>
              <p>Conoce otras soluciones que pueden complementar tu operación.</p>
              <div className={styles.relatedLinks}>
                {category.related.slugs.map(slug => {
                  const Icon = RELATED_ICONS[slug] ?? Building2;
                  return (
                    <Link key={slug} className={styles.relatedLink} href={`/servicios/${slug}`}>
                      <Icon size={20} aria-hidden="true" />
                      <span>{serviceCategory(slug)?.label}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        </div>
      </section>

      <section className={`${styles.dark} ${styles.closing}`} aria-labelledby="quote-title" data-service-closing="">
        <div className={`${styles.inner} ${styles.closingInner}`}>
          <div>
            <h2 id="quote-title">{cta.title}</h2>
            <p>Cuéntanos tus procesos, usuarios y zonas de trabajo.</p>
          </div>
          <div className={styles.actions}>
            <Link className={styles.primary} href={contact}><Truck size={18} aria-hidden="true" /> {cta.button}</Link>
            {cta.whatsapp && (
              <a className={styles.secondary} href={whatsAppMessageUrl(cta.whatsapp)} rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> WhatsApp
              </a>
            )}
          </div>
          <p className={styles.tagline}>Software a medida para operaciones reales.</p>
        </div>
      </section>
    </div>
  );
}
