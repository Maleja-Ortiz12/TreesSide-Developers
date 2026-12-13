import { MessageCircle, ClipboardCheck, FileText } from 'lucide-react';
import styles from './Contact.module.css';

const STEPS = [
  { title: 'Conocemos tu necesidad', description: 'Revisamos lo que quieres construir o mejorar.', Icon: MessageCircle },
  { title: 'Aclaramos el alcance', description: 'Conversamos sobre objetivos, prioridades y entregables.', Icon: ClipboardCheck },
  { title: 'Preparamos una propuesta', description: 'Definimos contigo el alcance, precio y etapas.', Icon: FileText },
];

export function ContactTopics() {
  return <section id="temas-contacto" className={styles.topics} aria-labelledby="contact-topics-title">
    <div className="container">
      <h2 id="contact-topics-title">¿Qué pasa después de escribirnos?</h2>
      <ol>{STEPS.map(({ title, description, Icon }, index) => <li key={title} className={styles.topic}>
        <span className={styles.number}>0{index + 1}</span>
        <Icon size={70} strokeWidth={1.3} aria-hidden="true" />
        <h3>{title}</h3><p>{description}</p>
      </li>)}</ol>
    </div>
  </section>;
}
