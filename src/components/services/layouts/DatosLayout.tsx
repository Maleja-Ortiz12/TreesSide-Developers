import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BarChart3, Database, FileText, Link2, Search, SlidersHorizontal, Users } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { FEATURED_PROJECTS } from '@/data/content';
import { serviceCategory } from '@/data/serviceCategories';
import { ProjectImage } from '@/components/ProjectImage';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './DatosLayout.module.css';

const journey = [
  { title: 'Reunir', text: 'Reunimos los datos de las fuentes acordadas, según sus accesos.', image: 3 },
  { title: 'Entender', text: 'Organizamos la información y definimos indicadores contigo.', image: 2 },
  { title: 'Explorar', text: 'Consulta la información con filtros para responder tus preguntas.', image: 4 },
];
const features = [
  { title: 'Limpieza y organización', icon: Database },
  { title: 'Conexión de fuentes', icon: Link2 },
  { title: 'Reportes a medida', icon: BarChart3 },
  { title: 'Tableros con filtros', icon: SlidersHorizontal },
  { title: 'Análisis exploratorio', icon: Search },
  { title: 'Vistas y accesos', icon: Users },
];
const referenceTitles = ['Dashboard BI · Superstore', 'EDA · Renta Ciudadana', 'Ventas de Cafetería'];

function Illustration({ number, priority = false }: { number: number; priority?: boolean }) {
  return (
    <figure className={styles.visual}>
      <Image
        src={`/images/services/datos/datos-${number}.webp`}
        alt={`Vista conceptual: ${['reportes en computador y celular', 'resumen de ventas e indicadores', 'fuentes de información', 'reporte con filtros', 'ventas por periodo y región'][number - 1]}. Datos de ejemplo.`}
        width={1536}
        height={1024}
        priority={priority}
        sizes="(max-width: 760px) 92vw, (max-width: 1100px) 60vw, 700px"
      />
      <figcaption>Datos de ejemplo · Ilustración, no una aplicación interactiva</figcaption>
    </figure>
  );
}

export function DatosLayout({ category }: { category: ServiceCategory }) {
  const contact = enquiryHref({ servicio: category.slug });
  const faq = category.faq;
  const projects = category.references?.projectIds.map(id => FEATURED_PROJECTS.find(project => project.id === id));
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq?.items.map(({ question, answer }) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <div className={styles.root}>
      <header className={`${styles.dark} ${styles.hero}`}>
        <div className={styles.inner}>
          <nav aria-label="Ruta de navegación" className={styles.crumbs}>
            <Link href="/">Inicio</Link><span aria-hidden="true">/</span>
            <Link href="/servicios">Servicios</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Datos y analítica</span>
          </nav>
          <div className={styles.split}>
            <div>
              <p className={styles.kicker}>DATOS Y ANALÍTICA</p>
              <h1>Tus datos, más claros. Tus decisiones, <span>mejor informadas.</span></h1>
              <p className={styles.lead}>Conectamos y organizamos tu información para crear reportes e indicadores que tu equipo pueda consultar.</p>
              <div className={styles.actions}>
                <Link className={styles.primary} href={contact}>Cotizar reportes y tableros <ArrowRight size={18} aria-hidden="true" /></Link>
                <a className={styles.secondary} href="#ejemplos">Explorar ejemplos</a>
              </div>
            </div>
            <Illustration number={1} priority />
          </div>
          <ul className={styles.benefits}>
            {[['Información organizada', Database], ['Indicadores definidos contigo', BarChart3], ['Reportes fáciles de consultar', FileText]].map(([label, Icon]) => {
              const Glyph = Icon as typeof Database;
              return <li key={String(label)}><Glyph aria-hidden="true" />{String(label)}</li>;
            })}
          </ul>
        </div>
      </header>

      <section id="ejemplos" className={styles.cream} aria-labelledby="journey-title">
        <div className={styles.inner}>
          <h2 id="journey-title">De archivos dispersos a respuestas que puedes explorar.</h2>
          <ol className={styles.three}>
            {journey.map(({ title, text, image }, index) => (
              <li className={styles.card} key={title}>
                <h3><span className={styles.number}>0{index + 1}</span>{title}</h3>
                <p>{text}</p><Illustration number={image} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.dark} aria-labelledby="questions-title">
        <div className={`${styles.inner} ${styles.split}`}>
          <div>
            <h2 id="questions-title">Empieza por las preguntas de tu negocio.</h2>
            <ul className={styles.questions}>
              {['¿Qué productos se venden más?', '¿Cómo cambian las ventas por periodo?', '¿Dónde se concentran los resultados?'].map(question => <li key={question}>{question}</li>)}
            </ul>
            <p className={styles.note}>Los indicadores se definen según tus datos y objetivos.</p>
          </div>
          <Illustration number={5} />
        </div>
      </section>

      <section className={styles.cream} aria-labelledby="features-title">
        <div className={styles.inner}>
          <h2 id="features-title">Lo que podemos construir contigo.</h2>
          <ul className={styles.features}>
            {features.map(({ title, icon: Icon }, index) => (
              <li className={styles.feature} key={title}>
                <Icon aria-hidden="true" />
                <div><h3>{title}</h3><p>{category.scopeFeatures?.items[index].split(':').slice(1).join(':').trim()}</p></div>
              </li>
            ))}
          </ul>
          <p className={styles.note}>La actualización automática depende de las fuentes y los accesos disponibles. Licencias y costos externos se detallan en la propuesta.</p>
          <p data-plans-link="" className={styles.note}>¿Buscas un plan? <Link href="/planes">Ver planes</Link></p>
          <section aria-labelledby="relacionados-title" className={styles.note}>
            <h3 id="relacionados-title">Servicios relacionados</h3>
            <div className={styles.related}>{category.related?.slugs.map(slug => <Link key={slug} href={`/servicios/${slug}`}>{serviceCategory(slug)?.label}</Link>)}</div>
          </section>
        </div>
      </section>

      <section className={styles.mint} aria-labelledby="references-title">
        <div className={`${styles.inner} ${styles.references}`}>
          <div><h2 id="references-title">Experiencia que puedes revisar.</h2><p>Ejercicios personales de análisis de Jorge Luis Puentes Brochero. No son proyectos para clientes.</p></div>
          {projects?.map((project, index) => project && (
            <article className={styles.reference} key={project.id}>
              <p className={styles.tag}>EJERCICIO PERSONAL</p>
              <div className={styles.projectImage}><ProjectImage src={project.image} alt={`Vista conceptual de ${project.title}`} fill sizes="(max-width: 760px) 90vw, 320px" /></div>
              <h3>{referenceTitles[index]}</h3>
              <p className={styles.note}>Vista conceptual</p>
              <Link href={`/proyectos#${project.id}`}>Ver proyecto <ArrowRight size={16} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.dark} aria-labelledby="process-title">
        <div className={`${styles.inner} ${styles.process}`}>
          <h2 id="process-title">Así trabajamos con tus datos.</h2>
          <ol className={styles.four}>
            {category.process.steps.map(({ title, text }, index) => (
              <li key={title}><span className={styles.number}>{index + 1}</span><h3>{index === 2 ? 'Construimos los reportes' : title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {faq && (
        <section className={styles.cream} aria-labelledby="preguntas-servicio-title">
          <div className={`${styles.inner} ${styles.faq}`}>
            <h2 id="preguntas-servicio-title">Resolvamos tus dudas.</h2>
            <div>{faq.items.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
          </div>
        </section>
      )}
      <section className={styles.dark} aria-labelledby="quote-title" data-service-closing="">
        <div className={`${styles.inner} ${styles.closing}`}>
          <h2 id="quote-title">¿Qué información necesitas entender mejor?</h2>
          <p>Cuéntanos dónde guardas tus datos y qué necesitas consultar.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={contact}>Hablemos de tus datos <ArrowRight size={18} aria-hidden="true" /></Link>
            <a className={styles.secondary} href={whatsAppMessageUrl(category.cta.whatsapp!)} rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  );
}
