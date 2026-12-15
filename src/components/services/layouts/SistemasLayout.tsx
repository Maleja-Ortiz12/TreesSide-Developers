import Image from 'next/image';
import Link from 'next/link';
import {
  Activity, ArrowRight, BarChart3, Box, Boxes, CalendarDays, ChartLine, Layers, LayoutDashboard, Link2, MessageCircle,
  Package, Settings, ShoppingCart, UserRound, Users,
} from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { serviceCategory } from '@/data/serviceCategories';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './SistemasLayout.module.css';

// Page-only copy from `sistemas de gestion actualizado.png` (odd/tasks/sistemas-gestion-service.md S2-S4).
// Not `category.hero`: that object keeps feeding the /servicios card, so this headline never leaks into shared consumers.
const pageHero = {
  badge: 'SOFTWARE A MEDIDA',
  title: 'Menos tareas dispersas.',
  highlight: 'Más control',
  titleEnd: 'de tu negocio.',
  lead: 'Conecta procesos, personas e información en un sistema diseñado para tu operación.',
  cta: 'Hablemos de mi operación',
  secondary: { label: 'Explorar módulos', href: '#modulos' },
} satisfies ServiceCategory['hero'];

const connected = [
  { title: 'Información centralizada', text: 'Registra y consulta pedidos, recursos, tareas y procesos en un solo sistema.', image: 'registros', icon: Layers },
  { title: 'Responsables claros', text: 'Asigna cada proceso o tarea a una persona o equipo, con fechas y prioridad.', image: 'asignacion', icon: UserRound },
  { title: 'Seguimiento visible', text: 'Conoce el estado de cada proceso y su avance, desde el inicio hasta la finalización.', image: 'seguimiento', icon: ChartLine },
];

// S4: claims stay within scopeFeatures (no "tiempo real"; integrations only when technically viable).
const modules = [
  { title: 'Panel administrativo', text: 'Administra la operación y la configuración general.', icon: LayoutDashboard },
  { title: 'Usuarios y permisos', text: 'Define roles y niveles de acceso.', icon: Users },
  { title: 'Procesos e inventario', text: 'Gestiona pedidos, servicios, recursos y existencias.', icon: Boxes },
  { title: 'Estados y seguimiento', text: 'Controla el estado, los responsables y el registro de cambios de cada proceso.', icon: Activity },
  { title: 'Reportes y exportaciones', text: 'Consulta resultados y exporta la información.', icon: BarChart3 },
  { title: 'Integraciones', text: 'Conecta tu sistema con otras herramientas que ya usas, cuando sea técnicamente viable.', icon: Link2 },
];

const starts = [
  { title: 'Pedidos y servicios', text: 'Gestiona solicitudes, aprobaciones y entregas de forma ordenada.', image: 'solicitud', icon: ShoppingCart },
  { title: 'Inventario y recursos', text: 'Controla existencias, movimientos y disponibilidad de recursos.', image: 'inventario', icon: Package },
  { title: 'Tareas y equipos', text: 'Asigna tareas, organiza el trabajo del equipo y da seguimiento al avance.', image: 'tareas', icon: CalendarDays },
];

// S4: step 04 does not promise post-launch support; the data plans only back "puesta en marcha".
const steps = [
  { title: 'Descubrimos', text: 'Conocemos tu operación, procesos y necesidades reales.' },
  { title: 'Definimos', text: 'Priorizamos lo más importante y diseñamos la solución contigo.' },
  { title: 'Desarrollamos', text: 'Construimos tu sistema de forma iterativa, con visibilidad y ajustes.' },
  { title: 'Lanzamos', text: 'Ponemos en operación la primera versión acordada.' },
];

// Visible mockup question → existing data question whose answer is reused verbatim.
const faqQuestions: [string, string][] = [
  ['¿Debo reemplazar todas mis herramientas?', '¿Debo reemplazar todas mis herramientas?'],
  ['¿Podemos construirlo por módulos?', '¿Podemos desarrollar el sistema por módulos?'],
  ['¿Cómo se calcula el presupuesto?', '¿Cómo se calcula el presupuesto?'],
];

const art: Record<string, string> = {
  hero: 'panel de operación con procesos recientes y detalle de una orden de compra en computador y tablet',
  registros: 'registros de la operación con código, tipo, responsable y estado',
  asignacion: 'asignación de un proceso con responsable, fecha objetivo, prioridad y equipo',
  seguimiento: 'seguimiento de una orden de compra por etapas',
  kanban: 'tablero de procesos organizados por estado',
  solicitud: 'detalle de una solicitud de servicio con sus actividades',
  inventario: 'inventario de productos y recursos con su último movimiento',
  tareas: 'calendario semanal de tareas asignadas al equipo',
};

function Illustration({ image, priority = false, sizes }: { image: string; priority?: boolean; sizes: string }) {
  return (
    <figure className={styles.visual}>
      <Image
        src={`/images/services/sistemas-de-gestion/${image}.webp`}
        alt={`Vista conceptual: ${art[image]}. Datos de muestra.`}
        width={1536}
        height={1024}
        priority={priority}
        sizes={sizes}
      />
      <figcaption>Ejemplo ilustrativo · Datos de muestra</figcaption>
    </figure>
  );
}

export function SistemasLayout({ category }: { category: ServiceCategory }) {
  const { cta } = category;
  const contact = enquiryHref({ servicio: category.slug });
  const faq = faqQuestions
    .map(([question, source]) => ({ question, answer: category.faq?.items.find(item => item.question === source)?.answer }))
    .filter((item): item is { question: string; answer: string } => Boolean(item.answer));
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
            <p className={styles.badge}>{pageHero.badge}</p>
            <h1>{pageHero.title} <span>{pageHero.highlight}</span> {pageHero.titleEnd}</h1>
            <p className={styles.lead}>{pageHero.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={contact}>{pageHero.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
              <a className={styles.secondary} href={pageHero.secondary.href}>{pageHero.secondary.label}</a>
            </div>
          </div>
          <Illustration image="hero" priority sizes="(max-width: 900px) 92vw, 760px" />
        </div>
      </header>

      <section className={styles.cream} aria-labelledby="connected-title">
        <div className={styles.inner}>
          <h2 id="connected-title">Tu operación, conectada en un solo lugar.</h2>
          <p className={styles.subtitle}>Deja de buscar información entre chats, archivos y hojas de cálculo.</p>
          <div className={styles.three}>
            {connected.map(({ title, text, image, icon: Icon }) => (
              <article className={styles.card} key={title}>
                <div className={styles.cardHead}>
                  <span className={styles.icon}><Icon size={24} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                </div>
                <p>{text}</p>
                <Illustration image={image} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 420px" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="modulos" className={styles.dark} aria-labelledby="modules-title">
        <div className={styles.inner}>
          <div className={styles.modulesHead}>
            <h2 id="modules-title">Los módulos que tu empresa necesita.</h2>
            <p>El alcance se define según tu operación.</p>
          </div>
          <div className={styles.modules}>
            <Illustration image="kanban" sizes="(max-width: 1000px) 92vw, 620px" />
            <div className={styles.moduleGrid}>
              {modules.map(({ title, text, icon: Icon }) => (
                <article className={styles.module} key={title}>
                  <div className={styles.cardHead}>
                    <Icon size={26} aria-hidden="true" />
                    <h3>{title}</h3>
                  </div>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="start-title">
        <div className={styles.inner}>
          <h2 id="start-title">Empieza por lo que más te cueste controlar.</h2>
          <div className={styles.three}>
            {starts.map(({ title, text, image, icon: Icon }) => (
              <article className={styles.card} key={title}>
                <div className={styles.cardHead}>
                  <span className={styles.icon}><Icon size={24} aria-hidden="true" /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
                <Illustration image={image} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 420px" />
              </article>
            ))}
          </div>
          <p className={styles.note}><Box size={18} aria-hidden="true" /> Podemos desarrollar una primera versión y ampliar por etapas.</p>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="process-title">
        <div className={styles.inner}>
          <div className={styles.process}>
            <h2 id="process-title">Primero entendemos tu negocio.</h2>
            <ol className={styles.steps}>
              {steps.map(({ title, text }, index) => (
                <li key={title}>
                  <h3><span className={styles.number}>0{index + 1}</span> {title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {faq.length > 0 && (
        <section className={styles.cream} aria-labelledby="preguntas-servicio-title">
          <div className={`${styles.inner} ${styles.faq}`}>
            <h2 id="preguntas-servicio-title">Antes de dar el siguiente paso.</h2>
            <div>
              {faq.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
          </div>
        </section>
      )}

      {category.related && (
        <section className={styles.cream} aria-labelledby="relacionados-title">
          <div className={`${styles.inner} ${styles.related}`}>
            <h2 id="relacionados-title" className={styles.srOnly}>{category.related.title}</h2>
            {category.related.slugs.map(slug => (
              <Link key={slug} className={styles.relatedLink} href={`/servicios/${slug}`}>
                <Settings size={20} aria-hidden="true" />
                <span>Conecta tu gestión con {serviceCategory(slug)?.label}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
            <p data-plans-link="" className={styles.plans}>¿Buscas un plan? <Link href="/planes">Ver planes</Link></p>
          </div>
        </section>
      )}

      <section className={`${styles.dark} ${styles.closing}`} aria-labelledby="quote-title" data-service-closing="">
        <div className={styles.inner}>
          <h2 id="quote-title">{cta.title}</h2>
          <p>Conversemos sobre tu operación y cómo un sistema de gestión puede ayudarte a tener más control.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={contact}>Cotizar mi sistema <ArrowRight size={18} aria-hidden="true" /></Link>
            {cta.whatsapp && (
              <a className={styles.secondary} href={whatsAppMessageUrl(cta.whatsapp)} rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> WhatsApp
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
