import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight, FileText, Headset, Info, Laptop, MessageCircle, Search, Server, Settings, Users, Wrench, type LucideIcon,
} from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { serviceCategory } from '@/data/serviceCategories';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import { SoporteCaseForm } from './SoporteCaseForm';
import styles from './SoporteLayout.module.css';

// Page-only copy from `soporte tecnico actualizado.png` (odd/tasks/soporte-service.md S2-S4).
// Not `category.hero`: that object keeps feeding the /servicios card, so this headline never leaks into shared consumers.
const pageHero = {
  badge: 'EQUIPOS Y SOFTWARE',
  title: 'Que tu tecnología vuelva a trabajar',
  highlight: 'contigo.',
  lead: 'Revisamos qué falla, te explicamos las opciones y acordamos contigo cómo resolverlo.',
  cta: 'Solicitar diagnóstico',
  secondary: { label: 'Ver servicios', href: '#servicios' },
} satisfies ServiceCategory['hero'];

// Each derived export (S5) with its alt and responsive size; a misspelt key fails `tsc`.
// Photos are generated illustrations, so their alts say so; art-only text (ST-018, timeline labels) stays out of the DOM (S3).
const ART = {
  hero: { alt: 'Imagen ilustrativa: técnico revisando por dentro un portátil abierto sobre la mesa de trabajo.', sizes: '(max-width: 900px) 92vw, 720px' },
  lento: { alt: 'Imagen ilustrativa: portátil que no termina de cargar mientras alguien espera para trabajar.', sizes: '(max-width: 600px) 92vw, (max-width: 900px) 46vw, 420px' },
  configuracion: { alt: 'Imagen ilustrativa: persona ajustando la configuración del sistema en un portátil.', sizes: '(max-width: 600px) 92vw, (max-width: 900px) 46vw, 420px' },
  limpieza: { alt: 'Imagen ilustrativa: limpieza con brocha del ventilador de un portátil abierto.', sizes: '(max-width: 600px) 92vw, (max-width: 900px) 46vw, 420px' },
  codigo: { alt: 'Imagen ilustrativa: manos escribiendo en un portátil con código en pantalla.', sizes: '(max-width: 900px) 92vw, 300px' },
  diagnostico: { alt: 'Imagen ilustrativa: técnico explicando a un cliente lo que encontró en su portátil.', sizes: '(max-width: 900px) 92vw, 640px' },
  seguimiento: { alt: 'Vista conceptual: seguimiento de una solicitud técnica con sus etapas y la próxima acción.', sizes: '(max-width: 900px) 92vw, 560px' },
} as const;
type ArtKey = keyof typeof ART;

function Art({ image, className, priority = false }: { image: ArtKey; className?: string; priority?: boolean }) {
  return (
    <Image
      src={`/images/services/soporte-tecnico/${image}.webp`}
      alt={ART[image].alt}
      width={image === 'codigo' ? 836 : 1536}
      height={image === 'codigo' ? 284 : 1024}
      priority={priority}
      sizes={ART[image].sizes}
      className={className}
    />
  );
}

type Card = { title: string; text: string; icon: LucideIcon };

const problems: { title: string; text: string; image: ArtKey }[] = [
  { title: 'Equipo lento o bloqueado', text: 'Tu equipo tarda demasiado en responder, se congela o no te deja trabajar con normalidad.', image: 'lento' },
  { title: 'Programas mal configurados', text: 'Algún programa no funciona como esperas, presenta errores o necesita ajustes.', image: 'configuracion' },
  { title: 'Mantenimiento pendiente', text: 'Tu equipo acumula polvo, se calienta más de lo normal o ya lleva tiempo sin una revisión.', image: 'limpieza' },
];

// S6: every card is backed by scopeFeatures (remote/on-site "según disponibilidad", agreed visits and channels).
const services: Card[] = [
  { title: 'Diagnóstico', text: 'Identificamos la causa del problema y te presentamos las alternativas de solución.', icon: Search },
  { title: 'Mantenimiento preventivo', text: 'Realizamos limpieza, revisión y ajustes para que tu equipo se mantenga estable y funcione mejor.', icon: Wrench },
  { title: 'Mantenimiento correctivo', text: 'Atendemos las fallas diagnosticadas en tu equipo o software.', icon: Settings },
  { title: 'Configuración', text: 'Ajustamos tus equipos, programas y periféricos según tus necesidades de trabajo.', icon: Laptop },
  { title: 'Soporte remoto o presencial', text: 'Te atendemos según la disponibilidad del servicio y tu ubicación.', icon: Headset },
  { title: 'Acompañamiento a empresas', text: 'Brindamos atención continua con visitas y canales de comunicación acordados.', icon: Users },
];

const steps = [
  { title: 'Recibimos tu caso', text: 'Escuchamos qué está ocurriendo con tu equipo o programa.' },
  { title: 'Diagnosticamos', text: 'Revisamos el equipo y/o el software para identificar la causa de la falla y las opciones de solución.' },
  { title: 'Acordamos y atendemos', text: 'La atención se realiza con tu aprobación.', highlight: true },
  { title: 'Verificamos contigo', text: 'Probamos el equipo o el software y revisamos juntos que quede funcionando según lo acordado.' },
];

// Hero chip row drawn over the photo as HTML (S2), not baked into the art.
const chips: { label: string; icon: LucideIcon }[] = [
  { label: 'Diagnóstico', icon: Search },
  { label: 'Propuesta', icon: FileText },
  { label: 'Atención', icon: Settings },
];

// Visible mockup question → existing data question whose answer is reused verbatim (the "qué información enviar" item stays in data only).
const FAQ_SOURCES = [
  ['¿Atienden remoto o presencial?', '¿Atienden de forma presencial o solo remota?'],
  ['¿El diagnóstico incluye la reparación?', '¿El diagnóstico incluye la reparación?'],
  ['¿Qué se cotiza por separado?', '¿Los repuestos y las licencias están incluidos en el servicio técnico?'],
] as const;

/** Fails the render (and so the static build) when a source answer disappears, instead of silently shrinking the FAQ. */
function faqItems(category: ServiceCategory) {
  return FAQ_SOURCES.map(([question, source]) => {
    const answer = category.faq?.items.find(item => item.question === source)?.answer;
    if (!answer) throw new Error(`SoporteLayout: no FAQ answer for "${source}" in ${category.slug}`);
    return { question, answer };
  });
}

export function SoporteLayout({ category }: { category: ServiceCategory }) {
  const { cta } = category;
  const contact = enquiryHref({ servicio: category.slug });
  const faq = faqItems(category);
  const whatsapp = cta.whatsapp ?? '';
  const number = new URL(whatsAppMessageUrl(whatsapp));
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
      <header className={`${styles.band} ${styles.dark} ${styles.hero}`}>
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
              <a className={styles.secondary} href={pageHero.secondary.href}>{pageHero.secondary.label}</a>
            </div>
          </div>
          <figure className={styles.heroArt}>
            <Art image="hero" priority />
            <ol className={styles.chips} aria-label="Cómo atendemos">
              {chips.map(({ label, icon: Icon }) => <li key={label}><Icon size={18} aria-hidden="true" />{label}</li>)}
            </ol>
          </figure>
        </div>
      </header>

      <section className={`${styles.band} ${styles.cream}`} aria-labelledby="frena-title">
        <div className={styles.inner}>
          <h2 id="frena-title">¿Qué está frenando tu trabajo?</h2>
          <div className={styles.three}>
            {problems.map(({ title, text, image }) => (
              <article className={styles.problem} key={title}>
                <Art image={image} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="servicios" className={`${styles.band} ${styles.dark}`} aria-labelledby="atencion-title">
        <div className={styles.inner}>
          <h2 id="atencion-title">La atención que necesita tu equipo.</h2>
          <div className={styles.services}>
            <div className={styles.thumbs}>
              <Art image="limpieza" />
              <Art image="codigo" />
            </div>
            <div className={styles.serviceGrid}>
              {services.map(({ title, text, icon: Icon }) => (
                <article className={styles.service} key={title}>
                  <Icon size={26} aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className={styles.notes}>
            <p className={styles.note}><Info size={16} aria-hidden="true" /> Repuestos, licencias y desplazamientos se cotizan aparte.</p>
            <p data-plans-link="" className={styles.plans}>¿Buscas un plan? <Link href="/planes">Ver planes</Link></p>
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.cream}`} aria-labelledby="process-title">
        <div className={styles.inner}>
          <h2 id="process-title">Primero entendemos la falla. Después acordamos la solución.</h2>
          <div className={styles.process}>
            <Art image="diagnostico" className={styles.photo} />
            <ol className={styles.steps}>
              {steps.map(({ title, text, highlight }, index) => (
                <li key={title} className={highlight ? styles.highlight : undefined}>
                  <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.mint}`} aria-labelledby="seguimiento-title">
        <div className={`${styles.inner} ${styles.tracking}`}>
          <div>
            <h2 id="seguimiento-title">Conoce qué se ha hecho y qué sigue.</h2>
            <p className={styles.subtitle}>Durante la atención, te explicamos los hallazgos y la próxima acción.</p>
          </div>
          <figure className={styles.trackingArt}>
            <Art image="seguimiento" />
            <figcaption>Ejemplo ilustrativo de seguimiento.</figcaption>
          </figure>
        </div>
      </section>

      <section className={`${styles.band} ${styles.cream}`} aria-labelledby="caso-title">
        <div className={styles.inner}>
          <SoporteCaseForm action={`${number.origin}${number.pathname}`} message={whatsapp}>
            <h2 id="caso-title">Cuéntanos qué está pasando.</h2>
          </SoporteCaseForm>
        </div>
      </section>

      <section className={`${styles.band} ${styles.cream}`} aria-labelledby="preguntas-servicio-title">
        <div className={`${styles.inner} ${styles.faq}`}>
          <h2 id="preguntas-servicio-title">Preguntas frecuentes</h2>
          <div>
            {faq.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
          {category.related && (
            <section className={styles.related} aria-labelledby="relacionados-title">
              <h2 id="relacionados-title" className={styles.srOnly}>{category.related.title}</h2>
              {category.related.slugs.map(slug => (
                <Link key={slug} className={styles.relatedLink} href={`/servicios/${slug}`}>
                  <Server size={26} aria-hidden="true" />
                  <span>También podemos ayudarte con {serviceCategory(slug)?.label.toLowerCase()}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              ))}
            </section>
          )}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        </div>
      </section>

      <section className={`${styles.band} ${styles.dark} ${styles.closing}`} aria-labelledby="quote-title" data-service-closing="">
        <div className={`${styles.inner} ${styles.closingGrid}`}>
          <div>
            <h2 id="quote-title">{cta.title}</h2>
            <p>Cuéntanos el problema y te indicamos los siguientes pasos.</p>
          </div>
          <div className={styles.actions}>
            <Link className={styles.primary} href={contact}>Solicitar servicio técnico <ArrowRight size={18} aria-hidden="true" /></Link>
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
