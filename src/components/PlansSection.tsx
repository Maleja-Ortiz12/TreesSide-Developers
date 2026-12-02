import { PlansHero, PlansOverview, PlansComparison, PlansConditions, PlansCustom } from './plans/PlansMockup';
import { PlanScopeDialogs } from './plans/PlanScopeDialogs';
import { PlanDialogEnhancer } from './plans/PlanDialogEnhancer';
import styles from './plans/PlansMockup.module.css';

export function PlansSection() {
  return <div className={styles.page}>
    <PlansHero /><PlansOverview /><PlansComparison /><PlansConditions /><PlansCustom />
    <PlanScopeDialogs /><PlanDialogEnhancer />
  </div>;
}
