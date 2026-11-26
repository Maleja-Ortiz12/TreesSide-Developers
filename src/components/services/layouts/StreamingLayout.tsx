import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { PlansLink } from '../PlansLink';
import { ServiceDevelopment, ServiceFaq, ServiceIntro, ServiceQuote, ServiceReferences } from '../ServiceExtras';
import { SectorNav } from './SectorNav';
import styles from './StreamingLayout.module.css';

/**
 * Streaming page following its updated mockup (hero art, option cards, conceptual portal, process), around the shared
 * commercial sections: audience and problems, what can be developed, verified team projects, FAQ and the quote closing.
 * The shared HomeClosing footer comes from the parent SitePage.
 */
export function StreamingLayout({ category }: { category: ServiceCategory }) {
  const { hero, offers, concept, process } = category;
  return (
    <div className={`${styles.root} container`}>
      <SectorNav slug={category.slug} label={category.label} />
      <header className={styles.hero} aria-labelledby="streaming-title">
        <div className={styles.heroCopy}>
          {/* One sentence per line, as drawn in the mockup. */}
          <h1 id="streaming-title">{(hero.title.match(/[^.]+\./g) ?? []).map(line => <span key={line}>{`${line.trim()} `}</span>)}<span className={styles.highlight}>{hero.highlight}</span></h1>
          <p className={styles.lead}>{hero.lead}</p>
        </div>
        <div className={styles.heroStage} data-art-3d="hero" data-tilt="">
          <Image src="/images/services/streaming/hero-ai.webp" alt="Micrófono de estudio con ondas de audio junto a un reproductor de video en vivo." width={2160} height={992} sizes="(max-width: 800px) 94vw, 640px" priority />
        </div>
      </header>

      <ServiceIntro category={category} />

      {/* S5: a web that embeds the current provider's player versus a custom streaming platform. */}
      <section id="opciones" aria-labelledby="opciones-title" className={styles.section}>
        <h2 id="opciones-title" className={styles.underlined}>{offers.title}</h2>
        {offers.lead && <p className={styles.sectionLead}>{offers.lead}</p>}
        <ul className={styles.capabilities}>
          {offers.items.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <div className={styles.stepHead}><Icon size={30} strokeWidth={1.6} aria-hidden="true" /><h3>{title}</h3></div>
              {text && <p>{text}</p>}
            </li>
          ))}
        </ul>
      </section>

      <ServiceDevelopment category={category} />

      <section id="vista-conceptual" aria-labelledby="vista-conceptual-title" className={styles.concept}>
        <div className={styles.artStage} data-art-3d="concept" data-tilt="">
          <Image src="/images/services/streaming/concept-ai.webp" alt={concept.alt} width={2772} height={1328} sizes="(max-width: 900px) 94vw, 760px" />
        </div>
        <div className={styles.conceptCopy}>
          <h2 id="vista-conceptual-title" className={styles.pill}>{concept.title}</h2>
          <p>{concept.text}</p>
        </div>
      </section>

      <PlansLink />

      <ServiceReferences category={category} />

      <section id="proceso" aria-labelledby="proceso-title" className={styles.section}>
        <h2 id="proceso-title" className={styles.trailing}>{process.title}</h2>
        {process.lead && <p className={styles.sectionLead}>{process.lead}</p>}
        <ol className={styles.steps}>
          {process.steps.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <div className={styles.stepHead}><Icon size={30} strokeWidth={1.6} aria-hidden="true" /><h3>{title}</h3></div>
              <p>{text}</p>
              <ArrowRight className={styles.arrow} size={22} aria-hidden="true" />
            </li>
          ))}
        </ol>
      </section>

      <ServiceFaq category={category} />
      <ServiceQuote category={category} />
    </div>
  );
}
