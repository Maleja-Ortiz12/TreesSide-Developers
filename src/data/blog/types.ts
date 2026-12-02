/** Long-form article content. Plain text only: links go in `related`, so no HTML is ever injected. */
export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  /** Highlighted aside, e.g. a clarification that an example is illustrative. */
  | { type: 'note'; text: string };

export interface BlogSection {
  /** Rendered as an h2; the article title is the only h1. */
  heading: string;
  blocks: BlogBlock[];
}

export interface BlogLink {
  label: string;
  /** Internal route, e.g. /servicios/sitios-web, /planes or /casos/la-lupe. */
  href: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  /** Visible h1. */
  title: string;
  /** <title> and og:title; must end with "| TreesSet Developers". */
  metaTitle: string;
  /** Meta description, unique, at most 160 characters. */
  description: string;
  /** Lead paragraph under the h1 and text of the index card. */
  summary: string;
  /** ISO date, YYYY-MM-DD. */
  datePublished: string;
  readingMinutes: number;
  sections: BlogSection[];
  /** Visible questions; also published as FAQPage structured data. */
  faq: BlogFaq[];
  /** Internal links shown as "Sigue leyendo"; every href must be an existing page. */
  related: BlogLink[];
  cta: {
    title: string;
    text: string;
    /** Service slug used to prefill /contacto?servicio= and the WhatsApp message. */
    servicio: string;
  };
}
