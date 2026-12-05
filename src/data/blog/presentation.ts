import type { BlogPost } from './types';

// Local editorial classification: no changes to the published content records.
export const PRESENTATION: Record<string, { categories: string[]; cover: string; needs: string[] }> = {
  'cuanto-cuesta-una-pagina-web': { categories: ['Páginas web', 'Comercio electrónico'], cover: 'cuero', needs: ['web', 'vender'] },
  'menu-digital-para-restaurantes': { categories: ['Páginas web'], cover: 'tacos', needs: ['web', 'restaurante'] },
  'sistema-de-reservas-y-citas-para-negocios': { categories: ['Guías prácticas'], cover: 'planificacion', needs: ['operacion', 'restaurante'] },
};
export const ILLUSTRATIONS = {
  cuero: 'Catálogo de artículos de cuero en un portátil y una tienda en un teléfono',
  tacos: 'Mesa con tacos y teléfono con carta digital de restaurante; no representa La Lupe',
  planificacion: 'Bocetos de una agenda y teléfono con calendario y disponibilidad de citas',
  preparando: 'Dos personas revisan una lista de requisitos y bocetos web',
  contacto: 'Formulario de contacto y acceso a WhatsApp en portátil y teléfono',
  automatizar: 'Revisión de pedidos y tareas de un negocio',
  ventas: 'Panel ilustrativo de ventas y gráficos de un pequeño negocio',
};
export type IllustrationKey = keyof typeof ILLUSTRATIONS;
export const sectionId = (index: number) => `seccion-${index + 1}`;
export const blockText = (post: BlogPost) => post.sections.flatMap(s => [s.heading, ...s.blocks.flatMap(b => 'items' in b ? b.items : [b.text])]);
export const visibleWords = (post: BlogPost) => [post.summary, ...blockText(post), ...post.faq.flatMap(f => [f.question, f.answer])].join(' ');
/** Estimated reading time: 200 words/minute; summary, section headings/body and FAQ. */
export const readingMinutes = (post: BlogPost) => Math.max(1, Math.ceil(visibleWords(post).trim().split(/\s+/).length / 200));
export const searchText = (post: BlogPost) => [post.title, post.description, visibleWords(post)].join(' ');
export const relatedPosts = (post: BlogPost, posts: BlogPost[]) => posts.filter(p => p.slug !== post.slug && PRESENTATION[p.slug].needs.some(n => PRESENTATION[post.slug].needs.includes(n)));
// Match section positions without altering the published prose.
export const supportingImage = (slug: string, index: number): IllustrationKey | undefined => slug === 'cuanto-cuesta-una-pagina-web' ? ({ 3: 'contacto', 6: 'preparando' } as Record<number, IllustrationKey>)[index] : undefined;
