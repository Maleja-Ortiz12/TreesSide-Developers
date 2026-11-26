import { Code, FileText, Rocket, Search, type LucideIcon } from 'lucide-react';

export type IconItem = { icon: LucideIcon; title: string; text: string };

export type FaqItem = { question: string; answer: string };

/** Shared delivery process of the service pages with commercial copy (service-pages-copy-v2 S6); no durations or included support. */
export const SCOPE_PROCESS_STEPS: IconItem[] = [
  { icon: Search, title: 'Descubrimos', text: 'Entendemos el negocio y sus necesidades.' },
  { icon: FileText, title: 'Definimos', text: 'Acordamos funcionalidades, entregables y alcance.' },
  { icon: Code, title: 'Diseñamos y desarrollamos', text: 'Compartimos avances revisables.' },
  { icon: Rocket, title: 'Lanzamos', text: 'Realizamos las verificaciones y la entrega acordadas.' },
];

export type ServicePlan = {
  name: string;
  /** Short label above the name, e.g. "Plan 1". */
  eyebrow?: string;
  /** Billing pill beside the name, e.g. "Implementación (pago único)". */
  badge?: string;
  icon: LucideIcon;
  summary: string;
  scopeLabel?: string;
  scope: string[];
  billing?: string;
  /** Highlighted card, as drawn in the mockup. */
  featured?: boolean;
  modes?: { title: string; text: string }[];
};

/** One service category page; every text comes from its mockup in `Images/`. */
export type ServiceCategory = {
  slug: string;
  label: string;
  icon: LucideIcon;
  metaTitle: string;
  metaDescription: string;
  hero: {
    badge?: string;
    title: string;
    highlight: string;
    /** Text after the highlighted part, if the headline continues. */
    titleEnd?: string;
    lead: string;
    cta: string;
    secondary?: { label: string; href: string };
    chips?: string[];
  };
  /** Not rendered by the generic template when `scopeFeatures` describes what can be developed. */
  offers: { title: string; lead?: string; items: IconItem[] };
  /** Optional flow between offers and the conceptual view (restaurantes). */
  flow?: { title: string; lead: string; steps: IconItem[] };
  /** `label` is the visible notice over the illustration; "Vista conceptual" by default. */
  concept: { title: string; text: string; alt: string; label?: string };
  plans: { title: string; lead: string; items: ServicePlan[]; notes: string[] };
  /**
   * Real projects from FEATURED_PROJECTS shown as references, with their original images.
   * `summaries` (by project id) holds verified wording that replaces catalogue descriptions carrying unconfirmed figures.
   */
  references?: { title: string; lead: string; projectIds: string[]; summaries?: Record<string, string> };
  process: { title: string; lead?: string; steps: IconItem[] };
  /** `whatsapp` is the page-specific message sent to CONTACT_INFO's number from the closing section. */
  cta: { title: string; text: string; button: string; whatsapp?: string };
  /** Optional commercial content rendered by ServiceExtras (who it is for, problems, what can be developed, FAQ, related services). */
  audience?: { title: string; text: string };
  problems?: { title: string; items: string[] };
  /** Options subject to the agreed scope, written as "Label: detail."; never a promise that every project has them. */
  scopeFeatures?: { title: string; items: string[]; note?: string };
  /** Visible questions; the FAQPage JSON-LD mirrors them exactly. No prices, durations or plan names. */
  faq?: { title: string; items: FaqItem[] };
  /** Slugs of existing visible categories, linked with their labels. */
  related?: { title: string; slugs: string[] };
};
