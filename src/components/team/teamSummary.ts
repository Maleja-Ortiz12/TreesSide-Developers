import { FEATURED_PROJECTS, type Project } from '@/data/content';
import { caseHref } from '@/data/cases';
import { TEAM_MEMBERS, type MemberProject, type TeamMember } from '@/data/team';
import { projectEvidenceLabel } from '@/lib/projectEvidence';

/** Decorative 3D shape drawn in CSS behind each portrait (one per card, as in the mockup). */
export type MemberShape = 'orbs' | 'rings' | 'layers' | 'blob';
const SHAPES: MemberShape[] = ['orbs', 'rings', 'layers', 'blob'];

export interface ProfileProject { name: string; description: string; label: string; href: string; link?: string }

/** Serializable view of one member: card summary plus the complete profile. */
export interface MemberView {
  name: string; initials: string; photo: string; photoFit: 'cover' | 'contain'; shape: MemberShape;
  role: string; contribution: string; capabilities: string[]; highlights: ProfileProject[];
  description: string; passion: string; skills: string[]; contributions: string[]; education: string;
  projects: ProfileProject[]; portfolio: string;
}

/** Catalog card of a member project; shared projects are listed once under their canonical name. */
const catalogProject = (project: MemberProject): Project | undefined =>
  FEATURED_PROJECTS.find(item => item.title === (project.sameAs ?? project.name));

const profileProject = (project: MemberProject): ProfileProject => {
  const catalog = catalogProject(project);
  return {
    name: project.name,
    description: project.description,
    // Same provenance rule as the catalog: employment, client work or the member's own project.
    label: catalog ? projectEvidenceLabel(catalog) : project.experience ? 'Experiencia laboral' : 'Proyecto personal del equipo',
    href: catalog ? caseHref(catalog.title) ?? `/proyectos#${catalog.id}` : '/proyectos',
    link: project.link,
  };
};

export const memberInitials = (name: string) => {
  const words = name.split(' ');
  return words[0][0] + words[name.startsWith('Jorge Luis') ? 2 : 1][0];
};

/**
 * Avoid repeatedly spotlighted projects, not the whole catalog (Home rotates that catalog too).
 * Preserve attribution, and prefer personal work; employment remains explicitly labelled.
 * Ramírez has only two catalog works, so Radio Navidad is honestly shared with Ronaldo.
 */
const REPEATED_SPOTLIGHTS = new Set([
  'La Lupe', 'Bendita Gracia', 'Floraltech E-Commerce', 'Ocho80',
  'Emisoras Latinas', 'UptownHair', 'Entre Lanas y Fragancias',
]);
function highlightProjects(member: TeamMember) {
  const real = member.projects.filter(project => project.image && !project.imageLabel && catalogProject(project));
  const fresh = real.filter(project => !REPEATED_SPOTLIGHTS.has(project.sameAs ?? project.name));
  return (fresh.length ? fresh : real).slice(0, 2).map(profileProject);
}

export function memberViews(): MemberView[] {
  return TEAM_MEMBERS.map((member, index) => ({
    name: member.name,
    initials: memberInitials(member.name),
    photo: member.photo,
    photoFit: member.photoFit ?? 'cover',
    shape: SHAPES[index % SHAPES.length],
    role: member.role,
    contribution: member.contributions[0],
    capabilities: member.skills.slice(0, 3),
    highlights: highlightProjects(member),
    description: member.description,
    passion: member.passion,
    skills: member.skills,
    contributions: member.contributions,
    education: member.education,
    projects: member.projects.map(profileProject),
    portfolio: member.portfolio,
  }));
}

/** Real catalog captures for the experience composition, with their intrinsic size so they render uncropped. */
const CAPTURES = [
  { id: 'equipo-radio-navidad', width: 1821, height: 907, alt: 'Captura de Radio Navidad, plataforma de radio web del equipo' },
  { id: 'equipo-atherium-3d-game', width: 858, height: 844, alt: 'Captura de Atherium 3D Game, videojuego desarrollado en Unity' },
  { id: 'equipo-dimension-shift', width: 949, height: 588, alt: 'Captura de Dimension Shift, videojuego de peleas en 3D' },
  { id: 'equipo-luhos', width: 1913, height: 872, alt: 'Captura del sitio de Luhos, plataforma de servicios de hotelería y propiedades' },
] as const;

export interface ExperienceCapture { id: string; title: string; image: string; width: number; height: number; alt: string; label: string; href: string }

export function experienceCaptures(): ExperienceCapture[] {
  return CAPTURES.flatMap(capture => {
    const project = FEATURED_PROJECTS.find(item => item.id === capture.id);
    // Conceptual artwork is never shown as delivered work.
    if (!project || project.imageLabel) return [];
    return [{ ...capture, title: project.title, image: project.image, label: projectEvidenceLabel(project), href: caseHref(project.title) ?? `/proyectos#${project.id}` }];
  });
}
