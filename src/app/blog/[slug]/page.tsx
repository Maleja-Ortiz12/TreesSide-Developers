import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import { SitePage } from '@/components/SitePage';
import { BLOG_POSTS, blogDate, blogPost } from '@/data/blog';
import type { BlogBlock, BlogPost } from '@/data/blog';
import { SITE_URL } from '@/data/content';
import { pageMetadata, SHARE_IMAGE } from '@/lib/metadata';
import { enquiryHref, enquiryWhatsAppUrl, readEnquiryContext } from '@/lib/enquiry';
import { Illustration } from '@/components/blog/Illustration';
import { PRESENTATION, readingMinutes, sectionId, supportingImage, relatedPosts, type IllustrationKey } from '@/data/blog/presentation';
import faqStyles from '@/components/FaqSection.module.css';
import styles from '../blog.module.css';

type Params = { params: Promise<{ slug: string }> };

// dynamicParams is left at its default, as in src/app/casos/[slug]/page.tsx: on Cloudflare (OpenNext without an incremental
// cache) prerendered pages cannot be read back, so turning it off fails with NoFallbackError. Unknown slugs 404 through notFound().
export const generateStaticParams = () => BLOG_POSTS.map(post => ({ slug: post.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPost(slug);
  if (!post) return {};
  return pageMetadata(`/blog/${post.slug}`, { title: post.metaTitle, description: post.description },
    { publishedTime: post.datePublished });
}

const ORGANIZATION = { '@type': 'Organization', name: 'TreesSet Developers', url: SITE_URL, logo: `${SITE_URL}/images/treesside-logo.jpg` };

function schemas(post: BlogPost) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.datePublished,
      inLanguage: 'es-CO',
      author: ORGANIZATION,
      publisher: { ...ORGANIZATION, logo: { '@type': 'ImageObject', url: ORGANIZATION.logo } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      image: `${SITE_URL}${SHARE_IMAGE.url}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
    },
  ];
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'p': return <p>{block.text}</p>;
    case 'h3': return <h3>{block.text}</h3>;
    case 'ul': return <ul>{block.items.map(item => <li key={item}>{item}</li>)}</ul>;
    case 'ol': return <ol>{block.items.map(item => <li key={item}>{item}</li>)}</ol>;
    case 'note': return <aside className={styles.note}><p>{block.text}</p></aside>;
  }
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = blogPost(slug);
  if (!post) notFound();
  return (
    <SitePage>
      <article className={`container ${styles.article}`}>
        <Link href="/blog" className={styles.back}><ArrowLeft size={16} aria-hidden="true" />Blog</Link>
        <header className={styles.header}>
          <span className={styles.tag}>{PRESENTATION[post.slug].categories.join(' · ')}</span>
          <h1>{post.title}</h1>
          <p className={styles.lead}>{post.summary}</p>
          <p className={styles.meta}>
            <time dateTime={post.datePublished}>{blogDate(post.datePublished)}</time> · {readingMinutes(post)} min de lectura · TreesSet Developers
          </p>
        </header>

        <Illustration image={PRESENTATION[post.slug].cover as IllustrationKey} priority />
        <nav className={styles.toc} aria-label="Índice de contenidos"><h2>En esta guía</h2><ol>{post.sections.map((section, index) => <li key={section.heading}><a href={`#${sectionId(index)}`}>{section.heading}</a></li>)}<li><a href="#preguntas-blog-title">Preguntas frecuentes</a></li></ol></nav>
        {post.sections.map((section, sectionIndex) => {
          const image = supportingImage(post.slug, sectionIndex);
          return <section key={section.heading} className={styles.section}>
            <h2 id={sectionId(sectionIndex)}>{section.heading}</h2>
            {section.blocks.map((block, index) => <Block key={index} block={block} />)}
            {image && <Illustration image={image} />}
          </section>;
        })}

        <section aria-labelledby="preguntas-blog-title" className={styles.section}>
          <h2 id="preguntas-blog-title">Preguntas frecuentes</h2>
          <div className={`${faqStyles.list} ${styles.faq}`}>
            {post.faq.map(({ question, answer }) => (
              <details key={question} className={faqStyles.item} data-blog-faq="">
                <summary>{question}<ChevronDown size={18} aria-hidden="true" className={faqStyles.icon} /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="sigue-leyendo-title" className={styles.section}>
          <h2 id="sigue-leyendo-title">Sigue leyendo</h2>
          <ul className={styles.related}>
            {post.related.map(link => (
              <li key={link.href}><Link href={link.href}><span>{link.label}</span><ArrowRight size={16} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </section>

        <section className={styles.section}><h2>Más guías para tu negocio</h2><ul className={styles.related}>{relatedPosts(post, BLOG_POSTS).map(p => <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}<ArrowRight size={16} aria-hidden="true" /></Link></li>)}</ul></section>

        <aside className={styles.cta} aria-labelledby="blog-cta-title">
          <div className={styles.ctaCopy}>
            <h2 id="blog-cta-title">{post.cta.title}</h2>
            <p>{post.cta.text}</p>
          </div>
          <div className={styles.ctaActions}>
            <Link href={enquiryHref({ servicio: post.cta.servicio })} className="btn btn-primary">Solicitar cotización <ArrowRight size={18} aria-hidden="true" /></Link>
            <a href={enquiryWhatsAppUrl(readEnquiryContext(`servicio=${post.cta.servicio}`), { mensaje: '' })} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <MessageCircle size={18} aria-hidden="true" />Escríbenos por WhatsApp
            </a>
          </div>
        </aside>

        {schemas(post).map(schema => (
          // Escaping "<" keeps the JSON from ever closing the script tag early.
          <script key={schema['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        ))}
      </article>
    </SitePage>
  );
}
