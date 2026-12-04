import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Laptop, Layers, Lightbulb, Target, Sprout } from 'lucide-react';
import { AboutProjects } from './AboutProjects';
import styles from './About.module.css';

const VALUES = [
  { title: 'Acercar la tecnología', description: 'Soluciones ajustadas a la etapa de cada negocio.', Icon: Laptop },
  { title: 'Simplificar el trabajo', description: 'Procesos claros y menos tareas repetitivas.', Icon: Layers },
  { title: 'Innovar con propósito', description: 'Tecnología útil para necesidades reales.', Icon: Lightbulb },
];

export function AboutMockup() {
  return <section id="nosotros-intro" className={styles.about}>
    <div className={`container ${styles.hero}`}>
      <div className={styles.copy}>
        <h1>Somos las raíces detrás de tu próxima <span>gran idea</span></h1>
        <p>Creamos soluciones digitales para negocios que quieren avanzar. Acordamos contigo objetivos, entregables y etapas</p>
        <div className={styles.actions}>
          <Link href="/equipo" className="btn btn-primary">Conocer al equipo <ArrowRight size={20} aria-hidden="true" /></Link>
          <Link href="/proyectos" className={styles.secondary}>Ver nuestro trabajo <ArrowRight size={20} aria-hidden="true" /></Link>
        </div>
      </div>
      <Image src="/images/mockup/tree.webp" alt="Árbol tecnológico de TreesSet" width={946} height={612} priority className={styles.tree} sizes="(max-width: 700px) 90vw, 45vw" />
    </div>
    <nav aria-label="Conoce TreesSet" className={styles.access}>
      <ul data-about-stats="" className={`container ${styles.stats}`}>
        {[["Proyectos revisables", "/proyectos"], ["La Lupe · Ver desarrollo", "/casos/la-lupe"], ["Conoce al equipo", "/equipo"]].map(([label, href]) => <li key={href}><Link href={href}>{label}<ArrowRight size={18} aria-hidden="true" /></Link></li>)}
      </ul>
    </nav>
    <section id="sobre-nosotros" className={styles.cream} aria-labelledby="about-who-title">
      <div className="container">
        <div className={styles.who}>
          <div><h2 id="about-who-title">Tecnología creada en Colombia para negocios que quieren avanzar</h2>
            <p>Ayudamos a restaurantes, comercios y emprendimientos a presentar su oferta, recibir consultas, vender por internet y organizar su operación</p></div>
          <figure className={styles.capture}>
            <AboutProjects data-about-projects="intro" className={styles.introProjects} ids={['equipo-la-lupe', 'equipo-bendita-gracia', 'equipo-emisoras-latinas', 'equipo-ocho80']} sizes="(max-width: 700px) 45vw, 22vw" />
            <figcaption>Capturas de proyectos de nuestro catálogo <Link href="/proyectos">Ver todos los proyectos <ArrowRight size={16} aria-hidden="true" /></Link></figcaption>
          </figure>
        </div>
        <h2 className={styles.valuesTitle}>Lo que nos mueve</h2>
        <div className={styles.values}>{VALUES.map(({title, description, Icon}) => <article key={title} className={styles.value} data-about-value=""><Icon size={32} strokeWidth={1.5} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
      </div>
    </section>
    <section id="mision-vision" className={styles.purpose} aria-labelledby="mission-vision-title">
      <div className="container">
        <h2 id="mission-vision-title" className={styles.global}>Desde Colombia, con visión global</h2>
        <div className={styles.purposeGrid}>
          <article className={styles.purposeCard}><Target size={38} strokeWidth={1.5} aria-hidden="true" /><div><h3>Misión</h3><p>Crear software a medida, útil y accesible para ayudar a los negocios a atraer clientes, organizar su operación y automatizar tareas</p></div></article>
          <article className={styles.purposeCard}><Sprout size={38} strokeWidth={1.5} aria-hidden="true" /><div><h3>Visión</h3><p>Crecer como estudio de software colombiano y llevar nuestras soluciones a nuevos mercados</p></div></article>
        </div>
      </div>
    </section>
    <p className={styles.provenance}>La experiencia se respalda con <Link href="/proyectos">proyectos revisables</Link>. Los proyectos personales y los realizados como empleados de otras empresas no se presentan como contratos de TreesSet Developers.</p>
  </section>;
}
