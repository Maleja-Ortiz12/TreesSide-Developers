import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Camera, CircleCheck, ConciergeBell, ExternalLink, Info, MapPin, MessageCircle, Smartphone, UtensilsCrossed } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { serviceCategory } from '@/data/serviceCategories';
import { CASE_STUDIES } from '@/data/cases';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './RestaurantLayout.module.css';

/**
 * Restaurant page following `mockup de restaurantes actualizada.png` (odd/tasks/restaurantes-service.md).
 * BRASA is a fictitious brand: every BRASA view is labelled as an illustrative proposal. La Lupe is the only real
 * reference and stays limited to its delivered scope (presentation, menu, featured dishes, WhatsApp/catering; data/cases.ts).
 * Section claims are backed by restaurantes.ts (scopeFeatures, offers, flow); unbacked mockup wording was softened.
 */
const ART: Record<number, string> = {
  1: 'web de BRASA, restaurante ficticio, en computador y celular con portada y menú',
  2: 'menú de BRASA por categorías con platos destacados',
  3: 'portada web de BRASA con su ambiente y sus platos',
  4: 'selección de platos de BRASA para consultar disponibilidad por WhatsApp',
  5: 'panel adicional de BRASA con pedidos, platos e insumos. Datos de ejemplo',
};

const journey = [
  { title: 'Descubre tu restaurante', image: 3 },
  { title: 'Explora el menú', image: 2 },
  { title: 'Consulta por WhatsApp', image: 4 },
];

// Backed by scopeFeatures "Web del restaurante", "Menú digital", "Panel administrativo" and "Gestión operativa".
const stages = [
  { title: 'Tu restaurante en internet', items: ['Menú y platos destacados', 'Sedes y horarios', 'Contacto directo'], image: 1 },
  { title: 'Más herramientas para tu operación', badge: 'MÓDULOS ADICIONALES', items: ['Catálogo administrable', 'Gestión de pedidos', 'Inventario y reportes'], image: 5 },
];

const identity = [
  { title: 'Menú claro', text: 'Tus platos organizados por categorías, con precios visibles.', icon: ConciergeBell },
  { title: 'Fotografías protagonistas', text: 'Imágenes de tus platos que invitan a probar.', icon: Camera },
  { title: 'Sedes y ubicación', text: 'Muestra tus sedes y horarios de atención.', icon: MapPin },
  { title: 'Experiencia móvil', text: 'Un sitio pensado para consultarse cómodamente desde el celular.', icon: Smartphone },
];

const chipIcons = [UtensilsCrossed, MapPin, MessageCircle];

function Illustration({ image, caption = 'Propuesta ilustrativa', priority = false, sizes }: { image: number; caption?: string; priority?: boolean; sizes: string }) {
  return (
    <figure className={styles.visual}>
      <Image
        src={`/images/services/restaurantes/restaurante-${image}.webp`}
        alt={`Vista conceptual: ${ART[image]}.`}
        width={1536}
        height={1024}
        priority={priority}
        sizes={sizes}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** Paints the closing words of a heading in mint, as in the mockup, without changing its text. */
function Accent({ text, tail }: { text: string; tail: string }) {
  if (!text.endsWith(tail)) return <>{text}</>;
  return <>{text.slice(0, -tail.length)}<span>{tail}</span></>;
}

export function RestaurantLayout({ category }: { category: ServiceCategory }) {
  const { hero, process, cta, faq } = category;
  const contact = enquiryHref({ servicio: category.slug });
  const lupe = CASE_STUDIES.find(item => item.slug === 'la-lupe');
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq?.items.map(({ question, answer }) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <div className={styles.root}>
      <header className={`${styles.dark} ${styles.hero}`}>
        <div className={styles.inner}>
          <div className={styles.heroGrid}>
            <div>
              <nav aria-label="Ruta de navegación" className={styles.crumbs}>
                <Link href="/">Inicio</Link><span aria-hidden="true">/</span>
                <Link href="/servicios">Servicios</Link><span aria-hidden="true">/</span>
                <span aria-current="page">{category.label}</span>
              </nav>
              <p className={styles.kicker}>{hero.badge}</p>
              <h1>{hero.title} <span>{hero.highlight}</span></h1>
              <p className={styles.lead}>{hero.lead}</p>
              <div className={styles.actions}>
                <Link className={styles.primary} href={contact}>{hero.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
                {hero.secondary && <a className={styles.secondary} href={hero.secondary.href}>{hero.secondary.label}</a>}
              </div>
              <ul className={styles.chips}>
                {hero.chips?.map((chip, index) => {
                  const Icon = chipIcons[index] ?? UtensilsCrossed;
                  return <li key={chip}><Icon size={18} aria-hidden="true" />{chip}</li>;
                })}
              </ul>
            </div>
            <Illustration image={1} caption="Propuesta ilustrativa. No representa un cliente real." priority sizes="(max-width: 900px) 92vw, 640px" />
          </div>
        </div>
      </header>

      <section className={styles.cream} aria-labelledby="journey-title">
        <div className={styles.inner}>
          <h2 id="journey-title">Del antojo a la conversación.</h2>
          <ol className={styles.three}>
            {journey.map(({ title, image }, index) => (
              <li className={styles.card} key={title}>
                <h3><span className={styles.number}>0{index + 1}</span> {title}</h3>
                <Illustration image={image} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 400px" />
              </li>
            ))}
          </ol>
          <p className={styles.note}><Info size={16} aria-hidden="true" /> La selección de productos es opcional según el alcance. No se confirman pedidos por un simple clic en WhatsApp.</p>
        </div>
      </section>

      <section id="soluciones" className={styles.dark} aria-labelledby="solutions-title">
        <div className={`${styles.inner} ${styles.solutions}`}>
          <h2 id="solutions-title"><Accent text="Una solución para la etapa de tu restaurante." tail="tu restaurante." /></h2>
          <div className={styles.stages}>
            {stages.map(({ title, badge, items, image }) => (
              <article className={styles.stage} key={title}>
                <Illustration image={image} caption={badge ? 'Propuesta ilustrativa · Datos de ejemplo' : 'Propuesta ilustrativa'} sizes="(max-width: 760px) 92vw, 300px" />
                <div>
                  {badge && <p className={styles.badge}>{badge}</p>}
                  <h3>{title}</h3>
                  <ul className={styles.checks}>
                    {items.map(item => <li key={item}><CircleCheck size={18} aria-hidden="true" />{item}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className={styles.quoteNote}>Se cotizan según las necesidades del negocio.</p>
          <div className={styles.extras}>
            <p data-plans-link="">¿Buscas un plan? <Link href="/planes">Ver planes</Link></p>
            {category.related && (
              <section aria-labelledby="relacionados-title" className={styles.related}>
                <h3 id="relacionados-title">{category.related.title}</h3>
                {category.related.slugs.map(slug => <Link key={slug} href={`/servicios/${slug}`}>{serviceCategory(slug)?.label}</Link>)}
              </section>
            )}
          </div>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="identity-title">
        <div className={styles.inner}>
          <h2 id="identity-title">La identidad de tu restaurante, en cada detalle.</h2>
          <ul className={styles.identity}>
            {identity.map(({ title, text, icon: Icon }) => (
              <li key={title}>
                <span className={styles.icon}><Icon size={28} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {lupe && (
        <section className={styles.mint} aria-labelledby="lupe-title">
          <div className={`${styles.inner} ${styles.lupe}`}>
            <figure className={styles.lupeShot}>
              <Image src="/images/projects/la-lupe.webp" alt="Captura real de la web de La Lupe: presentación del restaurante y platos destacados." width={1200} height={833} sizes="(max-width: 900px) 92vw, 560px" />
            </figure>
            <div>
              <p className={styles.eyebrow}>WEB PARA RESTAURANTE MEXICANO</p>
              <h2 id="lupe-title">Una referencia real: La Lupe.</h2>
              <p className={styles.lupeText}>Presentación del restaurante, menú, platos destacados y consultas de catering por WhatsApp.</p>
              <div className={styles.actions}>
                <Link className={styles.primary} href={`/casos/${lupe.slug}`}>Ver proyecto La Lupe <ArrowRight size={18} aria-hidden="true" /></Link>
                <Link className={styles.outline} href={contact}>Quiero una web similar</Link>
              </div>
              {lupe.liveUrl && <a className={styles.external} href={lupe.liveUrl} target="_blank" rel="noopener noreferrer">Visitar la web de La Lupe <ExternalLink size={15} aria-hidden="true" /></a>}
            </div>
          </div>
        </section>
      )}

      <section className={styles.dark} aria-labelledby="process-title">
        <div className={`${styles.inner} ${styles.process}`}>
          <h2 id="process-title"><Accent text={process.title} tail="tu proyecto." /></h2>
          <ol className={styles.steps}>
            {process.steps.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={30} aria-hidden="true" />
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {faq && (
        <section className={styles.cream} aria-labelledby="preguntas-servicio-title">
          <div className={`${styles.inner} ${styles.faq}`}>
            <h2 id="preguntas-servicio-title">{faq.title}</h2>
            <div>
              {faq.items.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
              <p className={styles.note}><Info size={16} aria-hidden="true" /> Dominio, servicios externos y mantenimiento se detallan en la propuesta.</p>
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
          </div>
        </section>
      )}

      <section className={styles.dark} aria-labelledby="quote-title" data-service-closing="">
        <div className={`${styles.inner} ${styles.closing}`}>
          <h2 id="quote-title"><Accent text={cta.title} tail="tan bien como sabe." /></h2>
          <div>
            <p>{cta.text}</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={contact}>{cta.button} <ArrowRight size={18} aria-hidden="true" /></Link>
              {cta.whatsapp && <a className={styles.secondary} href={whatsAppMessageUrl(cta.whatsapp)} rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
