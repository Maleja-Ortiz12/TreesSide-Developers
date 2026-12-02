import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/content';
import { CASE_STUDIES } from '@/data/cases';
import { BLOG_POSTS } from '@/data/blog';
import { SERVICE_CATEGORIES } from '@/data/serviceCategories';

const ROUTES = [
  '', '/servicios', ...SERVICE_CATEGORIES.map(category => `/servicios/${category.slug}`), '/planes', '/proyectos', '/casos', ...CASE_STUDIES.map(item => `/casos/${item.slug}`),
  '/blog', ...BLOG_POSTS.map(post => `/blog/${post.slug}`),
  '/nosotros', '/equipo', '/contacto', '/politica-de-datos',
];

// Only pages with a real content date get `lastmod`; the build time would mark every page as changed on each deploy.
const LAST_MODIFIED: Record<string, string> = Object.fromEntries([
  ...(BLOG_POSTS.length ? [['/blog', BLOG_POSTS.map(post => post.datePublished).sort().at(-1)!]] : []),
  ...BLOG_POSTS.map(post => [`/blog/${post.slug}`, post.datePublished]),
]);

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(route => ({
    url: `${SITE_URL}${route}`,
    ...(LAST_MODIFIED[route] ? { lastModified: LAST_MODIFIED[route] } : {}),
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : route === '/politica-de-datos' ? 0.3 : 0.8,
  }));
}
