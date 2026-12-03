'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ProjectImage } from './ProjectImage';
import { ArrowLeft, ArrowRight, Maximize2, Pause, Play } from 'lucide-react';
import type { Project } from '@/data/content';
import styles from './ProjectSpotlight.module.css';

export function ProjectSpotlight({ projects, onOpen, suspended = false, groupOf }: { projects: Project[]; onOpen: (project: Project) => void; suspended?: boolean; groupOf?: (project: Project) => string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  // Preserve the pointer's intent before focus pauses rotation.
  const pointerIntent = useRef<boolean | null>(null);
  const indicators = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = indicators.current;
    const active = strip?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (strip && active) strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
  }, [index, projects.length]);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const respectMotion = () => { if (motion.matches) setPaused(true); };
    const trackVisibility = () => setVisible(!document.hidden);
    respectMotion();
    trackVisibility();
    motion.addEventListener('change', respectMotion);
    document.addEventListener('visibilitychange', trackVisibility);
    return () => {
      motion.removeEventListener('change', respectMotion);
      document.removeEventListener('visibilitychange', trackVisibility);
    };
  }, []);

  const running = !paused && visible && !suspended && projects.length > 1;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % projects.length), 5000);
    return () => window.clearTimeout(timer);
  }, [running, index, projects.length]);
  if (!projects.length) return null;
  const project = projects[index % projects.length];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const openLink = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.pushState(null, '', `#${project.id}`);
    onOpen(project);
  };
  const navigate = (step: number) => setIndex(current => (current + step + projects.length) % projects.length);

  return (
    <div className={styles.spotlight} role="region" aria-label="Proyecto en primer plano" aria-roledescription="carrusel"
      onFocusCapture={() => setPaused(true)}>
      <div className={styles.topline}>
        <span>EN PRIMER PLANO</span>
        <span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
      </div>
      <div key={project.id} className={styles.scene}>
        <div className={styles.hologram}>
          <span className={styles.halo} aria-hidden="true" />
          <span className={styles.orbit} aria-hidden="true" />
          {projects.length > 1 && <button className={`${styles.preview} ${styles.previousPreview}`} onClick={() => navigate(-1)} aria-label="Vista previa del proyecto anterior">
            <Image src={previous.image} alt="" fill sizes="180px" style={{ objectFit: 'contain' }} />
            <span>{previous.title}</span>
          </button>}
          <div className={styles.depthLayer}>
            <div className={styles.floatLayer}>
              <a href={`/proyectos#${project.id}`} data-carousel-item="" className={styles.visual} onClick={openLink} aria-label="Ver detalles del proyecto destacado">
                <ProjectImage src={project.image} alt={`Vista de ${project.title}`} fill sizes="(max-width: 850px) 85vw, 48vw" style={{ objectFit: 'contain' }} />
                <span className={styles.zoom}><strong>{project.title}</strong><Maximize2 size={18} aria-hidden="true" /></span>
              </a>
            </div>
          </div>
          {projects.length > 2 && <button className={`${styles.preview} ${styles.nextPreview}`} onClick={() => navigate(1)} aria-label="Vista previa del proyecto siguiente">
            <Image src={next.image} alt="" fill sizes="180px" style={{ objectFit: 'contain' }} />
            <span>{next.title}</span>
          </button>}
        </div>
        <div className={styles.info} aria-live={running ? 'off' : 'polite'} aria-atomic="true">
          <span className={styles.category}>{groupOf ? groupOf(project) : project.category}</span>
          <h2>{project.title}</h2>
          <p className={styles.description}>{project.description}</p>
          {project.imageLabel && <p className={styles.note}>{project.imageLabel}</p>}
          <button className={styles.cta} onClick={() => onOpen(project)}>Ver proyecto <ArrowRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
      <div className={styles.indicators} ref={indicators} data-project-indicators="" aria-label="Elegir proyecto">{projects.map((item, i) => <button key={item.id} onClick={() => setIndex(i)} aria-label={`Mostrar ${item.title}`} aria-pressed={i === index} />)}</div>
      <p className={styles.position} data-project-position="" aria-live={running ? 'off' : 'polite'}>{index + 1} / {projects.length}</p>
      <div className={styles.navigation}>
        <p>{paused ? 'Explora a tu ritmo.' : 'Cada 5 segundos, una nueva historia.'}</p>
        <div className={styles.controls}>
          <button
            onPointerDown={() => { pointerIntent.current = !paused; }}
            onPointerCancel={() => { pointerIntent.current = null; }}
            onBlur={() => { pointerIntent.current = null; }}
            onClick={() => {
              setPaused(pointerIntent.current ?? !paused);
              pointerIntent.current = null;
            }} disabled={projects.length < 2}
            aria-label={paused ? 'Reanudar cambio automático' : 'Pausar cambio automático'}>
            {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
          </button>
          <button onClick={() => navigate(-1)} disabled={projects.length < 2} aria-label="Proyecto anterior"><ArrowLeft size={20} aria-hidden="true" /></button>
          <button onClick={() => navigate(1)} disabled={projects.length < 2} aria-label="Proyecto siguiente"><ArrowRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}
