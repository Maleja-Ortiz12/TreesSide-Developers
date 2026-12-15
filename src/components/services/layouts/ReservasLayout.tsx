import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight, Bell, CalendarCheck, CalendarClock, CalendarDays, CalendarRange, Clock, CodeXml, CreditCard, FileText, Info,
  MessageCircle, Play, Scissors, Settings, SlidersHorizontal, Users, type LucideIcon,
} from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { serviceCategory } from '@/data/serviceCategories';
import { FEATURED_PROJECTS } from '@/data/content';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './ReservasLayout.module.css';

// Page-only copy from `Agenda fácil para reservas y citas actualizado.png` (odd/tasks/reservas-service.md S2-S4).
// Not `category.hero`: that object keeps feeding the /servicios card, so this headline never leaks into shared consumers.
const pageHero = {
  badge: 'AGENDAS A MEDIDA',
  title: 'Que reservar sea fácil.',
  highlight: 'Y organizarte también.',
  lead: 'Tus clientes eligen servicio y horario. Tu equipo gestiona las citas desde una sola agenda.',
  cta: 'Cotizar mi agenda',
  secondary: { label: 'Ver cómo funciona', href: '#como-funciona' },
} satisfies ServiceCategory['hero'];

// Each derived export (S5) with its alt and responsive size; a misspelt key fails `tsc`.
// Alts describe the scene only: art-only modules (reportes, clientes, notificaciones) stay out of the DOM (S4).
const ART = {
  hero: { alt: 'agenda semanal por profesional en computador y formulario de reserva en celular', sizes: '(max-width: 900px) 92vw, 760px' },
  horario: { alt: 'selección de un horario disponible para un servicio', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 420px' },
  equipo: { alt: 'agenda del equipo por día con las citas de cada profesional', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 420px' },
  detalle: { alt: 'detalle de una cita confirmada con opciones para reprogramar o cancelar', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 420px' },
  reserva: { alt: 'reserva en tres pantallas: elegir el servicio, la fecha y hora, y enviar la solicitud', sizes: '(max-width: 1000px) 92vw, 760px' },
  profesional: { alt: 'agenda por profesional con el detalle de la cita seleccionada', sizes: '(max-width: 1000px) 92vw, 760px' },
} as const;
type ArtKey = keyof typeof ART;

type Card = { title: string; text: string; icon: LucideIcon };

// S4: "Cambios organizados" is admin-side (no customer self-service claim).
const clarity: (Card & { image: ArtKey })[] = [
  { title: 'Horarios visibles', text: 'Tus clientes ven los horarios disponibles y eligen el que mejor les funciona.', image: 'horario', icon: CalendarDays },
  { title: 'Cada profesional, su agenda', text: 'Organiza las citas por profesional para una mejor coordinación.', image: 'equipo', icon: Users },
  { title: 'Cambios organizados', text: 'Reprograma o cancela citas según tus reglas y mantén tu agenda al día.', image: 'detalle', icon: CalendarCheck },
];

const flow = ['Elige el servicio', 'Selecciona fecha y hora', 'Envía tu solicitud'];

const team: Card[] = [
  { title: 'Servicios y duración', text: 'Define tus servicios y el tiempo de cada cita.', icon: Scissors },
  { title: 'Profesionales y sedes', text: 'Organiza tu equipo y, si lo necesitas, varias sedes.', icon: Users },
  { title: 'Disponibilidad y descansos', text: 'Configura tus horarios de atención y pausas del equipo.', icon: Clock },
  { title: 'Confirmaciones y cambios', text: 'Gestiona confirmaciones, reprogramaciones y cancelaciones desde un solo lugar.', icon: CalendarClock },
];

// S4: no messaging channel, online-payment or calendar-brand claims; scopeFeatures only backs them "según el alcance".
const extras: Card[] = [
  { title: 'Recordatorios', text: 'Envía avisos de la cita a tus clientes.', icon: Bell },
  { title: 'Anticipos', text: 'Solicita un pago anticipado según tus reglas.', icon: CreditCard },
  { title: 'Calendarios externos', text: 'Conecta tu agenda con calendarios externos, según alcance.', icon: CalendarRange },
];

const steps: Card[] = [
  { title: 'Conocemos tu atención', text: 'Entendemos tus servicios y operación.', icon: FileText },
  { title: 'Definimos reglas', text: 'Acordamos horarios, confirmación y cambios.', icon: SlidersHorizontal },
  { title: 'Construimos', text: 'Desarrollamos tu agenda a medida.', icon: CodeXml },
  { title: 'Probamos reservas', text: 'Validamos el flujo contigo antes de lanzar.', icon: CalendarCheck },
];

// Visible mockup question → existing data question whose answer is reused verbatim (the recordatorios item stays in data only).
const FAQ_SOURCES = [
  ['¿Reserva directa o solicitud?', '¿El cliente reserva directamente o envía una solicitud?'],
  ['¿Puedo gestionar varias sedes?', '¿Puedo manejar varias sedes y profesionales?'],
  ['¿Cómo se manejan cambios y cancelaciones?', '¿Cómo se manejan las cancelaciones y los cambios?'],
] as const;

/** Fails the render (and so the static build) when a source answer disappears, instead of silently shrinking the FAQ. */
function faqItems(category: ServiceCategory) {
  return FAQ_SOURCES.map(([question, source]) => {
    const answer = category.faq?.items.find(item => item.question === source)?.answer;
    if (!answer) throw new Error(`ReservasLayout: no FAQ answer for "${source}" in ${category.slug}`);
    return { question, answer };
  });
}

function Illustration({ image, priority = false }: { image: ArtKey; priority?: boolean }) {
  return (
    <figure className={styles.visual}>
      <Image
        src={`/images/services/reservas-y-citas/${image}.webp`}
        alt={`Vista conceptual: ${ART[image].alt}. Datos de ejemplo.`}
        width={1536}
        height={1024}
        priority={priority}
        sizes={ART[image].sizes}
      />
      <figcaption>Interfaz ilustrativa · Datos de ejemplo</figcaption>
    </figure>
  );
}

function CardItem({ title, text, icon: Icon }: Card) {
  return (
    <div className={styles.cardHead}>
      <span className={styles.icon}><Icon size={24} aria-hidden="true" /></span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

export function ReservasLayout({ category }: { category: ServiceCategory }) {
  const { cta } = category;
  const contact = enquiryHref({ servicio: category.slug });
  const faq = faqItems(category);
  const project = FEATURED_PROJECTS.find(item => item.id === category.references?.projectIds[0]);
  if (!project) throw new Error(`ReservasLayout: referenced project missing for ${category.slug}`);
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
              <Link className={styles.primary} href={contact}>{pageHero.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
              <a className={styles.secondary} href={pageHero.secondary.href}><Play size={16} aria-hidden="true" /> {pageHero.secondary.label}</a>
            </div>
          </div>
          <Illustration image="hero" priority />
        </div>
      </header>

      <section className={styles.cream} aria-labelledby="clarity-title">
        <div className={styles.inner}>
          <h2 id="clarity-title">Menos mensajes cruzados. Más claridad en tu agenda.</h2>
          <div className={styles.three}>
            {clarity.map(({ image, ...card }) => (
              <article className={styles.card} key={card.title}>
                <CardItem {...card} />
                <Illustration image={image} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="como-funciona" className={styles.dark} aria-labelledby="flow-title">
        <div className={`${styles.inner} ${styles.flow}`}>
          <div>
            <h2 id="flow-title">Una reserva sencilla, de principio a fin.</h2>
            <p className={styles.subtitle}>Reserva directa o confirmación manual, según tus reglas.</p>
          </div>
          <div>
            <Illustration image="reserva" />
            <ol className={styles.flowSteps}>
              {flow.map((step, index) => <li key={step}><span className={styles.number}>0{index + 1}</span> {step}</li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="team-title">
        <div className={styles.inner}>
          <h2 id="team-title">Tu equipo, coordinado en una sola vista.</h2>
          <div className={styles.team}>
            <Illustration image="profesional" />
            <div className={styles.stack}>
              {team.map(card => <article className={styles.card} key={card.title}><CardItem {...card} /></article>)}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.mint} aria-labelledby="extend-title">
        <div className={`${styles.inner} ${styles.extend}`}>
          <h2 id="extend-title">Amplía tu agenda cuando lo necesites.</h2>
          <div className={styles.three}>
            {extras.map(card => <article className={styles.card} key={card.title}><CardItem {...card} /></article>)}
          </div>
          <p className={styles.note}><Info size={16} aria-hidden="true" /> Funciones opcionales según alcance. Las integraciones pueden tener costos de terceros.</p>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="references-title">
        <div className={`${styles.inner} ${styles.reference}`}>
          <div>
            <h2 id="references-title">Una experiencia relacionada: <span>{project.title}</span></h2>
            <p className={styles.subtitle}>Aplicación de reservas para salones de belleza de María Alejandra Ortiz Páez.</p>
            <p className={styles.disclosure}>{category.references?.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.outline} href={`/proyectos#${project.id}`}>Conocer el proyecto <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className={`${styles.visual} ${styles.capture}`}>
            <span className={styles.tag}>Proyecto personal del equipo</span>
            <Image src={project.image} alt="Captura de UptownHair, aplicación de reservas para salones de belleza" width={1169} height={643} sizes="(max-width: 900px) 92vw, 640px" />
            <figcaption>Captura del proyecto</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="process-title">
        <div className={`${styles.inner} ${styles.process}`}>
          <h2 id="process-title">Diseñamos la agenda alrededor de tu atención.</h2>
          <ol className={styles.steps}>
            {steps.map(({ title, text, icon: Icon }, index) => (
              <li key={title}>
                <Icon size={24} aria-hidden="true" />
                <div>
                  <h3><span className={styles.number}>0{index + 1}</span> {title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="preguntas-servicio-title">
        <div className={`${styles.inner} ${styles.faq}`}>
          <h2 id="preguntas-servicio-title">Preguntas frecuentes</h2>
          <div>
            {faq.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        </div>
      </section>

      {category.related && (
        <section className={styles.cream} aria-labelledby="relacionados-title">
          <div className={`${styles.inner} ${styles.related}`}>
            <h2 id="relacionados-title" className={styles.srOnly}>{category.related.title}</h2>
            {category.related.slugs.map(slug => (
              <Link key={slug} className={styles.relatedLink} href={`/servicios/${slug}`}>
                <Settings size={20} aria-hidden="true" />
                <span>Conecta tu agenda con {serviceCategory(slug)?.label}</span>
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
          <p>Cuéntanos tus servicios, profesionales y reglas de atención.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={contact}>{cta.button} <ArrowRight size={18} aria-hidden="true" /></Link>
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
