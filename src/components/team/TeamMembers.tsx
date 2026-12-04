'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ChevronRight } from 'lucide-react';
import type { MemberView } from './teamSummary';
import styles from './TeamRedesign.module.css';

/**
 * Member cards with the existing profile view: "Ver perfil" focuses one member in place and reveals the
 * complete profile; "Volver al equipo" (or Escape) returns to the grid and to the button that opened it.
 */
export function TeamMembers({ members }: { members: MemberView[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);
  const previousSelection = useRef<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (selected !== null) {
      section.current?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
      backButton.current?.focus({ preventScroll: true });
    } else if (previousSelection.current !== null) {
      const trigger = triggers.current[previousSelection.current];
      trigger?.focus({ preventScroll: true });
      trigger?.scrollIntoView({ block: 'center', behavior: 'auto' });
    }
    previousSelection.current = selected;
  }, [selected]);

  useEffect(() => {
    if (selected === null) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelected(null); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [selected]);

  return (
    <section id="equipo" className={styles.members} aria-labelledby="team-members-title" ref={section}>
      <div className={`container ${styles.membersInner}`}>
        <h2 id="team-members-title" className={styles.membersTitle}>Personas detrás de cada solución</h2>
        <div className={styles.memberGrid} data-team-members="" data-focused={selected !== null}>
          {selected !== null && <div className={styles.toolbar}>
            <button type="button" ref={backButton} className={styles.backButton} onClick={() => setSelected(null)}>
              <ArrowLeft size={18} aria-hidden="true" /> Volver al equipo
            </button>
            <span className={styles.viewLabel}>Perfil del integrante</span>
          </div>}
          {members.map((member, index) => {
            const active = selected === index;
            const profileId = `team-profile-${index + 1}`;
            return (
              <article key={member.portfolio} hidden={selected !== null && !active} data-member-card="" data-selected={active}
                className={styles.memberCard} aria-labelledby={`team-name-${index + 1}`}>
                <div className={styles.summary}>
                  <div className={styles.portraitStage} data-summary-media="" data-shape={member.shape}>
                    <span className={styles.shape} aria-hidden="true"><i /><i /><i /></span>
                    <span className={styles.portraitRing}>
                      <span className={styles.initialsFallback} aria-hidden="true">{member.initials}</span>
                      <Image src={member.photo} alt={member.name} width={384} height={384} loading="lazy" sizes="140px"
                        className={styles.portrait} style={{ objectFit: member.photoFit }} />
                    </span>
                  </div>
                  <div className={styles.summaryCopy}>
                    <h3 id={`team-name-${index + 1}`}>{member.name}</h3>
                    <p className={styles.role}>{member.role}</p>
                    <p className={styles.contribution}>{member.contribution}</p>
                    <ul className={styles.capabilities} data-member-capabilities="" aria-label={`Capacidades principales de ${member.name}`}>
                      {member.capabilities.map(capability => <li key={capability}>{capability}</li>)}
                    </ul>
                    <ul className={styles.highlights} data-member-projects="" aria-label={`Proyectos de ${member.name}`}>
                      {member.highlights.map(project => <li key={project.name}>
                        <Link href={project.href} className={styles.highlightLink}>{project.name}</Link> <span>{project.label}</span>
                      </li>)}
                    </ul>
                    <div className={styles.cardActions}>
                      <button type="button" ref={node => { triggers.current[index] = node; }} className={`btn btn-primary ${styles.profileButton}`}
                        aria-expanded={active} aria-controls={profileId}
                        aria-label={`${active ? 'Volver al equipo desde el perfil' : 'Ver perfil'} de ${member.name}`}
                        onClick={() => setSelected(active ? null : index)}>
                        {active ? 'Volver al equipo' : 'Ver perfil'} <ChevronRight size={17} aria-hidden="true" />
                      </button>
                      <a href={member.portfolio} target="_blank" rel="noopener noreferrer" className={styles.portfolioLink}
                        aria-label={`Ver portafolio de ${member.name} (abre en otra pestaña)`}>
                        Portafolio <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                <div id={profileId} hidden={!active} className={styles.profile} role="region" aria-label={`Perfil completo de ${member.name}`}>
                  <Image src={member.photo} alt={member.name} width={384} height={384} loading="lazy" sizes="(max-width: 560px) 70vw, 240px"
                    className={styles.profilePortrait} style={{ objectFit: member.photoFit }} />
                  <div><h4>Biografía</h4><p>{member.description}</p><p>{member.passion}</p></div>
                  <div><h4>Tecnologías</h4>
                    <ul className={styles.skills} aria-label={`Tecnologías de ${member.name}`}>
                      {member.skills.map(skill => <li key={skill}>{skill}</li>)}
                    </ul>
                  </div>
                  <div><h4>Áreas de aporte</h4>
                    <ul className={styles.list}>{member.contributions.map(item => <li key={item}>{item}</li>)}</ul>
                  </div>
                  <div><h4>Formación</h4><p>{member.education}</p></div>
                  <div><h4>Proyectos del portafolio</h4>
                    <ul className={styles.projectList}>{member.projects.map(project => (
                      <li key={project.name}>
                        <strong><Link href={project.href}>{project.name}</Link></strong>
                        <span className={styles.label}>{project.label}</span>
                        <p>{project.description}</p>
                      </li>
                    ))}</ul>
                  </div>
                  <div><h4>Enlaces externos</h4>
                    <ul className={styles.externalLinks}>
                      <li><a href={member.portfolio} target="_blank" rel="noopener noreferrer">Portafolio de {member.name} <ArrowUpRight size={15} aria-hidden="true" /></a></li>
                      {member.projects.filter(project => project.link).map(project => (
                        <li key={project.name}><a href={project.link} target="_blank" rel="noopener noreferrer">{project.name} <ArrowUpRight size={15} aria-hidden="true" /></a></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
