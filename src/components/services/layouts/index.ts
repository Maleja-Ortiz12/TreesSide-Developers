import type { ComponentType } from 'react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { RestaurantLayout } from './RestaurantLayout';
import { GamesLayout } from './GamesLayout';
import { StreamingLayout } from './StreamingLayout';
import { SocialLayout } from './SocialLayout';
import { EcommerceLayout } from './EcommerceLayout';
import { DatosLayout } from './DatosLayout';
import { SistemasLayout } from './SistemasLayout';
import { ReservasLayout } from './ReservasLayout';
import { SoporteLayout } from './SoporteLayout';
import { InfraLayout } from './InfraLayout';
import { LogisticaLayout } from './LogisticaLayout';
import { AgroLayout } from './AgroLayout';
import { MarketplacesLayout } from './MarketplacesLayout';
import { CorporateLayout } from './CorporateLayout';

/** Categories whose mockup has its own structure instead of the shared category template. */
export const CUSTOM_LAYOUTS: Record<string, ComponentType<{ category: ServiceCategory }>> = {
  ecommerce: EcommerceLayout,
  'sistemas-de-gestion': SistemasLayout,
  'datos-y-analitica': DatosLayout,
  restaurantes: RestaurantLayout,
  videojuegos: GamesLayout,
  streaming: StreamingLayout,
  'redes-sociales': SocialLayout,
  'reservas-y-citas': ReservasLayout,
  'soporte-tecnico': SoporteLayout,
  infraestructura: InfraLayout,
  logistica: LogisticaLayout,
  agropecuario: AgroLayout,
  marketplaces: MarketplacesLayout,
  'sitios-web': CorporateLayout,
};
