import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { FEATURED_PROJECTS } from '@/data/content';
import { CASE_STUDIES } from '@/data/cases';
import { ProjectImage } from '@/components/ProjectImage';
import { SectorNav } from './SectorNav';
import { PlansLink } from '../PlansLink';
import { ServiceDevelopment, ServiceFaq, ServiceIntro, ServiceQuote } from '../ServiceExtras';
import styles from './CustomLayouts.module.css';

/**
 * Restaurant page: the client's commercial copy (hero, audience, development options, scope process, FAQ, closing)
 * around the conceptual POS view and the real La Lupe project. La Lupe is only a website with its menu,
 * featured dishes and WhatsApp contact (data/cases.ts); no panels, bookings, payments or inventory are attributed to it.
 */
export function RestaurantLayout({ category }: { category: ServiceCategory }) {
  const { hero, process } = category;
  const project = FEATURED_PROJECTS.find(item => item.id === 'equipo-la-lupe');
  const lupe = CASE_STUDIES.find(item => item.slug === 'la-lupe');
  return (
    <div className={`${styles.root} ${styles.restaurant} container`}>
      <SectorNav slug={category.slug} label={category.label} />
      <header className={styles.restaurantHero}>
        <h1>{hero.title} <span>{hero.highlight}</span></h1>
        <p className={styles.heroLead}>{hero.lead}</p>
        <div className={styles.actions}>
          <Link href={`/contacto?servicio=${category.slug}`} className="btn btn-primary">{hero.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
          {hero.secondary && <Link href={hero.secondary.href} className="btn btn-secondary">{hero.secondary.label}</Link>}
        </div>
        <div className={styles.heroStage} data-art-3d="hero" data-tilt="">
          <Image src="/images/services/restaurantes/hero-ai.webp" alt="Vista conceptual del mockup actualizado: mesa 04 y paneles conectados de pedido, cocina y caja." width={2708} height={764} sizes="(max-width: 700px) 94vw, 1040px" priority />
        </div>
        <p className={styles.caption}>Vista conceptual · propuesta ilustrativa</p>
      </header>
      <ServiceIntro category={category} />
      <ServiceDevelopment category={category} />
      <section id="sistema" aria-labelledby="flow-title" className={styles.section}>
        <h2 id="flow-title">Del pedido al cierre, <span>sin perder el hilo.</span></h2>
        <ol className={styles.flow}>
          {category.flow?.steps.map(({ icon: Icon, title }) => <li key={title}><span><Icon size={26} aria-hidden="true" /></span><h3>{title}</h3></li>)}
        </ol>
        <div className={styles.artStage} data-art-3d="pos" data-tilt="">
          <Image src="/images/services/restaurantes/pos-ai.webp" alt={category.concept.alt} width={2752} height={1368} sizes="(max-width: 800px) 94vw, 1100px" />
        </div>
        <p className={styles.caption}>Vista conceptual · propuesta ilustrativa</p>
      </section>
      <PlansLink />
      {project && lupe && <section id="la-lupe" className={styles.reference} aria-labelledby="lupe-title">
        <div>
          <h2 id="lupe-title">Un proyecto que puedes conocer</h2>
          <h3>La Lupe</h3>
          <p>Desarrollamos una web para presentar la identidad del restaurante, su menú y sus platos destacados, con contacto por WhatsApp.</p>
          <p className={styles.illustrative} data-illustrative-note="">Las vistas de punto de venta, cocina y caja de esta página son propuestas ilustrativas: no forman parte del sitio de La Lupe ni muestran datos de un cliente real.</p>
          <div className={styles.actions}>
            {lupe.liveUrl && <a href={lupe.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Visitar la web de La Lupe <ExternalLink size={16} aria-hidden="true" /></a>}
            <Link href={`/casos/${lupe.slug}`} className={styles.projectLink}>Ver el caso de La Lupe <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className={styles.referenceImage}><ProjectImage src={project.image} alt="Captura real de la web de La Lupe: presentación del restaurante y platos destacados." fill sizes="(max-width: 760px) 90vw, 520px" /></div>
      </section>}
      <section aria-labelledby="process-title" className={styles.section}>
        <h2 id="process-title">{process.title}</h2>
        {process.lead && <p className={styles.sectionLead}>{process.lead}</p>}
        <ol className={styles.steps}>{process.steps.map(({ icon: Icon, title, text }) => <li key={title}><Icon size={30} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>
      <ServiceFaq category={category} />
      <ServiceQuote category={category} />
    </div>
  );
}
