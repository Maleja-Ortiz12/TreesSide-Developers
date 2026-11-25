import Link from 'next/link';
import { ArrowRight, ChevronDown, CircleCheck, MessageCircle } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { SERVICE_CATEGORIES } from '@/data/serviceCategories';
import faqStyles from '@/components/FaqSection.module.css';
import styles from './ServiceExtras.module.css';

/**
 * Optional commercial content shared by the generic template and custom layouts:
 * who the service is for, problems it solves, modules by scope, FAQ (with FAQPage JSON-LD) and related services.
 * Renders nothing for categories without these fields.
 */
export function ServiceExtras({ category }: { category: ServiceCategory }) {
  const { audience, problems, scopeFeatures, faq, related } = category;
  const relatedCategories = (related?.slugs ?? []).map(slug => SERVICE_CATEGORIES.find(item => item.slug === slug)).filter(item => item !== undefined);
  if (!audience && !problems && !scopeFeatures && !faq && !relatedCategories.length) return null;
  const faqSchema = faq && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  };

  return (
    <div className={styles.root} data-service-extras="">
      {(audience || problems) && (
        <div className={styles.pair}>
          {audience && (
            <section aria-labelledby="audiencia-title" className={styles.panel}>
              <h2 id="audiencia-title">{audience.title}</h2>
              <p className={styles.lead}>{audience.lead}</p>
              <ul className={styles.checks}>
                {audience.items.map(item => <li key={item}><CircleCheck size={18} aria-hidden="true" /><span>{item}</span></li>)}
              </ul>
            </section>
          )}
          {problems && (
            <section aria-labelledby="problemas-title" className={styles.panel}>
              <h2 id="problemas-title">{problems.title}</h2>
              <p className={styles.lead}>{problems.lead}</p>
              <ul className={styles.problems}>
                {problems.items.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
              </ul>
            </section>
          )}
        </div>
      )}

      {scopeFeatures && (
        <section aria-labelledby="alcance-title" className={styles.block}>
          <h2 id="alcance-title">{scopeFeatures.title}</h2>
          <p className={styles.lead}>{scopeFeatures.lead}</p>
          <ul className={styles.features}>
            {scopeFeatures.items.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
        </section>
      )}

      {faq && (
        <section aria-labelledby="preguntas-servicio-title" className={styles.block}>
          <h2 id="preguntas-servicio-title">{faq.title}</h2>
          <p className={styles.lead}>{faq.lead}</p>
          <div className={`${faqStyles.list} ${styles.faqList}`}>
            {faq.items.map(({ question, answer }) => (
              <details key={question} className={faqStyles.item}>
                <summary>{question}<ChevronDown size={18} aria-hidden="true" className={faqStyles.icon} /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
        </section>
      )}

      {related && relatedCategories.length > 0 && (
        <section aria-labelledby="relacionados-title" className={styles.block}>
          <h2 id="relacionados-title">{related.title}</h2>
          <p className={styles.lead}>{related.lead}</p>
          <ul className={styles.related}>
            {relatedCategories.map(({ slug, label, icon: Icon }) => (
              <li key={slug}><Link href={`/servicios/${slug}`}><Icon size={22} aria-hidden="true" /><span>{label}</span><ArrowRight size={16} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

/** Quote call to action for custom layouts that have no closing CTA of their own; uses the category `cta` copy. */
export function ServiceQuote({ category }: { category: ServiceCategory }) {
  const { cta, slug } = category;
  return (
    <section aria-labelledby="cotizar-title" className={styles.quote}>
      <MessageCircle size={40} strokeWidth={1.5} aria-hidden="true" />
      <div className={styles.quoteCopy}>
        <h2 id="cotizar-title">{cta.title}</h2>
        <p>{cta.text}</p>
      </div>
      <Link href={`/contacto?servicio=${slug}`} className="btn btn-primary">{cta.button} <ArrowRight size={18} aria-hidden="true" /></Link>
    </section>
  );
}
