/**
 * Single source for /planes illustrations, optimized from the supplied root PNG originals.
 * Hero combines ArqViva (plan 1) and Belara (plan 2); the originals remain untouched.
 * Card images are rendered with `object-fit: cover` in a 16:7.5 frame, so their size is not pinned here.
 */
export const PLANS_HERO_IMAGE = {
  src: '/images/plans/hero.webp',
  width: 1800,
  height: 1024,
  alt: 'Propuestas ilustrativas de ArqViva en computador y celular junto al catálogo Belara y su panel de edición de productos',
};

export const PLAN_IMAGES: Record<string, { src: string; alt: string }> = {
  'impulso-web': {
    src: '/images/plans/impulso-web.webp',
    alt: 'Ilustración de un sitio web informativo para presentar un negocio en computador y celular',
  },
  'catalogo-administrable': {
    src: '/images/plans/catalogo-administrable.webp',
    alt: 'Ilustración de un catálogo de productos con su panel para editar nombre, precio y existencias',
  },
  'vende-online': {
    src: '/images/plans/vende-online.webp',
    alt: 'Ilustración de una tienda en línea con carrito de compras y botón para comprar',
  },
  'automatiza-tu-negocio': {
    src: '/images/plans/automatiza-tu-negocio.webp',
    alt: 'Ilustración de un panel de pedidos conectado a un proceso automatizado del negocio',
  },
};
