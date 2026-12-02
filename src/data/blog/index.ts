import type { BlogPost } from './types';
import { WEBSITE_COST_POST } from './cuanto-cuesta-una-pagina-web';
import { BOOKING_SYSTEM_POST } from './sistema-de-reservas-y-citas-para-negocios';
import { DIGITAL_MENU_POST } from './menu-digital-para-restaurantes';

export type { BlogBlock, BlogFaq, BlogLink, BlogPost, BlogSection } from './types';

/** Published articles, newest first; the sort is stable, so same-day posts keep this listing order. */
export const BLOG_POSTS: BlogPost[] = [WEBSITE_COST_POST, BOOKING_SYSTEM_POST, DIGITAL_MENU_POST]
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished));

export const blogPost = (slug: string) => BLOG_POSTS.find(post => post.slug === slug);

/** "2026-12-01" → "1 de diciembre de 2026"; read as UTC so the day never shifts with the server time zone. */
export const blogDate = (isoDate: string) =>
  new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
