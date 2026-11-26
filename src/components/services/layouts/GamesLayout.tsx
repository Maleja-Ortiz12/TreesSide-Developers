import Image from 'next/image';
import Link from 'next/link';
import { Gamepad2 } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { SectorNav } from './SectorNav';
import { PlansLink } from '../PlansLink';
import { ServiceDevelopment, ServiceFaq, ServiceIntro, ServiceQuote, ServiceReferences } from '../ServiceExtras';
import styles from './CustomLayouts.module.css';

const ART = '/images/services/videojuegos';
/** Card art for the offers, in the order of `offers.items`. */
const OFFER_ART = ['web', 'prototipo', 'interactivo'];
const EXPLORATION = [
  ['islas', 'islas con cascadas y ruinas'],
  ['cueva', 'cueva de cristales luminosos'],
  ['portal', 'plataforma y portal sobre el vacío'],
];

/**
 * Video game page following its mockup (hero art, offer cards, mechanics, process, conceptual exploration), with its copy
 * in data/serviceCategories/videojuegos.ts and the shared commercial sections: audience and problems, what can be
 * developed, verified team projects, FAQ and the quote closing.
 */
export function GamesLayout({ category }: { category: ServiceCategory }) {
  const { hero, offers, flow, process } = category;
  return (
    <div className={`${styles.root} container`}>
      <SectorNav slug={category.slug} label={category.label} />
      <header className={styles.gameHero}>
        <div>
          <h1>{hero.title} <span>{hero.highlight}</span></h1>
          <p className={styles.gameLead}>{hero.lead}</p>
          <div className={styles.actions}>
            <Link href={`/contacto?servicio=${category.slug}`} className="btn btn-primary"><Gamepad2 size={20} aria-hidden="true" /> {hero.cta}</Link>
            {hero.secondary && <Link href={hero.secondary.href} className="btn btn-secondary">{hero.secondary.label}</Link>}
          </div>
        </div>
        <div>
          <div className={styles.heroStage} data-art-3d="hero" data-tilt=""><Image src={`${ART}/hero.webp`} alt="Islas flotantes, cascadas y un árbol luminoso de un mundo de videojuego conceptual." width={960} height={680} priority /></div>
          <p className={styles.caption}>Arte e interfaces conceptuales.</p>
        </div>
      </header>
      <ServiceIntro category={category} />
      <section id="posibilidades" className={styles.section} aria-labelledby="offers-title">
        <h2 id="offers-title">{offers.title}</h2>
        <div className={styles.offerGrid}>{offers.items.map(({ icon: Icon, title, text }, index) => <article key={title} className={styles.offerCard}><Image src={`${ART}/${OFFER_ART[index] ?? OFFER_ART[0]}.webp`} alt="" width={600} height={340} /><Icon size={42} strokeWidth={1.5} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <ServiceDevelopment category={category} />
      {flow && <section className={styles.section} aria-labelledby="mechanics-title">
        <h2 id="mechanics-title">{flow.title}</h2>
        <div className={styles.mechanics}>
          <div><div className={styles.artStage} data-art-3d="gameplay" data-tilt=""><Image src={`${ART}/gameplay.webp`} alt="Vista conceptual de un personaje en una plataforma entre islas flotantes, con controles de juego y un portal luminoso." width={1020} height={420} sizes="(max-width: 700px) 94vw, 650px" /></div><p className={styles.caption}>Vista conceptual</p></div>
          <ul className={styles.mechanicsList}>{flow.steps.map(({ icon: Icon, title, text }) => <li key={title}><Icon size={30} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
        </div>
      </section>}
      <PlansLink />
      <ServiceReferences category={category} />
      <section className={styles.section} aria-labelledby="process-title">
        <h2 id="process-title">{process.title}</h2>
        {process.lead && <p className={styles.gameLead}>{process.lead}</p>}
        <ol className={`${styles.steps} ${styles.gameSteps}`}>{process.steps.map(({ icon: Icon, title, text }) => <li key={title}><Icon size={30} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>
      <section className={styles.exploration} aria-labelledby="exploration-title">
        <div><small>Exploración visual · Vista conceptual</small><h2 id="exploration-title">Aventura en islas flotantes</h2><p>Ilustraciones de un posible juego de exploración y plataformas; no corresponden a un juego publicado.</p></div>
        {EXPLORATION.map(([art, alt]) => <Image key={art} src={`${ART}/${art}.webp`} alt={`Vista conceptual: ${alt}.`} width={420} height={240} />)}
      </section>
      <ServiceFaq category={category} />
      <ServiceQuote category={category} />
    </div>
  );
}
