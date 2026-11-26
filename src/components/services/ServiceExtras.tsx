import Link from 'next/link';
import { ArrowRight, ChevronDown, CircleCheck, MessageCircle } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { SERVICE_CATEGORIES } from '@/data/serviceCategories';
import { CONTACT_INFO } from '@/data/content';
import { whatsAppMessageUrl } from '@/lib/enquiry';
import faqStyles from '@/components/FaqSection.module.css';
import styles from './ServiceExtras.module.css';

/*
 * Optional commercial content shared by the generic template and custom layouts, in the order of the commercial criteria:
 * who it is for and the problems it solves (ServiceIntro), what can be developed (ServiceDevelopment),
 * FAQ with its FAQPage JSON-LD and related services (ServiceFaq), and the closing quote (ServiceQuote).
 * Each part renders nothing for categories without its fields.
 */

export function ServiceIntro({ category }: { category: ServiceCategory }) {
  const { audience, problems } = category;
  if (!audience && !problems) return null;
  return (
    <div className={`${styles.root} ${styles.pair}`}>
      {audience && (
        <section aria-labelledby="audiencia-title" className={styles.panel}>
          <h2 id="audiencia-title">{audience.title}</h2>
          <p className={styles.audience}>{audience.text}</p>
        </section>
      )}
      {problems && (
        <section aria-labelledby="problemas-title" className={styles.panel}>
          <h2 id="problemas-title">{problems.title}</h2>
          <ul className={styles.problems}>{problems.items.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
      )}
    </div>
  );
}

/** Options subject to the agreed scope; "Label: detail." items keep their exact wording with the label emphasised. */
export function ServiceDevelopment({ category }: { category: ServiceCategory }) {
  const { scopeFeatures } = category;
  if (!scopeFeatures) return null;
  return (
    <div className={styles.root}>
      <section aria-labelledby="desarrollo-title" className={styles.block}>
        <h2 id="desarrollo-title">{scopeFeatures.title}</h2>
        <ul className={styles.features}>
          {scopeFeatures.items.map(item => {
            const split = item.indexOf(': ');
            return (
              <li key={item}>
                <CircleCheck size={18} aria-hidden="true" />
                <span>{split > 0 ? <><strong>{item.slice(0, split)}:</strong> {item.slice(split + 2)}</> : item}</span>
              </li>
            );
          })}
        </ul>
        {scopeFeatures.note && <p className={styles.note} data-scope-note="">{scopeFeatures.note}</p>}
      </section>
    </div>
  );
}

export function ServiceFaq({ category }: { category: ServiceCategory }) {
  const { faq, related } = category;
  const relatedCategories = (related?.slugs ?? []).map(slug => SERVICE_CATEGORIES.find(item => item.slug === slug)).filter(item => item !== undefined);
  if (!faq && !relatedCategories.length) return null;
  const faqSchema = faq && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  };

  return (
    <div className={styles.root}>
      {faq && (
        <section aria-labelledby="preguntas-servicio-title" className={styles.block}>
          <h2 id="preguntas-servicio-title">{faq.title}</h2>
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

/**
 * Closing call to action: what we need to quote, the quote form (the page's principal action)
 * and, when the category has one, its own WhatsApp message to the configured number.
 */
export function ServiceQuote({ category }: { category: ServiceCategory }) {
  const { cta, slug } = category;
  return (
    <section aria-labelledby="cotizar-title" className={styles.quote} data-service-closing="">
      <MessageCircle size={40} strokeWidth={1.5} aria-hidden="true" />
      <div className={styles.quoteCopy}>
        <h2 id="cotizar-title">{cta.title}</h2>
        <p>{cta.text}</p>
      </div>
      <div className={styles.quoteActions}>
        <Link href={`/contacto?servicio=${slug}`} className="btn btn-primary">{cta.button} <ArrowRight size={18} aria-hidden="true" /></Link>
        {cta.whatsapp && (
          <a href={whatsAppMessageUrl(cta.whatsapp)} target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
            <MessageCircle size={18} aria-hidden="true" /> Escríbenos por WhatsApp: {CONTACT_INFO.phone}
          </a>
        )}
      </div>
    </section>
  );
}
