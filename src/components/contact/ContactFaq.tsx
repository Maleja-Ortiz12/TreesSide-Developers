import { ChevronDown } from 'lucide-react';
import { FAQ } from '@/data/faq';
import styles from './Contact.module.css';

export function ContactFaq() {
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(({ question, answer }) => ({
    '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
  })) };
  return <section id="preguntas-frecuentes" className={styles.faq} aria-labelledby="faq-title">
    <div className="container">
      <h2 id="faq-title">Antes de empezar, resolvamos <span>tus dudas.</span></h2>
      <div className={styles.questions}>{FAQ.map(({ question, answer }) => <details key={question}>
        <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{answer}</p>
      </details>)}</div>
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
  </section>;
}
