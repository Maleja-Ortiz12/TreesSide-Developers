/**
 * Single source for /planes illustrations, optimized from the supplied root PNG originals.
 * Hero uses the supplied 3D laptop/tablet mockup; the originals remain untouched.
 * Card images are rendered with `object-fit: cover` in a 16:7.5 frame, so their size is not pinned here.
 */
export const PLANS_HERO_IMAGE = {
  src: '/images/plans/hero-3d.webp',
  width: 1536,
  height: 1024,
  alt: 'Mockup ilustrativo en 3D de un sitio web de arquitectura en laptop y un panel de productos en tablet',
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
