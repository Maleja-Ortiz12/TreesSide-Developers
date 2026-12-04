import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import type { ExperienceCapture } from './teamSummary';
import styles from './TeamRedesign.module.css';

/** Hero: copy on the left, the existing technological tree on the right with discreet member initials. */
export function TeamHero({ initials }: { initials: string[] }) {
  return (
    <section id="equipo-portada" className={styles.hero} aria-labelledby="team-title">
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <h1 id="team-title">Distintas mentes.<br /><span>Un mismo propósito</span></h1>
          <p>Conoce a las personas que conectan desarrollo, datos y automatización</p>
          <div className={styles.actions}>
            <a href="#equipo" className="btn btn-primary">Conocer al equipo <ArrowDown size={19} aria-hidden="true" /></a>
            <Link href="/proyectos" className={`btn btn-secondary ${styles.outlineDark}`}>Ver proyectos <ArrowRight size={19} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className={styles.heroArt}>
          <Image src="/images/mockup/tree.webp" alt="" width={946} height={612} priority className={styles.tree}
            sizes="(max-width: 860px) 92vw, 48vw" />
          {/* Decorative initials; the members are named in full in the next section. */}
          <ul className={styles.initials} data-team-initials="" aria-hidden="true">
            {initials.map(value => <li key={value}>{value}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

const CAPABILITIES = [
  {
    title: 'Web y aplicaciones', icon: 'window',
    description: 'Sitios, plataformas y aplicaciones móviles con React, Next.js, NestJS, Laravel y Flutter, además de videojuegos con Unity y una visión de seguridad.',
  },
  {
    title: 'Datos e integraciones', icon: 'database',
    description: 'Modelado de bases de datos relacionales con SQL, MySQL y PostgreSQL, APIs REST con Node.js y .NET, y análisis de datos con Python y Power BI.',
  },
  {
    title: 'Automatización e IA', icon: 'cubes',
    description: 'Flujos con n8n, robots de software con UiPath e integración de inteligencia artificial con OpenAI y Azure OpenAI para resolver tareas reales.',
  },
] as const;

function CapabilityIcon({ icon }: { icon: (typeof CAPABILITIES)[number]['icon'] }) {
  const common = { width: 72, height: 72, viewBox: '0 0 72 72', 'aria-hidden': true, focusable: false, className: styles.capabilityIcon } as const;
  const gradient = <defs><linearGradient id={`team-cap-${icon}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8dfccf" /><stop offset="1" stopColor="#1b8f62" /></linearGradient></defs>;
  const fill = `url(#team-cap-${icon})`;
  if (icon === 'window') return <svg {...common}>{gradient}
    <rect x="10" y="16" width="52" height="40" rx="8" fill="#0b3527" stroke={fill} strokeWidth="2.5" />
    <path d="M10 26h52" stroke={fill} strokeWidth="2" />
    <circle cx="17" cy="21" r="2" fill="#8dfccf" /><circle cx="23" cy="21" r="2" fill="#8dfccf" /><circle cx="29" cy="21" r="2" fill="#8dfccf" />
    <path d="M30 34l-6 6 6 6M42 34l6 6-6 6M38 32l-4 16" stroke="#8dfccf" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>;
  if (icon === 'database') return <svg {...common}>{gradient}
    {[46, 34, 22].map(y => <g key={y}>
      <path d={`M16 ${y}v8c0 4 9 7 20 7s20-3 20-7v-8`} fill="#0b3527" stroke={fill} strokeWidth="2.5" />
      <ellipse cx="36" cy={y} rx="20" ry="7" fill="#0f4532" stroke={fill} strokeWidth="2.5" />
    </g>)}
    <circle cx="48" cy="58" r="1.8" fill="#8dfccf" /><circle cx="48" cy="46" r="1.8" fill="#8dfccf" />
  </svg>;
  return <svg {...common}>{gradient}
    <path d="M36 24v12M36 36l-14 10M36 36l14 10" stroke="#8dfccf" strokeWidth="2.2" strokeLinecap="round" />
    {[[36, 16], [20, 48], [52, 48]].map(([x, y]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
      <path d="M0-10l10 5v10L0 10l-10-5V-5z" fill="#0f4532" stroke={fill} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M-10-5L0 0l10-5M0 0v10" stroke={fill} strokeWidth="1.6" fill="none" />
    </g>)}
  </svg>;
}

/** Three capability blocks summarising the published experience of the members. */
export function TeamCapabilities() {
  return (
    <section id="equipo-capacidades" className={styles.capabilitiesSection} aria-labelledby="team-capabilities-title">
      <div className="container">
        <h2 id="team-capabilities-title">Capacidades que se complementan</h2>
        <div className={styles.capabilityGrid}>
          {CAPABILITIES.map(item => (
            <article key={item.title} className={styles.capability}>
              <CapabilityIcon icon={item.icon} />
              <div><h3>{item.title}</h3><p>{item.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Experience: real captures from the catalog, each with its provenance label. */
export function TeamExperience({ captures }: { captures: ExperienceCapture[] }) {
  return (
    <section id="equipo-experiencia" className={styles.experience} aria-labelledby="team-experience-title">
      <div className={`container ${styles.experienceInner}`}>
        <div className={styles.experienceCopy}>
          <h2 id="team-experience-title">Conoce la experiencia detrás del equipo</h2>
          <p>Explora su formación, tecnologías y participación en proyectos</p>
          <div className={styles.actions}>
            <a href="#equipo" className="btn btn-primary">Explorar perfiles <ArrowUpRight size={19} aria-hidden="true" /></a>
            <Link href="/proyectos" className={`btn ${styles.outlineLight}`}>Ver proyectos <ArrowRight size={19} aria-hidden="true" /></Link>
          </div>
          <p className={styles.provenanceNote}>Cada captura indica su origen. Los proyectos personales y la experiencia laboral de cada integrante no se presentan como proyectos de TreesSet Developers.</p>
        </div>
        <ul className={styles.captures} aria-label="Capturas de proyectos reales">
          {captures.map(capture => (
            <li key={capture.id} data-experience-project={capture.id}>
              <Link href={capture.href} className={styles.captureLink}>
                <figure>
                  <span className={styles.captureFrame}>
                    <Image src={capture.image} alt={capture.alt} width={capture.width} height={capture.height} loading="lazy"
                      sizes="(max-width: 860px) 45vw, 24vw" />
                  </span>
                  <figcaption><strong>{capture.title}</strong> <span>{capture.label}</span></figcaption>
                </figure>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Closing call to action before the current footer. */
export function TeamClosingCta() {
  return (
    <section id="equipo-cierre" className={styles.closing} aria-labelledby="team-closing-title">
      <div className={`container ${styles.closingInner}`}>
        <h2 id="team-closing-title">Tu próxima idea la construimos contigo</h2>
        <Link href="/contacto" className="btn btn-primary">Hablemos de tu proyecto <MessageCircle size={19} aria-hidden="true" /></Link>
        <Image src="/images/mockup/tree.webp" alt="" width={946} height={612} loading="lazy" className={styles.closingTree} sizes="320px" />
      </div>
    </section>
  );
}
