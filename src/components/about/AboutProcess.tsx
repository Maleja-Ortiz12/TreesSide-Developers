import Link from 'next/link';
import { ArrowRight, Sprout } from 'lucide-react';
import { PROCESS_STEPS } from '@/data/content';
import { AboutProjects } from './AboutProjects';
import styles from './About.module.css';

export function AboutProcess() {
  return <section id="proceso" className={styles.process} aria-labelledby="about-process-title">
    <div className={styles.cream}>
      <div className="container">
        <h2 id="about-process-title">Así trabajamos contigo</h2>
        <ol className={styles.steps}>{PROCESS_STEPS.map((step,index) => <li key={step.step} className={styles.step} data-about-step=""><span className={styles.number} aria-hidden="true">{String(index+1).padStart(2,'0')}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol>
        <p className={styles.note}>El soporte y las mejoras posteriores se acuerdan según el proyecto</p>
      </div>
    </div>
    <section className={styles.trust} aria-labelledby="about-trust-title">
      <div className="container">
        <h2 id="about-trust-title">La confianza se construye con trabajo que puedes revisar</h2>
        <div className={styles.trustGrid}>
          <article className={styles.trustCard}>
            <h3><Link href="/proyectos">Explora los proyectos <ArrowRight size={22} aria-hidden="true" /></Link></h3>
            <AboutProjects data-about-projects="trust" className={styles.trustProjects} ids={['equipo-floraltech-e-commerce', 'equipo-uptownhair', 'equipo-entre-lanas-y-fragancias']} sizes="(max-width: 1100px) 116px, 13vw" />
            <Link href="/proyectos" className={styles.pill}>Ver proyectos <ArrowRight size={18} aria-hidden="true" /></Link>
          </article>
          <article className={styles.trustCard}>
            <h3><Link href="/equipo">Conoce a quienes construyen contigo <ArrowRight size={22} aria-hidden="true" /></Link></h3>
            <div className={styles.teamArt} aria-hidden="true"><Sprout size={96} strokeWidth={1} /></div>
            <p>Conoce al equipo y explora su participación en los proyectos.</p>
            <Link href="/equipo" className={styles.pill}>Conocer al equipo <ArrowRight size={18} aria-hidden="true" /></Link>
          </article>
        </div>
        <p className={styles.note}>Cada proyecto identifica su autoría y la participación del equipo</p>
      </div>
    </section>
    <section className={styles.closing} aria-labelledby="about-closing-title">
      <div className="container"><h2 id="about-closing-title">Conozcamos el próximo paso de tu negocio</h2><p>Cuéntanos qué necesitas y exploremos una solución</p><Link href="/contacto" className="btn btn-primary">Hablemos de tu proyecto <ArrowRight size={20} aria-hidden="true" /></Link></div>
    </section>
  </section>;
}
