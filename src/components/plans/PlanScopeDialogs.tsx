import Link from 'next/link';
import { ArrowRight, Check, Minus, MessageCircle, RefreshCw, ClipboardList } from 'lucide-react';
import { COMMERCIAL_PLANS, formatPlanPrice, planWhatsAppUrl } from '@/data/plans';
import mockup from './PlansMockup.module.css';

function IncludedPlan({ id, preview = false }: { id?: string; preview?: boolean }) {
  const included = COMMERCIAL_PLANS.find(plan => plan.id === id);
  if (!included) return null;
  return (
    <p className={mockup.modalInherited}>
      Incluye todo lo de <a href={`${preview ? '/planes' : ''}#${included.id}`}>{included.name}</a>
      {' y añade las funciones de este nivel.'}
    </p>
  );
}


export function PlanScopeDialogs() {
  return <div data-plan-dialogs="">{COMMERCIAL_PLANS.map((plan, index) => <dialog key={plan.id} id={plan.id} aria-labelledby={`${plan.id}-title`} className={mockup.dialog}>
    <form method="dialog" className={mockup.closeBar}><button data-plan-close="" aria-label={`Cerrar alcance de ${plan.name}`}>Cerrar ×</button></form>
    <article data-plan={plan.id} className={mockup.modalPlan}>
              <div className={mockup.modalPlanHeader}>
                <div>
                  <span className={mockup.modalLine}>{`0${index + 1} / ${plan.line}`}</span>
                  <h2 id={`${plan.id}-title`}>{plan.name}</h2>
                  <p>{plan.audience}</p>
                </div>
                <div className={mockup.modalPriceBlock}>
                  <p className={mockup.modalPrice}><span>Desde</span> <strong>{formatPlanPrice(plan.price)}</strong> <small>COP</small></p>
                  <p className={mockup.modalFrequency}>Implementación · pago único</p>
                  <p className={mockup.modalTax}>Antes de impuestos si aplican</p>
                </div>
              </div>
              <IncludedPlan id={plan.includesPlan} />
              <p className={mockup.modalOutcome}>{plan.outcome}</p>
              <div className={mockup.modalScopeGrid}>
                <section data-scope-block="includes" aria-labelledby={`${plan.id}-includes`} className={mockup.modalScope}>
                  <h3 id={`${plan.id}-includes`}><Check size={19} aria-hidden="true" />Qué incluye</h3>
                  <ul>{plan.includes.map(item => <li key={item}>{item}</li>)}</ul>
                </section>
                <section data-scope-block="excludes" aria-labelledby={`${plan.id}-excludes`} className={`${mockup.modalScope} ${mockup.modalExcluded}`}>
                  <h3 id={`${plan.id}-excludes`}><Minus size={19} aria-hidden="true" />No incluye</h3>
                  <ul>{plan.excludes.map(item => <li key={item}>{item}</li>)}</ul>
                </section>
                <section data-scope-block="recurring" aria-labelledby={`${plan.id}-recurring`} className={mockup.modalScope}>
                  <h3 id={`${plan.id}-recurring`}><RefreshCw size={18} aria-hidden="true" />Costos recurrentes</h3>
                  <ul>{plan.recurring.map(item => <li key={item}>{item}</li>)}</ul>
                </section>
                <section data-scope-block="requirements" aria-labelledby={`${plan.id}-requirements`} className={mockup.modalScope}>
                  <h3 id={`${plan.id}-requirements`}><ClipboardList size={18} aria-hidden="true" />Qué necesitamos de ti</h3>
                  <ul>{plan.requirements.map(item => <li key={item}>{item}</li>)}</ul>
                </section>
              </div>
              <section data-scope-block="delivery" aria-labelledby={`${plan.id}-delivery`} className={mockup.modalDelivery}>
                <h3 id={`${plan.id}-delivery`}>Entrega y alcance</h3>
                <p>{plan.delivery}</p>
              </section>
              <div className={mockup.modalPlanCta}>
                <a href={planWhatsAppUrl(plan)} target="_blank" rel="noopener noreferrer" className={mockup.modalQuote} aria-label={`Cotizar ${plan.name} por WhatsApp`}>
                  <MessageCircle size={18} aria-hidden="true" />Cotizar este plan
                </a>
                <Link href={`/contacto?plan=${plan.id}`} className={mockup.modalDetails}>Consultar este plan <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>

<p className={mockup.detailNote}>Precios iniciales antes de impuestos si aplican. El precio final se confirma por escrito. No incluyen comisiones de pasarelas de pago ni servicios externos no indicados como incluidos.</p>
    </article>
  </dialog>)}</div>;
}
