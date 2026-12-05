import type { Metadata } from 'next';
import Link from 'next/link';
import { SitePage } from '@/components/SitePage';
import { BlogExplorer } from '@/components/blog/BlogExplorer';
import { Illustration } from '@/components/blog/Illustration';
import { BLOG_POSTS, blogDate } from '@/data/blog';
import { PRESENTATION, readingMinutes, searchText, type IllustrationKey } from '@/data/blog/presentation';
import { pageMetadata } from '@/lib/metadata';
import styles from './blog.module.css';
export const metadata: Metadata = pageMetadata('/blog', {
 title: 'Blog: guías para tu negocio digital | TreesSet Developers',
 description: 'Guías claras sobre páginas web, tiendas en línea, reservas y menús digitales para que tomes mejores decisiones sobre la presencia digital de tu negocio.',
});
export default function BlogPage() {
 const featured = BLOG_POSTS.find(p => p.slug === 'cuanto-cuesta-una-pagina-web')!;
 return <SitePage><div className={`container ${styles.index}`}>
  <header className={styles.hero}><div><span className="kicker">BLOG</span><h1>Ideas claras para hacer avanzar tu negocio</h1><p>Guías prácticas sobre webs, comercio electrónico y automatización</p></div>
   <svg className={styles.art} viewBox="0 0 300 210" aria-hidden="true"><g transform="translate(25 20) rotate(-7 120 80)"><rect x="10" y="10" width="210" height="145" rx="18" fill="#397563" stroke="#a5f8d0" strokeWidth="3"/><path d="M115 38 Q70 20 30 40 V128 Q70 112 115 132 Q160 112 200 128 V40 Q160 20 115 38 V132" fill="#e9f3df" stroke="#85bb9d" strokeWidth="4"/><path d="M45 60h48m-48 20h48m43-20h48m-48 20h48" stroke="#397563" strokeWidth="5"/></g><circle cx="220" cy="142" r="36" fill="#7bdbb8aa" stroke="#b7ffe1" strokeWidth="8"/><path d="m247 170 28 28" stroke="#b7ffe1" strokeWidth="14" strokeLinecap="round"/></svg>
  </header>
  <BlogExplorer items={BLOG_POSTS.map(post => ({ slug: post.slug, text: searchText(post), categories: PRESENTATION[post.slug].categories, card: <article className={styles.card}><Illustration image={PRESENTATION[post.slug].cover as IllustrationKey}/><div className={styles.cardCopy}><span className={styles.tag}>{PRESENTATION[post.slug].categories.join(' · ')}</span><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.summary}</p><p className={styles.meta}><time dateTime={post.datePublished}>{blogDate(post.datePublished)}</time> · {readingMinutes(post)} min de lectura</p><Link href={`/blog/${post.slug}`} className={styles.read}>Leer guía →</Link></div></article> }))}
   featured={<section className={styles.featured} aria-labelledby="featured-title"><Illustration image="cuero" priority/><div><span className={styles.tag}>Guía destacada · Comercio electrónico</span><h2 id="featured-title">{featured.title}</h2><p>{featured.summary}</p><Link className={styles.read} href={`/blog/${featured.slug}`}>Leer guía →</Link></div></section>}/>
  <section className={styles.closing}><h2>De la lectura a tu próximo proyecto</h2><p>Si necesitas aplicar estas ideas a tu negocio, conversemos sobre una solución</p><div><Link href="/contacto">Cuéntanos qué necesitas</Link><Link href="/servicios">Explorar servicios</Link></div></section>
 </div></SitePage>;
}
