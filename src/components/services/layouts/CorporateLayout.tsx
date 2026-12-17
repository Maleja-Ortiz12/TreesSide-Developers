import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight, Building2, ExternalLink, FileText, Globe, Image as PictureIcon, Info, Layers, Mail, MessageCircle, Monitor, Palette,
  Pencil, Settings, Share2, ShoppingCart, Trophy, UserRound, UsersRound, type LucideIcon,
} from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { FEATURED_PROJECTS } from '@/data/content';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './CorporateLayout.module.css';

// Page-only copy from `corporativos actualizado.png` (odd/tasks/corporativos-service.md S2-S3).
// Not `category.hero`: that object keeps feeding the /servicios card, so this headline never leaks into shared consumers.
const pageHero = {
  badge: 'WEBS CORPORATIVAS E INSTITUCIONALES',
  title: 'Que tu web explique lo que haces.',
  highlight: 'Y dé ganas de conocerte.',
  lead: 'Diseñamos sitios que presentan tu organización, ordenan tus servicios y facilitan el contacto.',
  cta: 'Solicitar propuesta',
  secondary: { label: 'Explorar ejemplos', href: '#ejemplos' },
} satisfies ServiceCategory['hero'];

// Each use of a derived export (S5) with its file, alt, intrinsic size and responsive size; a misspelt key fails `tsc`.
// HABITA, RAÍCES and ANA ESTUDIO are illustrative designs, not clients (S4): alts say "Vista conceptual", never repeat
// art-only text, and the pictured forms are declared non-functional.
const ART = {
  hero: { file: 'hero', alt: 'Vista conceptual: portátil, celular y tableta con sitios de ejemplo de un estudio de arquitectura y de una fundación comunitaria.', width: 1536, height: 1024, sizes: '(max-width: 900px) 92vw, 640px' },
  queHaces: { file: 'que-haces', alt: 'Vista conceptual: página de servicios de un sitio de ejemplo.', width: 884, height: 352, sizes: '(max-width: 900px) 92vw, 320px' },
  porQue: { file: 'por-que', alt: 'Vista conceptual: tarjeta de un proyecto de vivienda en un sitio de ejemplo.', width: 884, height: 392, sizes: '(max-width: 900px) 92vw, 320px' },
  contactarte: { file: 'contactarte', alt: 'Vista conceptual: contacto con campos y acceso a WhatsApp; no es un formulario funcional.', width: 912, height: 392, sizes: '(max-width: 900px) 92vw, 320px' },
  corporativas: { file: 'habita', alt: 'Vista conceptual: sitio de ejemplo de un estudio de arquitectura con su portada y sus servicios.', width: 1536, height: 1024, sizes: '(max-width: 900px) 92vw, 420px' },
  institucionales: { file: 'raices', alt: 'Vista conceptual: sitio de ejemplo de una fundación comunitaria con sus programas.', width: 1536, height: 1024, sizes: '(max-width: 900px) 92vw, 420px' },
  portafolios: { file: 'ana', alt: 'Vista conceptual: portafolio de ejemplo de un estudio de diseño gráfico.', width: 1536, height: 1024, sizes: '(max-width: 900px) 92vw, 420px' },
  secciones: { file: 'habita', alt: 'Vista conceptual: sitio de ejemplo organizado en portada y servicios.', width: 1536, height: 1024, sizes: '(max-width: 900px) 92vw, 560px' },
  contacto: { file: 'contacto', alt: 'Vista conceptual: página de contacto de ejemplo con acceso a WhatsApp; el formulario no es funcional.', width: 1536, height: 1024, sizes: '(max-width: 900px) 46vw, 240px' },
  pantallas: { file: 'pantallas', alt: 'Vista conceptual: el mismo sitio de ejemplo en computador, tableta y celular.', width: 1536, height: 1024, sizes: '(max-width: 900px) 92vw, 640px' },
} as const;
type ArtKey = keyof typeof ART;

function Art({ image, className, priority = false }: { image: ArtKey; className?: string; priority?: boolean }) {
  const { file, alt, width, height, sizes } = ART[image];
  return (
    <Image
      src={`/images/services/sitios-web/${file}.webp`}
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
  { title: 'Qué haces', text: 'Presenta de forma clara tu propósito, servicios y áreas de trabajo.', icon: Layers, image: 'queHaces' },
  { title: 'Por qué elegirte', text: 'Muestra tu experiencia, proyectos y lo que te hace diferente.', icon: Trophy, image: 'porQue' },
  { title: 'Cómo contactarte', text: 'Facilita el contacto con formularios claros y un acceso directo por WhatsApp.', icon: MessageCircle, image: 'contactarte' },
];

const organizations: (Card & { image: ArtKey })[] = [
  { title: 'Corporativas', text: 'Ideales para estudios, empresas y organizaciones que presentan sus servicios y proyectos.', icon: Building2, image: 'corporativas' },
  { title: 'Institucionales', text: 'Pensadas para fundaciones, asociaciones y proyectos de impacto social.', icon: UsersRound, image: 'institucionales' },
  { title: 'Portafolios', text: 'Una vitrina profesional para mostrar tu trabajo, proyectos y estilo.', icon: Palette, image: 'portafolios' },
];

const sections: Card[] = [
  { title: 'Presentación', text: 'Quién eres, cuál es tu propósito y qué te define.', icon: UserRound },
  { title: 'Servicios', text: 'Las soluciones que ofreces, explicadas de forma simple y ordenada.', icon: Layers },
  { title: 'Proyectos o portafolio', text: 'Trabajos, casos o iniciativas que muestran tu experiencia.', icon: PictureIcon },
  { title: 'Formularios y contacto', text: 'Canales directos y fáciles para que te escriban.', icon: Mail },
  { title: 'Contenido administrable', text: 'Actualiza textos, imágenes y secciones clave, según el alcance.', icon: Pencil },
  { title: 'Diseño adaptable', text: 'Una experiencia consistente y cómoda en computador, tablet y celular.', icon: Monitor },
];

const scope: { label: string; icon: LucideIcon }[] = [
  { label: 'Contenido', icon: FileText },
  { label: 'Dominio y alojamiento', icon: Globe },
  { label: 'Mantenimiento', icon: Settings },
];

const steps = [
  { title: 'Objetivos', text: 'Definimos qué quieres comunicar y a quién.' },
  { title: 'Estructura', text: 'Organizamos la información y las secciones.' },
  { title: 'Diseño y desarrollo', text: 'Damos vida a tu sitio con un diseño a la medida.' },
  { title: 'Publicación', text: 'Ponemos tu sitio en línea y te acompañamos en la entrega.' },
];

// Real projects (S3): mockup summary per project; only delivered features, never reservations/panel/payments/inventory.
const PROJECT_SUMMARIES: Record<string, string> = {
  'equipo-bendita-gracia': 'Catálogo de velas artesanales y pedidos personalizados por WhatsApp.',
  'equipo-la-lupe': 'Presentación del restaurante, menú y contacto por WhatsApp.',
};
const DISCLOSURE = 'Te mostramos solo las funciones que se entregaron.';

// Mockup labels for the existing related destinations; a related slug without a label fails the build.
const RELATED: Record<string, { label: string; icon: LucideIcon }> = {
  ecommerce: { label: 'E-commerce', icon: ShoppingCart },
  'redes-sociales': { label: 'Redes sociales y marca', icon: Share2 },
};

// Visible mockup question → existing data question whose answer is reused verbatim (items 0, 1 and 3).
const FAQ_SOURCES = [
  ['¿Qué materiales necesito?', '¿Qué materiales necesito para empezar mi sitio web?'],
  ['¿Podré actualizar el contenido?', '¿Podré actualizar el contenido del sitio por mi cuenta?'],
  ['¿Puede estar en varios idiomas?', '¿El sitio puede estar en varios idiomas?'],
] as const;
// Source accessibility caveat kept visible (S4: no certification promise).
const ACCESSIBILITY_SOURCE = '¿El sitio cumple normas de accesibilidad?';

/** Exact source answer lookup; a missing or blank answer fails the render (and so the static build). */
function sourceAnswer(category: ServiceCategory, question: string) {
  const answer = category.faq?.items.find(item => item.question === question)?.answer;
  if (!answer?.trim()) throw new Error(`CorporateLayout: no FAQ answer for "${question}" in ${category.slug}`);
  return answer;
}

/** Real catalogue projects with the source disclosure; a missing project, link or disclosure fails the build. */
function referencesOf(category: ServiceCategory) {
  const disclosure = category.references?.lead;
  if (!disclosure?.includes(DISCLOSURE)) throw new Error(`CorporateLayout: references disclosure missing for ${category.slug}`);
  const projects = (category.references?.projectIds ?? []).map(id => {
    const project = FEATURED_PROJECTS.find(item => item.id === id);
    const summary = PROJECT_SUMMARIES[id];
    if (!project?.projectUrl || !summary) throw new Error(`CorporateLayout: referenced project ${id} missing for ${category.slug}`);
    return { ...project, projectUrl: project.projectUrl, summary };
  });
  return { disclosure, projects };
}

function CardHead({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className={styles.cardHead}>
      <span className={styles.icon}><Icon size={20} aria-hidden="true" /></span>
      <h3>{title}</h3>
    </div>
  );
}

export function CorporateLayout({ category }: { category: ServiceCategory }) {
  const { cta } = category;
  const contact = enquiryHref({ servicio: category.slug });
  const faq = FAQ_SOURCES.map(([question, source]) => ({ question, answer: sourceAnswer(category, source) }));
  const accessibility = sourceAnswer(category, ACCESSIBILITY_SOURCE);
  const { disclosure, projects } = referencesOf(category);
  const scopeNote = category.scopeFeatures?.note;
  if (!scopeNote) throw new Error(`CorporateLayout: scope note missing for ${category.slug}`);
  const related = (category.related?.slugs ?? []).map(slug => {
    const item = RELATED[slug];
    if (!item) throw new Error(`CorporateLayout: no related label for ${slug}`);
    return { slug, ...item };
  });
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
              <span aria-current="page">Sitios web</span>
            </nav>
            <p className={styles.eyebrow}>{pageHero.badge}</p>
            <h1>{pageHero.title} <span>{pageHero.highlight}</span></h1>
            <p className={styles.lead}>{pageHero.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={contact}>{pageHero.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
              <a className={styles.secondary} href={pageHero.secondary.href}>{pageHero.secondary.label}</a>
            </div>
          </div>
          <figure className={styles.heroArt}>
            <Art image="hero" priority />
            <figcaption>Diseños ilustrativos · Contenido de ejemplo</figcaption>
          </figure>
        </div>
      </header>

      <section className={styles.cream} aria-labelledby="clara-title">
        <div className={`${styles.inner} ${styles.clarityGrid}`}>
          <h2 id="clara-title">Tu información, clara desde la primera visita.</h2>
          {clarity.map(({ title, text, icon, image }) => (
            <article className={styles.card} key={title}>
              <Art image={image} className={styles.cardArt} />
              <div className={styles.cardBody}>
                <CardHead icon={icon} title={title} />
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="ejemplos" className={styles.dark} aria-labelledby="organizacion-title">
        <div className={styles.inner}>
          <h2 id="organizacion-title">Un sitio que responde a tu tipo de organización.</h2>
          <div className={styles.three}>
            {organizations.map(({ title, text, icon, image }) => (
              <article className={styles.example} key={title}>
                <figure className={styles.exampleArt}>
                  <Art image={image} />
                  <figcaption>Ejemplos conceptuales</figcaption>
                </figure>
                <div className={styles.cardBody}>
                  <CardHead icon={icon} title={title} />
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="secciones-title">
        <div className={styles.inner}>
          <h2 id="secciones-title">Las secciones que cuentan tu historia.</h2>
          <div className={styles.sectionsGrid}>
            {/* S3: the HABITA site with its contact page as a detail; both are illustrations, not working forms. */}
            <div className={styles.browser}>
              <Art image="secciones" className={styles.browserArt} />
              <Art image="contacto" className={styles.detail} />
            </div>
            <div>
              <div className={styles.features}>
                {sections.map(({ title, text, icon }) => (
                  <article className={styles.feature} key={title}>
                    <CardHead icon={icon} title={title} />
                    <p>{text}</p>
                  </article>
                ))}
              </div>
              <p className={styles.note}><Info size={16} aria-hidden="true" /> El panel de edición se incluye cuando forma parte del alcance.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.dark} ${styles.screens}`} aria-labelledby="pantallas-title">
        <div className={`${styles.inner} ${styles.screensGrid}`}>
          <div>
            <h2 id="pantallas-title">La misma claridad, en cada pantalla.</h2>
            <p className={styles.lead}>Diseñamos para una lectura cómoda en computador, tablet y celular.</p>
            <p className={styles.caveat}>{accessibility}</p>
          </div>
          <Art image="pantallas" className={styles.screensArt} />
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="references-title">
        <div className={`${styles.inner} ${styles.projects}`}>
          <div>
            <h2 id="references-title">Sitios que puedes conocer.</h2>
            <p data-references-note="" className={styles.disclosure}>{disclosure}</p>
          </div>
          {projects.map(project => (
            <article className={styles.project} key={project.id}>
              <div className={styles.projectArt}>
                <Image src={project.image} alt={`Imagen del proyecto ${project.title}.`} width={720} height={450} sizes="(max-width: 900px) 40vw, 160px" />
              </div>
              <div>
                <h3>{project.title}</h3>
                <p data-project-summary="">{project.summary}</p>
                <span className={styles.badge}>{project.tag}</span>
                <a className={styles.projectLink} href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                  Ver proyecto <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.mint} aria-labelledby="incluye-title">
        <div className={`${styles.inner} ${styles.scope}`}>
          <h2 id="incluye-title">Definimos contigo qué incluye tu sitio.</h2>
          <ul className={styles.chips}>
            {scope.map(({ label, icon: Icon }) => <li key={label}><Icon size={18} aria-hidden="true" />{label}</li>)}
          </ul>
          <div className={styles.scopeNotes}>
            <p>Textos, fotografías, idiomas y administración se acuerdan en la propuesta.</p>
            <p data-scope-note="" className={styles.note}>{scopeNote}</p>
            <p data-plans-link="" className={styles.plans}>¿Buscas un plan? <Link href="/planes">Ver planes</Link></p>
          </div>
        </div>
      </section>

      <div className={`${styles.cream} ${styles.lower}`}>
        <div className={`${styles.inner} ${styles.lowerGrid}`}>
          <section className={styles.process} aria-labelledby="process-title">
            <h2 id="process-title">De tu mensaje a una web lista para compartir.</h2>
            <ol className={styles.steps}>
              {steps.map(({ title, text }, index) => (
                <li key={title}>
                  <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={styles.note}><Info size={16} aria-hidden="true" /> Trabajamos títulos y descripciones. Las posiciones en buscadores no se garantizan.</p>
          </section>

          <section className={styles.faq} aria-labelledby="preguntas-servicio-title">
            <h2 id="preguntas-servicio-title">Preguntas frecuentes</h2>
            {faq.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
          </section>

          <section className={styles.related} aria-labelledby="relacionados-title">
            <h2 id="relacionados-title">Relacionados:</h2>
            {related.map(({ slug, label, icon: Icon }) => (
              <Link key={slug} className={styles.relatedLink} href={`/servicios/${slug}`}>
                <Icon size={16} aria-hidden="true" />{label}<ArrowRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </section>
        </div>
      </div>

      <section className={`${styles.dark} ${styles.closing}`} aria-labelledby="quote-title" data-service-closing="">
        <div className={`${styles.inner} ${styles.closingInner}`}>
          <h2 id="quote-title">{cta.title}</h2>
          <div className={styles.closingText}>
            <p>Cuéntanos tu público, tus objetivos y los materiales que tienes.</p>
            <p className={styles.criteria}>{cta.text}</p>
          </div>
          <div className={styles.actions}>
            <Link className={styles.primary} href={contact}>{cta.button} <ArrowRight size={18} aria-hidden="true" /></Link>
            {cta.whatsapp && (
              <a className={styles.secondary} href={whatsAppMessageUrl(cta.whatsapp)} rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> WhatsApp
              </a>
            )}
          </div>
          <p className={styles.tagline}>Sitios web corporativos e institucionales</p>
        </div>
      </section>
    </div>
  );
}
