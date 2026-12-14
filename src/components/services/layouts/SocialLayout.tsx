import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './SocialLayout.module.css';

const ART = '/images/services/redes-sociales';

/** Static illustrations: the play symbols belong to the supplied artwork, not video controls. */
function Illustration({ number, caption, priority = false }: { number: number; caption: string; priority?: boolean }) {
  const descriptions: Record<number, string> = {
    1: 'RAÍZ: teléfono, piezas de café y empaque de una marca ficticia.',
    2: 'RAÍZ: ejemplos estáticos de publicaciones con café, cosecha y producto.',
    3: 'RAÍZ: ejemplo de paleta, tipografía y aplicaciones de identidad.',
    4: 'RAÍZ: ejemplo de fotografía de producto con café y empaque.',
    5: 'RAÍZ: ejemplo ilustrativo de calendario editorial semanal.',
  };
  return (
    <figure className={styles.figure}>
      <Image src={`${ART}/redessociales-${number}.webp`} alt={descriptions[number]} width={1536} height={1024}
        sizes={priority ? '(max-width: 900px) 100vw, 55vw' : '(max-width: 700px) 92vw, 45vw'} priority={priority} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function SocialLayout({ category }: { category: ServiceCategory }) {
  const { hero, offers, process, cta, faq, scopeFeatures, audience, problems } = category;
  const contact = enquiryHref({ servicio: category.slug });
  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faq?.items.map(({ question, answer }) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  return (
    <div className={styles.root}>
      <header className={styles.hero} aria-labelledby="social-title">
        <div className={styles.heroCopy}>
          <nav aria-label="Ruta de navegación" className={styles.crumbs}>
            <Link href="/">Inicio</Link><span aria-hidden="true">/</span>
            <Link href="/servicios">Servicios</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Redes sociales y marca</span>
          </nav>
          <p className={styles.kicker}>CONTENIDO, ESTRATEGIA Y MARCA</p>
          <h1 id="social-title">{hero.title} <span>{hero.highlight}</span></h1>
          <p className={styles.lead}>{hero.lead}</p>
          <div className={styles.actions}>
            <Link href={contact} className={styles.primary}>Hablemos de tu marca <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link href="#soluciones" className={styles.secondary}>Explorar soluciones</Link>
          </div>
          <ul className={styles.chips}>
            <li>Una identidad coherente</li><li>Contenido con propósito</li><li>Acciones con objetivos</li>
          </ul>
        </div>
        <Illustration number={1} caption="Propuesta ilustrativa" priority />
      </header>

      <section className={styles.touchpoints} aria-labelledby="touchpoints-title">
        <h2 id="touchpoints-title">Tu marca, en cada <span>punto de contacto.</span></h2>
        <div className={styles.three}>
          <article>
            <h3><b>01</b> Identidad</h3>
            <p>Mejoramos la identidad visual para representar la esencia de tu marca.</p>
            <Illustration number={3} caption="Identidad ilustrativa de RAÍZ, marca ficticia." />
          </article>
          <article>
            <h3><b>02</b> Contenido</h3>
            <p>Fotografía, edición y piezas adaptadas para contar la historia de tu marca.</p>
            <Illustration number={2} caption="Piezas estáticas ilustrativas; no son videos reproducibles." />
          </article>
          <article>
            <h3><b>03</b> Planificación editorial</h3>
            <p>Organizamos temas y formatos en un calendario, ajustado a tus objetivos.</p>
            <Illustration number={5} caption="Calendario ilustrativo de RAÍZ. Ejemplo visual de una marca ficticia." />
          </article>
        </div>
        <p className={styles.note}>RAÍZ es una marca ficticia. No representa un cliente ni un proyecto entregado.</p>
      </section>

      <section id="soluciones" className={styles.capabilities} aria-labelledby="capabilities-title">
        <h2 id="capabilities-title">Lo que podemos <span>trabajar contigo.</span></h2>
        <p className={styles.audience}>{audience?.text}</p>
        <ul className={styles.offers}>
          {offers.items.map(({ icon: Icon, title, text }, index) => (
            <li key={title}><Icon size={28} aria-hidden="true" /><h3>{['Gestión de redes', 'Marketing digital', 'Fotografía y contenido', 'Identidad de marca', 'Diseño de piezas'][index]}</h3><p>{text}</p></li>
          ))}
        </ul>
        <ul className={styles.problems} aria-label="Qué podemos ayudarte a ordenar">
          {problems?.items.map(item => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className={styles.gallery} aria-labelledby="gallery-title">
        <Illustration number={4} caption="Fotografía ilustrativa de RAÍZ, marca ficticia." />
        <div>
          <h2 id="gallery-title">Del producto a una <span>historia visual.</span></h2>
          <p>Fotografía, edición y piezas adaptadas a cada canal.</p>
          <Illustration number={2} caption="Galería estática de una marca ficticia. Los símbolos de reproducción son parte de la ilustración, no son videos reproducibles." />
        </div>
      </section>

      <section className={styles.proposal} aria-labelledby="desarrollo-title">
        <h2 id="desarrollo-title">Una propuesta clara, <span>desde el inicio.</span></h2>
        <ul className={styles.three}>
          {scopeFeatures?.items.map(item => <li key={item}><strong>{item.split(': ')[0]}:</strong> {item.split(': ').slice(1).join(': ')}</li>)}
        </ul>
        <p data-scope-note="">{scopeFeatures?.note}</p>
        <p className={styles.note}>Definimos objetivos y revisamos avances. No garantizamos seguidores ni ventas.</p>
        <p className={styles.plans} data-plans-link="">¿Buscas un plan? <Link href="/planes">Ver planes</Link></p>
      </section>

      <section className={styles.process} aria-labelledby="proceso-title">
        <h2 id="proceso-title">Así construimos una <span>presencia coherente.</span></h2>
        <p>{process.lead}</p>
        <ol>{process.steps.map(({ title }, index) => <li key={title}><b aria-hidden="true">{index + 1}</b><h3>{title}</h3></li>)}</ol>
      </section>

      <section className={styles.faq} aria-labelledby="preguntas-servicio-title">
        <h2 id="preguntas-servicio-title">Antes de comenzar.</h2>
        <div>{faq?.items.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      </section>
      <section className={styles.related} aria-labelledby="relacionados-title">
        <h2 id="relacionados-title">Conecta tu contenido con tu web o tienda.</h2>
        <Link href="/servicios/sitios-web">Webs corporativas e institucionales <ArrowRight size={18} aria-hidden="true" /></Link>
        <Link href="/servicios/ecommerce">E-commerce <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>
      <section className={styles.closing} aria-labelledby="quote-title" data-service-closing="">
        <div><h2 id="quote-title">Démosle una presencia clara a <span>tu marca.</span></h2><p>{cta.text}</p></div>
        <div className={styles.actions}>
          <Link href={contact} className={styles.primary}>Quiero una propuesta <ArrowRight size={18} aria-hidden="true" /></Link>
          {cta.whatsapp && <a href={whatsAppMessageUrl(cta.whatsapp)} target="_blank" rel="noopener noreferrer" className={styles.secondary}><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>}
        </div>
      </section>
    </div>
  );
}
