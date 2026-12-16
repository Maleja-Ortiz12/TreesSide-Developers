import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Activity, ArrowLeftRight, ArrowRight, CalendarDays, CircleCheck, Cloud, CodeXml, Database, Globe, Info, Layers, LayoutGrid,
  MessageCircle, Network, Rocket, Search, Settings, UsersRound, Wrench, type LucideIcon,
} from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { serviceCategory } from '@/data/serviceCategories';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './InfraLayout.module.css';

// Page-only copy from `Infraestructura actualizada.png` (odd/tasks/infraestructura-service.md S2-S3).
// Not `category.hero`: that object keeps feeding the /servicios card, so this headline never leaks into shared consumers.
const pageHero = {
  badge: 'NUBE Y DESPLIEGUES',
  title: 'Tu aplicación necesita',
  highlight: 'una base bien preparada.',
  lead: 'Configuramos servidores, despliegues, dominios y respaldos para poner tu proyecto en marcha y ordenar su operación.',
  cta: 'Hablemos de mi infraestructura',
  secondary: { label: 'Explorar servicios', href: '#servicios' },
} satisfies ServiceCategory['hero'];

// Each derived export (S5) with its alt and responsive size; a misspelt key fails `tsc`.
// The panels are generated illustrations, so their alts say so; art-only text (roles, domains, times) stays out of the DOM (S4).
const ART = {
  hero: { alt: 'Vista conceptual: portátil con el panel de entornos de una aplicación, junto a unos servidores y una nube.', sizes: '(max-width: 900px) 92vw, 640px' },
  despliegue: { alt: 'Vista conceptual: pasos de preparación, publicación y validación del despliegue de una aplicación.', sizes: '(max-width: 600px) 92vw, (max-width: 900px) 46vw, 420px' },
  accesos: { alt: 'Vista conceptual: tabla de roles del equipo con el acceso que tiene cada uno.', sizes: '(max-width: 600px) 92vw, (max-width: 900px) 46vw, 420px' },
  respaldos: { alt: 'Vista conceptual: registro de respaldos del entorno con su estado.', sizes: '(max-width: 600px) 92vw, (max-width: 900px) 46vw, 420px' },
  servidores: { alt: 'Imagen ilustrativa: portátil que muestra un despliegue en proceso junto a un rack de servidores.', sizes: '(max-width: 900px) 92vw, 420px' },
  entornos: { alt: 'Vista conceptual: panel con los entornos de producción, pruebas y desarrollo, su estado y su último respaldo.', sizes: '(max-width: 900px) 92vw, 760px' },
} as const;
type ArtKey = keyof typeof ART;

function Art({ image, className, priority = false }: { image: ArtKey; className?: string; priority?: boolean }) {
  return (
    <Image
      src={`/images/services/infraestructura/${image}.webp`}
      alt={ART[image].alt}
      width={1536}
      height={1024}
      priority={priority}
      sizes={ART[image].sizes}
      className={className}
    />
  );
}

type Card = { title: string; text: string; icon: LucideIcon };

const benefits: (Card & { image: ArtKey })[] = [
  { title: 'Despliegues definidos', text: 'Ordenamos el despliegue de tu aplicación en pasos claros, para que cada cambio se realice de forma controlada.', icon: Rocket, image: 'despliegue' },
  { title: 'Accesos organizados', text: 'Definimos roles y permisos de acceso según las responsabilidades de tu equipo.', icon: UsersRound, image: 'accesos' },
  { title: 'Respaldos visibles', text: 'Configuramos respaldos y te mostramos cuándo se realizaron, para que tengas claridad sobre su estado.', icon: Database, image: 'respaldos' },
];

// Mockup wording kept verbatim (S4): "crezca según su uso", "roles definidos", "periódicos" and "de forma oportuna" go
// beyond the scopeFeatures wording and are reported, not reworded.
const services: Card[] = [
  { title: 'Servidores en la nube', text: 'Configuramos los servidores necesarios para que tu aplicación funcione y crezca según su uso.', icon: Cloud },
  { title: 'Redes y accesos', text: 'Ordenamos la conectividad y los accesos de tu equipo, con roles definidos.', icon: Network },
  { title: 'Despliegues', text: 'Preparamos y ejecutamos el despliegue de tu aplicación de forma controlada.', icon: CodeXml },
  { title: 'Dominios', text: 'Conectamos tu aplicación con su dominio, para que sea accesible con una dirección propia.', icon: Globe },
  { title: 'Respaldos', text: 'Configuramos respaldos periódicos de tu aplicación y su información, con un esquema acorde a tu proyecto.', icon: Database },
  { title: 'Monitoreo', text: 'Revisamos el estado del entorno y de la aplicación para detectar y atender incidencias de forma oportuna.', icon: Activity },
];

const environments: Card[] = [
  { title: 'Entornos identificados', text: 'Separamos producción, pruebas y desarrollo, para que cada uno tenga un propósito claro.', icon: Layers },
  { title: 'Cambios con seguimiento', text: 'Registramos y controlamos los despliegues para mantener el orden en tu aplicación.', icon: ArrowLeftRight },
  { title: 'Estado y respaldos a la vista', text: 'Consulta el estado de cada entorno y cuándo se realizó su último respaldo.', icon: CalendarDays },
];

const modes: (Card & { badge?: string; checks: string[] })[] = [
  { title: 'Implementación', text: 'Configuramos y validamos el entorno acordado.', icon: Layers, checks: ['Servidores y accesos', 'Publicación de la aplicación', 'Dominio y respaldos definidos'] },
  { title: 'Administración recurrente', badge: 'Opcional', text: 'Acompañamiento posterior con un alcance propio.', icon: Settings, checks: ['Seguimiento del entorno', 'Mantenimiento y ajustes', 'Gestión de respaldos'] },
];

const steps: Card[] = [
  { title: 'Diagnóstico', text: 'Revisamos tu situación actual, objetivos y necesidades.', icon: Search },
  { title: 'Arquitectura', text: 'Definimos la configuración del entorno y los componentes que se requieren.', icon: Layers },
  { title: 'Implementación', text: 'Configuramos y desplegamos los entornos y validamos su operación.', icon: CodeXml },
  { title: 'Administración opcional', text: 'Acompañamiento posterior para dar seguimiento, realizar ajustes y gestionar respaldos.', icon: Settings },
];

// Related-service icons as in the mockup; any other related slug falls back to the grid icon.
const RELATED_ICONS: Record<string, LucideIcon> = { 'soporte-tecnico': Wrench };

// Visible mockup question → existing data question whose answer is reused verbatim (the "siempre en línea" item stays in data only).
const FAQ_SOURCES = [
  ['¿Pueden trabajar con mi proveedor actual?', '¿Pueden trabajar con mi proveedor de nube actual?'],
  ['¿Quién paga la nube y el dominio?', '¿Quién paga los servidores, el dominio y el consumo?'],
  ['¿Qué incluye la administración recurrente?', '¿Qué diferencia hay entre implementar y administrar la infraestructura?'],
] as const;

/** Fails the render (and so the static build) when a source answer disappears, instead of silently shrinking the FAQ. */
function faqItems(category: ServiceCategory) {
  return FAQ_SOURCES.map(([question, source]) => {
    const answer = category.faq?.items.find(item => item.question === source)?.answer;
    if (!answer) throw new Error(`InfraLayout: no FAQ answer for "${source}" in ${category.slug}`);
    return { question, answer };
  });
}

function CardHead({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children?: ReactNode }) {
  return (
    <div className={styles.cardHead}>
      <Icon size={26} aria-hidden="true" />
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export function InfraLayout({ category }: { category: ServiceCategory }) {
  const { cta } = category;
  const contact = enquiryHref({ servicio: category.slug });
  const faq = faqItems(category);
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
              <a className={styles.secondary} href={pageHero.secondary.href}>{pageHero.secondary.label}</a>
            </div>
          </div>
          <figure className={styles.heroArt}>
            <Art image="hero" priority />
            <figcaption>Vista ilustrativa · Datos de ejemplo</figcaption>
          </figure>
        </div>
      </header>

      <section className={styles.cream} aria-labelledby="base-title">
        <div className={styles.inner}>
          <h2 id="base-title">Una base técnica más clara y ordenada.</h2>
          <div className={styles.three}>
            {benefits.map(({ title, text, icon, image }) => (
              <article className={styles.benefit} key={title}>
                <CardHead icon={icon} title={title} />
                <Art image={image} className={styles.panel} />
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="servicios" className={styles.dark} aria-labelledby="sostiene-title">
        <div className={`${styles.inner} ${styles.services}`}>
          <div>
            <h2 id="sostiene-title">Lo que sostiene tu aplicación.</h2>
            <div className={styles.serviceGrid}>
              {services.map(({ title, text, icon }) => (
                <article className={styles.service} key={title}>
                  <CardHead icon={icon} title={title} />
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className={styles.notes}>
              <p className={styles.note}>Configuración según las necesidades y el alcance de tu proyecto.</p>
              <p data-plans-link="" className={styles.plans}>¿Buscas un plan? <Link href="/planes">Ver planes</Link></p>
            </div>
          </div>
          <Art image="servidores" className={styles.photo} />
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="entornos-title">
        <div className={styles.inner}>
          <h2 id="entornos-title">Producción, pruebas y desarrollo. Cada entorno en su lugar.</h2>
          <div className={styles.environments}>
            <figure className={styles.envArt}>
              <Art image="entornos" />
              <figcaption>Ejemplo de organización del entorno</figcaption>
            </figure>
            <div className={styles.envCards}>
              {environments.map(({ title, text, icon: Icon }) => (
                <article className={styles.envCard} key={title}>
                  <Icon size={26} aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.mint} aria-labelledby="modalidades-title">
        <div className={styles.inner}>
          <h2 id="modalidades-title">Implementar y administrar son servicios distintos.</h2>
          <div className={styles.modes}>
            {modes.map(({ title, text, icon, badge, checks }) => (
              <article className={styles.mode} key={title}>
                <CardHead icon={icon} title={title}>{badge && <span className={styles.badge}>{badge}</span>}</CardHead>
                <p>{text}</p>
                <ul className={styles.checks}>
                  {checks.map(check => <li key={check}><CircleCheck size={18} aria-hidden="true" />{check}</li>)}
                </ul>
              </article>
            ))}
            <div className={styles.modeNotes}>
              <p className={styles.note}><Info size={18} aria-hidden="true" /> Nube, dominios, licencias y consumo se pagan aparte según cada proveedor.</p>
              {/* S3: the data honesty note, verbatim, keeps the no-uptime / no-total-security wording visible. */}
              {category.scopeFeatures?.note && <p data-scope-note="" className={styles.honesty}>{category.scopeFeatures.note}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="process-title">
        <div className={styles.inner}>
          <h2 id="process-title">De tu entorno actual a una operación más ordenada.</h2>
          <ol className={styles.steps}>
            {steps.map(({ title, text, icon: Icon }, index) => (
              <li key={title}>
                <Icon size={26} aria-hidden="true" />
                <div>
                  <div className={styles.stepHead}>
                    <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                    <h3>{title}</h3>
                  </div>
                  <p>{text}</p>
                </div>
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
              <h2 id="relacionados-title">{category.related.title}</h2>
              {category.related.slugs.map(slug => {
                const Icon = RELATED_ICONS[slug] ?? LayoutGrid;
                return (
                  <Link key={slug} className={styles.relatedLink} href={`/servicios/${slug}`}>
                    <Icon size={22} aria-hidden="true" />
                    <span>{serviceCategory(slug)?.label}</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                );
              })}
            </section>
          )}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        </div>
      </section>

      <section className={`${styles.dark} ${styles.closing}`} aria-labelledby="quote-title" data-service-closing="">
        <div className={`${styles.inner} ${styles.closingInner}`}>
          <h2 id="quote-title">¿Tu aplicación está lista para el siguiente paso?</h2>
          <p>Cuéntanos dónde funciona hoy y qué necesitas resolver.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={contact}>Cotizar mi infraestructura <ArrowRight size={18} aria-hidden="true" /></Link>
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
