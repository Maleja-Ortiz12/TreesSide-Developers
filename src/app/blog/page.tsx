import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SitePage } from '@/components/SitePage';
import { BLOG_POSTS, blogDate } from '@/data/blog';
import { pageMetadata } from '@/lib/metadata';
import styles from './blog.module.css';

export const metadata: Metadata = pageMetadata('/blog', {
  title: 'Blog: guías para tu negocio digital | TreesSet Developers',
  description: 'Guías claras sobre páginas web, tiendas en línea, reservas y menús digitales para que tomes mejores decisiones sobre la presencia digital de tu negocio.',
});

export default function BlogPage() {
  return (
    <SitePage>
      <section className={`container ${styles.index}`}>
        <span className="kicker">BLOG</span>
        <h1>Guías para llevar tu negocio a lo digital</h1>
        <p className={styles.summary}>Respuestas claras a las preguntas que más nos hacen sobre páginas web, reservas en línea y menús digitales, para que decidas con información.</p>
        <div className={styles.grid}>
          {BLOG_POSTS.map(post => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className={`glass-card ${styles.card}`}>
              <span className={styles.meta}>
                <time dateTime={post.datePublished}>{blogDate(post.datePublished)}</time> · {post.readingMinutes} min de lectura
              </span>
              <strong>{post.title}</strong>
              <span>{post.summary}</span>
              <em>Leer guía <ArrowRight size={15} aria-hidden="true" /></em>
            </Link>
          ))}
        </div>
      </section>
    </SitePage>
  );
}
