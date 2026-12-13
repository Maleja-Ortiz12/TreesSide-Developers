import Image from 'next/image';
import Link from 'next/link';
import { LayoutGrid, Layers } from 'lucide-react';
import styles from './Contact.module.css';

export function ContactWork() {
  return <section className={styles.work} aria-labelledby="contact-work-title">
    <div className={`container ${styles.workInner}`}>
      <div><h2 id="contact-work-title">¿Prefieres conocer nuestro trabajo primero?</h2>
        <nav aria-label="Explora nuestro trabajo">
          <Link href="/proyectos" className="btn btn-primary"><LayoutGrid size={22} aria-hidden="true" />Ver proyectos</Link>
          <Link href="/planes" className="btn"><Layers size={22} aria-hidden="true" />Explorar planes</Link>
        </nav>
      </div>
      <figure>
        <Image src="/images/contact/interfaces.webp" alt="Collage conceptual de tienda NÓRDICA, panel NEXO y reservas ALBA" width={1200} height={800} sizes="(max-width: 960px) 100vw, 50vw" />
        <figcaption>Interfaces ilustrativas</figcaption>
      </figure>
    </div>
  </section>;
}
