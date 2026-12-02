import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Minus, Laptop, ClipboardList, Layers } from 'lucide-react';
import { COMMERCIAL_PLANS, formatPlanPrice } from '@/data/plans';
import { whatsAppMessageUrl } from '@/lib/enquiry';
import { PLAN_IMAGES, PLANS_HERO_IMAGE } from './planImages';
import styles from './PlansMockup.module.css';

export function PlansHero() {
  return <section id="planes-inicio" className={styles.hero} aria-labelledby="plans-title"><div className={`container ${styles.heroGrid}`}>
    <div className={styles.heroCopy}>
      <h1 id="plans-title">Elige lo que tu negocio necesita <span className="text-gradient">para avanzar.</span></h1>
      <p>Desde tu primera web hasta una tienda conectada con tu operación.</p>
      <div className={styles.actions}>
        <a href="#explorar-planes" className={styles.button}>Explorar planes <ArrowRight size={18} aria-hidden="true" /></a>
        <a href={whatsAppMessageUrl('Hola TreesSet Developers, necesito ayuda para elegir un plan')} target="_blank" rel="noopener noreferrer" className={styles.outline}>Ayúdame a elegir</a>
      </div>
    </div>
    <Image {...PLANS_HERO_IMAGE} priority sizes="(max-width: 700px) 100vw, 50vw" className={styles.heroImage} />
  </div></section>;
}
export function PlansOverview() {
  return <section id="explorar-planes" className={styles.light} aria-labelledby="plans-grid-title"><div className="container">
    <p className={styles.kicker}>SOLUCIONES PARA CADA ETAPA</p><h2 id="plans-grid-title">Un punto de partida para tu negocio.</h2>
    <div className={styles.grid}>{COMMERCIAL_PLANS.map((plan, index) => <article key={plan.id} data-plan-preview={plan.id} className={styles.card}>
      <Image {...PLAN_IMAGES[plan.id]} width={1200} height={563} sizes="(max-width: 700px) 100vw, 45vw" className={styles.cardImage} />
      <div className={styles.cardBody}><div className={styles.cardCopy}><h3>{plan.name}</h3><p>{plan.tagline}</p><ul>{plan.highlights?.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul></div>
        <div className={styles.cardAction}><p className={styles.price}><span>Desde</span><strong>{formatPlanPrice(plan.price)} COP</strong><small>Implementación · pago único</small></p>
          <Link href={`/contacto?plan=${plan.id}`} data-tone={index % 2 ? 'dark' : 'light'} className={styles.button}>Consultar este plan <ArrowRight size={16} aria-hidden="true" /></Link>
          <a href={`#${plan.id}`} className={styles.scopeLink}>Ver alcance completo</a>
        </div></div>
    </article>)}</div><p className={styles.caption}>Mockups ilustrativos. El alcance final se acuerda por escrito.</p>
  </div></section>;
}
export function PlansComparison() {
  const labels = ['Presentar servicios', 'Actualizar productos', 'Comprar y pagar online', 'Automatizar un proceso'];
  return <section id="comparativo-planes" className={styles.comparison}><div className={`container ${styles.compareGrid}`}>
    <h2 id="plans-compare-title">Compara lo que necesitas.</h2><div className={styles.tableScroll} role="region" aria-label="Comparación de planes, desplazamiento horizontal" tabIndex={0}>
      <table data-plans-comparison="" aria-labelledby="plans-compare-title"><thead><tr>{['Funcionalidad', 'Impulso Web', 'Catálogo', 'Vende Online', 'Integral'].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{COMMERCIAL_PLANS.map((scope, row) => <tr key={scope.id} data-scope-row={scope.id}><th scope="row">{labels[row]}</th>{COMMERCIAL_PLANS.map((plan, col) => <td key={plan.id} data-included={col >= row}>{col >= row ? <Check size={18} className={styles.check} aria-hidden="true" /> : <Minus size={18} aria-hidden="true" />}<span className={styles.srOnly}>{col >= row ? 'Incluido' : 'No incluido'}</span></td>)}</tr>)}</tbody>
      </table></div></div></section>;
}
export function PlansConditions() {
  const items = [
    [Laptop, 'Para empezar', 'Necesitamos el contenido de tu negocio (textos, imágenes, productos, precios, etc.) y los accesos que se requieran (por ejemplo, para integraciones o servicios externos).'],
    [ClipboardList, 'Entrega y alcance', 'Trabajamos con una propuesta acordada contigo, donde se define el alcance, los entregables y los tiempos de desarrollo.'],
    [Layers, 'Costos posteriores', 'La renovación del dominio y el hosting después del primer año, los servicios externos (como pasarelas de pago, correos, etc.) y el mantenimiento del sitio no están incluidos y se cotizan por separado, según tus necesidades.'],
  ] as const;
  return <section id="condiciones-planes" className={styles.light}><div className="container"><h2>Todo claro antes de comenzar.</h2><div className={styles.conditions}>{items.map(([Icon, title, copy]) => <div key={title}><Icon size={34} aria-hidden="true" /><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div><p className={styles.caption}>Precios iniciales en COP. Impuestos si aplican. Servicios externos y mantenimiento se cotizan por separado.</p></div></section>;
}
export function PlansCustom() {
  return <section id="planes-a-medida" className={styles.custom}><div className="container"><h2>¿Tu negocio necesita algo diferente?</h2><p>También creamos aplicaciones, plataformas e integraciones a medida.</p><Link href="/contacto" className={styles.button}>Cuéntanos qué necesitas <ArrowRight size={18} aria-hidden="true" /></Link></div></section>;
}
