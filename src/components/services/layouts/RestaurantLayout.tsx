import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChefHat, ClipboardList, ExternalLink, Info, Layers, MapPin, MessageCircle, Settings, Wallet } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { serviceCategory } from '@/data/serviceCategories';
import { CASE_STUDIES } from '@/data/cases';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './RestaurantLayout.module.css';

// Operational proposal, not delivered software. Claims follow restaurantes offers/plans;
// La Lupe remains a separate website-only reference.
const areas = [
  { title: 'Pedidos', text: 'Pedidos por mesa, mostrador o canales digitales, según tu proyecto.', image: 'pedidos', icon: ClipboardList },
  { title: 'Administración', text: 'Organiza productos, precios, usuarios y reportes según alcance.', image: 'admin', icon: Settings },
  { title: 'Caja', text: 'Herramientas para cobro, control diario y movimientos del restaurante.', image: 'caja', icon: Wallet },
  { title: 'Cocina', text: 'Envío de pedidos a cocina y bar, según el flujo acordado.', image: 'cocina', icon: ChefHat },
];
// Page-only hero (S2). Not `category.hero`: that object keeps feeding the /servicios card copy, so this route's
// operational headline never leaks into shared consumers. Typed against the same shape to keep the fields aligned.
const pageHero = {
  badge: 'TECNOLOGÍA PARA RESTAURANTES',
  title: 'Pedidos, caja y cocina.',
  highlight: 'Todo conectado.',
  lead: 'Una app o web para coordinar tu restaurante, desde que entra el pedido hasta el cierre de caja.',
  cta: 'Hablemos de mi restaurante',
  secondary: { label: 'Ver cómo funciona', href: '#como-funciona' },
} satisfies ServiceCategory['hero'];
const art: Record<string, string> = {
  hero: 'propuesta de operación gastronómica en computador, tablet y celular',
  pedidos: 'panel de pedidos por canal y detalle de un pedido',
  admin: 'administración del menú, productos y precios',
  caja: 'cobro de una mesa y registro de pago',
  cocina: 'comandas para cocina organizadas por preparación',
  foto: 'hamburguesa con papas y limonada para una carta de ejemplo',
  menu: 'carta digital con selección de productos en computador y celular',
};
function Illustration({ image, priority = false, sizes }: { image: string; priority?: boolean; sizes: string }) {
  return (
    <figure className={styles.visual}>
      <Image src={`/images/services/restaurantes/operacion/${image}.webp`}
        alt={`Vista conceptual: ${art[image]}. Datos de ejemplo.`}
        width={1536} height={1024} priority={priority} decoding="async" sizes={sizes} />
      <figcaption>Interfaz ilustrativa · Datos de ejemplo</figcaption>
    </figure>
  );
}
export function RestaurantLayout({ category }: { category: ServiceCategory }) {
  const { cta, faq } = category;
  const contact = enquiryHref({ servicio: category.slug });
  const lupe = CASE_STUDIES.find(item => item.slug === 'la-lupe');
  const schema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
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
              <p className={styles.kicker}>{pageHero.badge}</p>
              <h1>{pageHero.title} <span>{pageHero.highlight}</span></h1>
              <p className={styles.lead}>{pageHero.lead}</p>
              <div className={styles.actions}>
                <Link className={styles.primary} href={contact}>{pageHero.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
                <a className={styles.secondary} href={pageHero.secondary.href}>{pageHero.secondary.label}</a>
              </div>
            </div>
            <Illustration image="hero" priority sizes="(max-width: 900px) 92vw, 740px" />
          </div>
        </div>
      </header>


      <section className={styles.cream} aria-labelledby="areas-title">
        <div className={styles.inner}>
          <h2 id="areas-title" className={styles.center}>Una sola operación. Cuatro áreas conectadas.</h2>
          <div className={styles.areas}>
            {areas.map(({ title, text, image, icon: Icon }) => (
              <article className={styles.card} key={title}>
                <div className={styles.areaHeading}><Icon size={28} aria-hidden="true" /><h3>{title}</h3></div>
                <p>{text}</p>
                <Illustration image={image} sizes="(max-width: 600px) 92vw, (max-width: 1100px) 46vw, 310px" />
              </article>
            ))}
          </div>
          <p className={styles.note}>Desarrollo a medida: acordamos las funciones y conexiones antes de implementarlas.</p>
        </div>
      </section>

      <section id="como-funciona" className={styles.dark} aria-labelledby="flow-title">
        <div className={styles.inner}>
          <h2 id="flow-title" className={styles.center}>Así fluye un pedido en tu restaurante.</h2>
          <ol className={styles.steps}>
            {['Entra el pedido', 'Cocina lo recibe', 'Se prepara y entrega', 'Se cobra y registra'].map((title, index) => (
              <li key={title}><span className={styles.number}>0{index + 1}</span> {title}</li>
            ))}
          </ol>
          <div className={styles.flowImages}>
            <Illustration image="cocina" sizes="(max-width: 760px) 92vw, 620px" />
            <Illustration image="caja" sizes="(max-width: 760px) 92vw, 620px" />
          </div>
          <p className={styles.note}>Ejemplo de flujo · Funciones según alcance</p>
          <p className={styles.note}>Los estados, métodos de pago y el proceso de cierre de caja se definen según alcance.</p>
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="menu-title">
        <div className={`${styles.inner} ${styles.menu}`}>
          <Illustration image="foto" sizes="(max-width: 760px) 92vw, 330px" />
          <div>
            <h2 id="menu-title">Tu menú también puede recibir pedidos.</h2>
            <p>Conecta tu carta digital con la operación, según los canales definidos para tu proyecto.</p>
            <p className={styles.menuNote}>Integraciones, pagos en línea y domicilios se cotizan según alcance.</p>
          </div>
          <Illustration image="menu" sizes="(max-width: 760px) 92vw, 480px" />
        </div>
      </section>

      <section className={styles.mint} aria-labelledby="growth-title">
        <div className={`${styles.inner} ${styles.growth}`}>
          <h2 id="growth-title">Empieza con lo que tu restaurante necesita.</h2>
          <div>
            <ul className={styles.growthOptions}>
              <li><MapPin size={20} aria-hidden="true" />Un local</li>
              <li><Layers size={20} aria-hidden="true" />Varias sedes</li>
              <li><Settings size={20} aria-hidden="true" />Crecimiento por módulos</li>
            </ul>
            <p>Definimos contigo los módulos, roles y conexiones antes de desarrollar.</p>
            <div className={styles.extras}>
              <p data-plans-link="">¿Buscas un plan? <Link href="/planes">Ver planes</Link></p>
              {category.related && <section aria-labelledby="relacionados-title">
                <h3 id="relacionados-title">{category.related.title}</h3>
                {category.related.slugs.map(slug => <Link key={slug} href={`/servicios/${slug}`}>{serviceCategory(slug)?.label}</Link>)}
              </section>}
            </div>
          </div>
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
          <h2 id="quote-title">{cta.title}</h2>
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
