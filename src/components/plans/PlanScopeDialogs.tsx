import Link from 'next/link';
import { ArrowRight, Check, Minus, MessageCircle, RefreshCw, ClipboardList } from 'lucide-react';
import { COMMERCIAL_PLANS, formatPlanPrice, planWhatsAppUrl } from '@/data/plans';
import styles from '../PlansSection.module.css';
import mockup from './PlansMockup.module.css';

function IncludedPlan({ id, preview = false }: { id?: string; preview?: boolean }) {
  const included = COMMERCIAL_PLANS.find(plan => plan.id === id);
  if (!included) return null;
  return (
    <p className={styles.inherited}>
      Incluye todo lo de <a href={`${preview ? '/planes' : ''}#${included.id}`}>{included.name}</a>
      {' y añade las funciones de este nivel.'}
    </p>
  );
}


export function PlanScopeDialogs() {
  return <div data-plan-dialogs="">{COMMERCIAL_PLANS.map((plan, index) => <dialog key={plan.id} id={plan.id} aria-labelledby={`${plan.id}-title`} className={mockup.dialog}>
    <form method="dialog" className={mockup.closeBar}><button data-plan-close="" aria-label={`Cerrar alcance de ${plan.name}`}>Cerrar ×</button></form>
    <article data-plan={plan.id} className={styles.plan}>
              <div className={styles.planHeader}>
                <div>
                  <span className={styles.line}>{`0${index + 1} / ${plan.line}`}</span>
                  <h2 id={`${plan.id}-title`}>{plan.name}</h2>
                  <p>{plan.audience}</p>
                </div>
                <div className={styles.priceBlock}>
                  <p className={styles.price}><span>Desde</span> <strong>{formatPlanPrice(plan.price)}</strong> <small>COP</small></p>
                  <p className={styles.frequency}>Implementación · pago único</p>
                  <p className={styles.tax}>Antes de impuestos si aplican</p>
                </div>
              </div>
              <IncludedPlan id={plan.includesPlan} />
              <p className={styles.outcome}>{plan.outcome}</p>
              <div className={styles.scopeGrid}>
                <div className={styles.scope}>
                  <h3><Check size={19} aria-hidden="true" />Qué incluye</h3>
                  <ul>{plan.includes.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
                <div className={`${styles.scope} ${styles.excluded}`}>
                  <h3><Minus size={19} aria-hidden="true" />No incluye</h3>
                  <ul>{plan.excludes.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
                <div className={styles.scope}>
                  <h3><RefreshCw size={18} aria-hidden="true" />Costos recurrentes</h3>
                  <ul>{plan.recurring.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
                <div className={styles.scope}>
                  <h3><ClipboardList size={18} aria-hidden="true" />Qué necesitamos de ti</h3>
                  <ul>{plan.requirements.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              </div>
              <div className={styles.delivery}>
                <h3>Entrega y alcance</h3>
                <p>{plan.delivery}</p>
              </div>
              <div className={styles.planCta}>
                <a href={planWhatsAppUrl(plan)} target="_blank" rel="noopener noreferrer" className="btn btn-primary" aria-label={`Cotizar ${plan.name} por WhatsApp`}>
                  <MessageCircle size={18} aria-hidden="true" />Cotizar este plan
                </a>
                <Link href={`/contacto?plan=${plan.id}`} className={styles.details}>Consultar este plan <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>

<p className={mockup.detailNote}>Precios iniciales antes de impuestos si aplican. El precio final se confirma por escrito. No incluyen comisiones de pasarelas de pago ni servicios externos no indicados como incluidos.</p>
    </article>
  </dialog>)}</div>;
}
