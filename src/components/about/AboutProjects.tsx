import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FEATURED_PROJECTS, type Project } from '@/data/content';
import { caseHref } from '@/data/cases';
import { projectEvidenceLabel } from '@/lib/projectEvidence';
import styles from './About.module.css';

/** Existing catalog captures shown on /nosotros, with their intrinsic size so they render uncropped. */
const CAPTURES = {
  'equipo-la-lupe': { width: 1200, height: 833, alt: 'Captura del sitio web de La Lupe, restaurante de comida mexicana' },
  'equipo-bendita-gracia': { width: 1440, height: 900, alt: 'Captura del sitio web de Bendita Gracia, velas artesanales de cera de soya' },
  'equipo-emisoras-latinas': { width: 1033, height: 543, alt: 'Captura de Emisoras Latinas, plataforma de radio latina en vivo' },
  'equipo-ocho80': { width: 1918, height: 883, alt: 'Captura de Ocho80, plataforma de rifas y bingo digital' },
  'equipo-floraltech-e-commerce': { width: 1600, height: 836, alt: 'Captura de Floraltech E-Commerce, tienda en línea con carrito' },
  'equipo-uptownhair': { width: 1169, height: 643, alt: 'Captura de UptownHair, aplicación de reservas para salones de belleza' },
  'equipo-entre-lanas-y-fragancias': { width: 1365, height: 639, alt: 'Captura de Entre Lanas y Fragancias, tienda en línea y panel para tiendas textiles' },
} as const;

type CaptureId = keyof typeof CAPTURES;

/** Real catalog projects with their own provenance label and existing detail page (case study or catalog card). */
export function AboutProjects({ ids, className, sizes, ...data }: { ids: CaptureId[]; className: string; sizes: string; 'data-about-projects': string }) {
  const projects = ids.map(id => FEATURED_PROJECTS.find(project => project.id === id)).filter((project): project is Project => project !== undefined);
  return <ul className={`${styles.projects} ${className}`} {...data}>
    {projects.map(project => {
      const capture = CAPTURES[project.id as CaptureId], study = caseHref(project.title);
      return <li key={project.id} data-about-project={project.id}>
        <Link href={study ?? `/proyectos#${project.id}`} className={styles.project}>
          <span className={styles.shot}><Image src={project.image} alt={capture.alt} width={capture.width} height={capture.height} sizes={sizes} /></span>
          <span className={styles.projectCopy}>
            <strong>{project.title}</strong>
            <small>{projectEvidenceLabel(project)}</small>
            <span className={styles.projectCue}>{study ? 'Ver caso' : 'Ver proyecto'} <ArrowRight size={14} aria-hidden="true" /></span>
          </span>
        </Link>
      </li>;
    })}
  </ul>;
}
