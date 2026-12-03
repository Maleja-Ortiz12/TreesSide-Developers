'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { caseForProject } from '@/data/cases';
import { ProjectImage } from './ProjectImage';
import { useRouter } from 'next/navigation';
import { FEATURED_PROJECTS, Project } from '@/data/content';
import { projectEvidenceLabel } from '@/lib/projectEvidence';
import { ProjectModal } from './ProjectModal';
import { ProjectSpotlight } from './ProjectSpotlight';
import { ArrowRight, UtensilsCrossed, Radio, Boxes, Infinity, Flower2, Monitor, type LucideIcon } from 'lucide-react';
import { projectGroupLabel, withMockupArt } from '@/lib/projectGroups';

const CATALOG = withMockupArt(FEATURED_PROJECTS);
const PROJECT_FILTERS = ['Todos', 'Sitios web', 'Tiendas', 'Aplicaciones', 'Software', 'Videojuegos'];
// Presentation-only grouping: original category/evidence remain visible on every card.
const pageGroup = (p: Project) => /E-Commerce/i.test(p.category) ? 'Tiendas' : /Videojuegos/.test(p.category) ? 'Videojuegos' : /Aplicaciones/.test(p.category) ? 'Aplicaciones' : /Sitios web|Radio web/.test(p.category) ? 'Sitios web' : 'Software';
const lupe = CATALOG.find(p => p.id === 'equipo-la-lupe')!;
const inventory = CATALOG.find(p => p.image.includes('gestion-inventarios-concept'))!;
const lupeCase = caseForProject('La Lupe')!;
const PROJECT_ICONS: Record<string, LucideIcon> = {
  'equipo-la-lupe': UtensilsCrossed,
  'equipo-emisoras-latinas': Radio,
  'equipo-calculadora-de-contenedores': Boxes,
  'equipo-ocho80': Infinity,
  'equipo-floraltech-e-commerce': Flower2,
};
function ProjectIcon({ project }: { project: Project }) {
  const Icon = PROJECT_ICONS[project.id] ?? Monitor;
  return <Icon size={30} strokeWidth={1.6} aria-hidden="true" />;
}
/** Published project named by a `#<id>` fragment (carousel, Home and service links); unknown ids match nothing. */
const projectFromHash = (hash: string) => FEATURED_PROJECTS.find(project => `#${project.id}` === hash) ?? null;


export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filteredProjects = CATALOG.filter(p => activeFilter === 'Todos' || pageGroup(p) === activeFilter);

  const router = useRouter();
  const goToContact = () => router.push(selectedProject ? `/contacto?proyecto=${encodeURIComponent(selectedProject.id)}` : '/contacto');
  const openProject = (project: Project) => {
    // Do not enlarge the small conceptual laptop crop when the original project image is available.
    setSelectedProject(FEATURED_PROJECTS.find(original => original.id === project.id) ?? project);
  };
  // `/proyectos#<id>` opens that project's detail on arrival and on every fragment change (carousel clicks, Back and
  // Forward); a fragment that names no published project closes it.
  useEffect(() => {
    const linked = projectFromHash(window.location.hash);
    if (linked) setSelectedProject(linked);
    const sync = () => setSelectedProject(projectFromHash(window.location.hash));
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const closeProject = () => {
    // Drops the fragment without a new history entry, so the same project can be opened again.
    if (selectedProject && window.location.hash === `#${selectedProject.id}`) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setSelectedProject(null);
  };

  return (
    <section id="proyectos" className="projects-page">
      <div className="container">
        <header className="projects-hero">
          <div className="hero-copy">
            <h1>Ideas que ya puedes <span>explorar.</span></h1>
            <p>Conoce sitios web, aplicaciones y plataformas del equipo.</p>
            <div className="actions"><a href="#carrusel">Explorar proyectos <ArrowRight size={18}/></a><a href="/contacto">Hablemos de tu idea</a></div>
          </div>
          <div className="hero-composition">
            <figure className="inventory-frame"><Image src={inventory.image} alt="Vista ilustrativa del sistema de inventarios" width={600} height={400} priority/><figcaption>Inventarios · Ilustración conceptual</figcaption></figure>
            <figure className="lupe-frame"><Image src={lupe.image} alt="La Lupe: captura del sitio real" width={600} height={417} priority/><figcaption>La Lupe · Sitio real</figcaption></figure>
          </div>
        </header>
        <div role="region" aria-label="Nuestro trabajo, en movimiento" id="carrusel" className="work-band">
          <h2>Nuestro trabajo, <span>en movimiento.</span></h2>
          <p>Explora cada proyecto a tu ritmo.</p>
          <div className="filters" role="group" aria-label="Filtrar proyectos">{PROJECT_FILTERS.map(filter => <button key={filter} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter} className={activeFilter === filter ? 'is-active' : ''}>{filter}</button>)}</div>
          <ProjectSpotlight key={`spotlight-${activeFilter}`} projects={filteredProjects} onOpen={openProject} suspended={selectedProject !== null} groupOf={projectGroupLabel} />
        </div>
        <div className="stories">
          <h2>Detrás de cada proyecto, <span>una solución.</span></h2>
          <article className="story">
            <figure><Image src={lupe.image} alt="Captura completa de La Lupe" width={600} height={417}/><figcaption>La Lupe · Captura real</figcaption></figure>
            <div><small>PROYECTO DESTACADO</small><h2>La Lupe</h2><p>{lupeCase.summary}</p>
            <div className="story-columns"><div><h4>La necesidad</h4><p>{lupeCase.challenge[0]}</p></div><div><h4>Lo desarrollado</h4><p>{lupeCase.solution[0]}</p></div></div>
            <p className="provenance">{projectEvidenceLabel(lupe)} · {lupe.owner}</p>
            <div className="actions"><button onClick={() => openProject(lupe)}>Conocer proyecto <ArrowRight size={18}/></button><a href="/contacto">Quiero una web similar</a></div></div>
          </article>
          <article className="story inventory-story">
            <div><small>PROYECTO DEL EQUIPO</small><h2>{inventory.title}</h2><p>{inventory.description}</p><p className="provenance">{projectEvidenceLabel(inventory)} · {inventory.owner}</p><div className="actions"><button onClick={() => openProject(inventory)}>Explorar proyecto <ArrowRight size={18}/></button></div></div>
            <figure><Image src={inventory.image} alt="Ilustración conceptual del sistema de gestión de inventarios" width={600} height={400}/><figcaption>{inventory.imageLabel}</figcaption></figure>
          </article>
        </div>
        <div className="concepts">
          <div><h2>Así podría verse tu negocio.</h2><p>Propuestas conceptuales para imaginar nuevas posibilidades.</p><div className="actions"><a href="/contacto">Quiero algo similar <ArrowRight size={18}/></a></div></div>
          <figure><Image src="/images/home-concepts/salon.webp" alt="ALBA, propuesta conceptual para peluquerías y belleza" width={480} height={360}/><figcaption><strong>ALBA · Peluquerías y belleza</strong><br/>Diseño conceptual · No es un trabajo para un cliente</figcaption></figure>
          <figure><Image src="/images/home-concepts/shop.webp" alt="TEC, propuesta conceptual de comercio electrónico" width={480} height={360}/><figcaption><strong>TEC · Comercio electrónico</strong><br/>Diseño conceptual · No es un trabajo para un cliente</figcaption></figure>
        </div>
        <div className="catalog-body">
          <h2>Explora el catálogo completo</h2>
          <p>Proyectos para clientes, proyectos personales y experiencia laboral de nuestros integrantes, identificados por separado. Conservamos su autoría y su fuente.</p>
          <p role="status">{filteredProjects.length} proyectos · {activeFilter}</p>
          <div className="projects-grid" key={`grid-${activeFilter}`}>
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                id={project.id}
                data-project={project.id}
                className="glass-card project-card"
                style={{
                  // Home carousel links land here; the margin keeps the card clear of the 76px fixed header.
                  scrollMarginTop: '100px',
                  animationDelay: `${Math.min(index, 8) * 55}ms`,
                }}
                onClick={() => openProject(project)}
              >
                <div className="card-copy">
                  <ProjectIcon project={project} />
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-group">{projectGroupLabel(project)}</p>
                  <span className="card-experience">{projectEvidenceLabel(project)}</span>
                  <p className="card-description">{project.description}</p>
                  <button type="button" aria-label={`Ver proyecto ${project.title}`} className="card-action">
                    Ver proyecto
                    <ArrowRight size={18} />
                  </button>
                </div>

                <div className="card-media">
                  <div data-project-laptop="" className="card-laptop">
                  <div className="card-screen">
                    <ProjectImage
                      src={project.image}
                      alt={`Vista del proyecto ${project.title}`}
                      fill
                      sizes="(max-width: 900px) 90vw, 280px"
                      style={{ objectFit: 'contain' }}
                      className="project-thumb"
                    />
                  </div>
                  <span className="card-base" aria-hidden="true" />
                  </div>
                  {project.imageLabel && <p className="card-note">{project.imageLabel}</p>}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <div className="final-cta"><h2>Tu proyecto puede ser el próximo.</h2><p>Cuéntanos qué necesita tu negocio y exploremos una solución.</p><div className="actions"><a href="/contacto">Cuéntanos tu proyecto <ArrowRight size={18}/></a></div></div>
      <ProjectModal
        project={selectedProject}
        onClose={closeProject}
        onContactClick={goToContact}
      />

      <style jsx>{`
        :global([data-reveal="first"]:has(> #proyectos)) { animation: none; }
        .projects-page { padding-top: 76px; overflow: clip; background: #f5ede0; color: #08271f; }
        .projects-page > :global(.container) { max-width: none; width: 100%; padding: 0; }
        h1 { font-size: clamp(2.6rem, 4.4vw, 4.2rem); line-height: 1.04; letter-spacing: -.045em; font-weight: 750; }
        h1 span, h2 span { color: #159b70; }
        h2 { font-size: clamp(1.8rem, 3vw, 2.8rem); line-height: 1.12; letter-spacing: -.035em; font-weight: 700; }
        h3 { font-size: 1.8rem; line-height: 1.15; font-weight: 700; }
        p { line-height: 1.5; margin: 12px 0; }
        .projects-hero { display: grid; grid-template-columns: 1fr 1fr; align-items: center; padding: 48px 5%; gap: 24px; min-height: 410px; background: radial-gradient(at 80% 40%, #fffaf3, transparent 65%); }
        .hero-copy > p { font-size: 1.2rem; max-width: 420px; }
        .actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 22px; }
        .actions a, .actions button { display: inline-flex; align-items: center; justify-content: center; gap: 12px; padding: 12px 22px; border-radius: 8px; border: 1px solid #123f31; background: #07392b; color: #fff; font: inherit; font-weight: 600; cursor: pointer; text-decoration: none; }
        .hero-copy .actions a:first-child, .final-cta .actions a { background: #76f2b9; color: #06281e; border-color: #76f2b9; }
        .hero-copy .actions a:last-child { background: transparent; color: #08271f; }
        .hero-composition { position: relative; min-height: 315px; }
        figure { margin: 0; min-width: 0; }
        figure :global(img) { width: 100%; height: auto; object-fit: contain; display: block; }
        .hero-composition figure { position: absolute; width: 74%; border: 6px solid #14362d; border-radius: 14px; background: #14362d; box-shadow: 0 16px 24px #122a2230; overflow: hidden; }
        .hero-composition figcaption { color: #fff; font-size: .7rem; padding: 5px; }
        .inventory-frame { top: 0; right: 0; transform: rotate(5deg); }
        .lupe-frame { left: 0; bottom: 0; transform: rotate(-3deg); }
        .work-band { padding: 34px 4%; background: radial-gradient(at 50% 50%, #124935, #031f18 80%); color: #fff; text-align: center; scroll-margin-top: 76px; }
        .work-band h2 span { color: #7bf4bb; }
        .filters { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin: 22px 0; }
        .filters button { padding: 8px 20px; min-height: 44px; border: 1px solid #a0d5bc; border-radius: 30px; background: transparent; color: #fff; font: inherit; cursor: pointer; }
        .filters .is-active { background: #8af6c1; color: #08271f; }
        .stories { padding: 38px 5% 24px; }
        .stories > h2 { text-align: center; margin-bottom: 28px; }
        .story { display: grid; grid-template-columns: 1.1fr 1fr; gap: 42px; align-items: center; padding: 24px 0; }
        .story + .story { border-top: 1px solid #b9bbad; }
        small { display: inline-block; background: #9cf0c7; padding: 4px 14px; border-radius: 20px; font-size: .72rem; letter-spacing: .08em; margin-bottom: 12px; }
        figcaption, .provenance { font-size: .78rem; line-height: 1.5; margin-top: 8px; }
        .story-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }
        .story-columns > div + div { border-left: 1px solid #bcc4b9; padding-left: 20px; }
        .concepts { padding: 32px 5%; display: grid; grid-template-columns: .85fr 1fr 1fr; gap: 28px; align-items: center; background: #d9f3df; }
        .concepts figcaption { text-align: center; }
        .catalog-body { padding: 40px 5%; }
        .projects-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 24px; margin-top: 24px; }
        .project-card { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; padding: 24px; background: #fffcf6; border: 1px solid #c7d3c8; border-radius: 14px; color: #08271f; cursor: pointer; }
        .project-card:target { animation: none; }
        .card-copy { min-width: 0; }
        .card-title { font-size: 1.35rem; margin-top: 10px; }
        .card-group, .card-experience, .card-description, .card-note { font-size: .8rem; line-height: 1.5; }
        .card-experience { color: #116247; }
        .card-action { display: flex; align-items: center; gap: 8px; border: 0; background: transparent; color: #07392b; font: inherit; font-weight: 700; cursor: pointer; }
        .card-media { align-self: center; min-width: 0; }
        .card-screen { position: relative; aspect-ratio: 16 / 11; border: 4px solid #0b3025; border-radius: 9px; overflow: hidden; background: #09271e; }
        .final-cta { padding: 32px 5%; background: #03271d; color: #fff; text-align: center; }
        .final-cta .actions { justify-content: center; }
        a:focus-visible, button:focus-visible { outline: 3px solid #1cab7c; outline-offset: 4px; }
        @media(max-width: 900px) { .projects-hero { padding-top: 30px; } .projects-grid { grid-template-columns: 1fr; } .concepts { grid-template-columns: 1fr 1fr; } .concepts > div { grid-column: 1 / -1; } .story { gap: 24px; } }
        @media(max-width: 600px) { .projects-hero, .story, .concepts { grid-template-columns: 1fr; } .projects-hero { gap: 30px; } .hero-composition { min-height: 275px; } .hero-copy .actions { flex-direction: column; } .story-columns { gap: 12px; } .inventory-story > figure { order: -1; } .project-card { grid-template-columns: 1fr; } .card-media { order: -1; } .concepts > div { grid-column: auto; } }
        @media(prefers-reduced-motion: reduce) { .project-card { animation: none; } }
      `}</style>
    </section>
  );
}
