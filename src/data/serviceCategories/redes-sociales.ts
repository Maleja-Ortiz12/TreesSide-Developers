import { Camera, ChartNoAxesColumnIncreasing, Goal, Layers, Leaf, Megaphone, Pencil, Smartphone, Sprout } from 'lucide-react';
import type { ServiceCategory } from './types';

// Layout, offers and art from Images/Marca, fotografía y presencia digital-2 redes mockup actualizado.png; commercial and
// SEO copy from odd/tasks/service-pages-remaining.md S6: only the five confirmed offers below, fees distinguished from
// production and advertising budget, and no promise of followers, sales or results.
export const redesSociales: ServiceCategory = {
  slug: 'redes-sociales',
  label: 'Redes sociales, marketing y marca',
  icon: Megaphone,
  metaTitle: 'Redes sociales, marketing y marca | TreesSet Developers',
  metaDescription: 'Gestión de redes sociales, marketing digital, fotografía e identidad de marca para tu negocio, con alcance, producción y pauta definidos por separado.',
  hero: {
    title: 'Redes sociales y marca para que tu negocio se vea y',
    highlight: 'conecte.',
    lead: 'Estrategia, contenido visual y presencia digital para mostrar mejor lo que hace tu negocio.',
    cta: '',
  },
  offers: {
    title: '¿Qué hacemos por tu marca?',
    items: [
      { icon: Smartphone, title: 'Gestión de redes sociales', text: 'Estrategia, calendario, programación de contenido y manejo de comunidad dentro del alcance acordado.' },
      { icon: Megaphone, title: 'Marketing digital', text: 'Campañas con objetivos, configuración de publicidad y reporte de resultados.' },
      { icon: Camera, title: 'Fotografía y contenido', text: 'Sesiones planificadas, fotografía de productos o del negocio, edición y formatos adaptados.' },
      { icon: Leaf, title: 'Identidad y mejora de marca', text: 'Diagnóstico visual, mejora de logo, paleta de color, tipografía y consistencia de la marca.' },
      { icon: Pencil, title: 'Diseño de piezas', text: 'Diseño de posts, stories, anuncios y materiales de campaña.' },
    ],
  },
  // The band art already carries the original "Vista conceptual" pill, so the title is only an accessible caption.
  concept: {
    title: 'Vista conceptual',
    text: '',
    alt: 'Calendario de contenido, publicaciones "Tu producto, con identidad", "Conecta con lo que te inspira" y "Calidad en cada detalle", moodboard de marca y una taza antes y después de aplicar la identidad.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: '',
    items: [
      { icon: Camera, name: 'Identidad y fotografía', badge: 'Proyecto / Sesión', summary: 'Diagnóstico visual, mejora de identidad y sesión fotográfica con entregables acordados.', scope: [] },
      { icon: Layers, name: 'Presencia en redes', badge: 'Mensual recurrente', summary: 'Estrategia, calendario, diseño de piezas, programación y seguimiento de canales acordados.', scope: [] },
      { icon: Sprout, name: 'Marca en crecimiento', badge: 'Configuración inicial + Mensual', summary: 'Identidad, contenido fotográfico, redes y campañas coordinadas según alcance.', scope: [] },
    ],
    notes: ['Canales, cantidad de piezas y fotos, revisiones, sesiones y gestión de comunidad se acuerdan en la propuesta. Pauta publicitaria, desplazamientos y producción adicional se cotizan aparte.'],
  },
  // The mockup draws the steps as titles only; the lead explains how the scope is agreed.
  process: {
    title: 'Nuestro proceso',
    lead: 'Primero revisamos tus objetivos, tus canales actuales y los materiales disponibles. Después acordamos en la propuesta los canales, las piezas, las revisiones y las sesiones.',
    steps: [
      { icon: Leaf, title: 'Conocemos tu marca', text: '' },
      { icon: Goal, title: 'Definimos estrategia y estilo', text: '' },
      { icon: Camera, title: 'Producimos y publicamos', text: '' },
      { icon: ChartNoAxesColumnIncreasing, title: 'Revisamos y mejoramos', text: '' },
    ],
  },
  cta: {
    title: 'Démosle una presencia clara a tu marca.',
    text: 'Cuéntanos tus objetivos, qué canales usas hoy y con qué materiales cuentas. Con esa información preparamos una propuesta que separa honorarios, producción y presupuesto publicitario.',
    button: 'Hablemos de tu marca',
    whatsapp: 'Hola, quiero cotizar un servicio de redes sociales y marca. Mi negocio es ___ y necesito ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para negocios, emprendimientos y marcas personales que quieren comunicar con más claridad lo que hacen, ordenar sus publicaciones o mejorar su imagen visual.',
  },
  problems: {
    title: 'Tu marca, más clara en cada canal',
    items: [
      'Publicaciones sin una línea visual ni un calendario definido.',
      'Fotografías que no muestran bien tus productos o tu negocio.',
      'Un logo y unos colores que se aplican de forma distinta en cada pieza.',
      'Campañas publicitarias sin un objetivo claro ni un reporte para revisarlas.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué incluye cada propuesta?',
    items: [
      'Honorarios: estrategia, diseño de piezas, gestión de redes y reportes, según los canales y las cantidades acordados.',
      'Producción: sesiones de fotografía, edición, desplazamientos y producción adicional, cotizados según cada caso.',
      'Presupuesto publicitario: la pauta se paga a las plataformas de anuncios, se define contigo y no forma parte de los honorarios.',
    ],
    note: 'No prometemos seguidores, ventas ni resultados específicos: acordamos objetivos y revisamos los avances con los reportes definidos en la propuesta.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Pueden asegurar más seguidores o ventas?', answer: 'No. Los resultados dependen de muchos factores que no controlamos. Definimos objetivos contigo y compartimos reportes para revisar cómo avanzan las acciones acordadas.' },
      { question: '¿La pauta publicitaria está incluida en los honorarios?', answer: 'No. El presupuesto publicitario se paga directamente a las plataformas de anuncios y lo defines tú. Nuestros honorarios cubren la estrategia, la configuración y el seguimiento acordados.' },
      { question: '¿Puedo contratar solo la fotografía o la identidad de marca?', answer: 'Sí. Podemos cotizar una sesión de fotografía, la mejora de tu identidad visual o el diseño de piezas por separado, o combinarlos según lo que necesites.' },
      { question: '¿Qué debo enviar para recibir una propuesta?', answer: 'Tus objetivos, los canales que usas hoy y los materiales disponibles, como logo, fotografías o publicaciones anteriores. Con eso definimos el alcance.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['sitios-web', 'ecommerce'] },
};
