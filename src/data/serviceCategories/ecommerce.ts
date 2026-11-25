import { Blocks, Boxes, CreditCard, Layers, Laptop, Package, ShoppingCart, Tag } from 'lucide-react';
import type { ServiceCategory } from './types';

// Copy from Images/Servicios y planes de e-commerce-1.png.
export const ecommerce: ServiceCategory = {
  slug: 'ecommerce',
  label: 'E-commerce',
  icon: ShoppingCart,
  metaTitle: 'Desarrollo de tienda online a la medida | TreesSet Developers',
  metaDescription: 'Creamos tu tienda online con catálogo, carrito, medios de pago, pedidos e inventario, adaptada a cómo vendes. Cuéntanos tu proyecto y cotiza tu e-commerce.',
  hero: {
    title: 'Tu tienda, conectada con',
    highlight: 'tu negocio.',
    lead: 'Desarrollamos tu tienda online para que muestres tus productos, recibas compras, gestiones pedidos y controles tu inventario desde un solo lugar.',
    cta: 'Solicita tu tienda online',
  },
  offers: {
    title: '¿Qué incluye el servicio?',
    lead: 'Una tienda online completa, con las funcionalidades clave para vender y gestionar tu operación.',
    items: [
      { icon: Tag, title: 'Catálogo', text: 'Presenta tus productos de forma clara, organizada por categorías.' },
      { icon: CreditCard, title: 'Compra y pagos', text: 'Carrito de compras y múltiples medios de pago según tus necesidades.' },
      { icon: Package, title: 'Pedidos', text: 'Recepción y gestión de pedidos con su estado de seguimiento.' },
      { icon: Boxes, title: 'Inventario', text: 'Controla la disponibilidad de tus productos y mantén tu catálogo actualizado.' },
    ],
  },
  concept: {
    title: 'Así se conecta tu tienda',
    text: 'Así se conecta la experiencia de tu cliente con la operación de tu negocio: el cliente explora tus productos por categorías, completa el checkout y tú gestionas pedidos, productos e inventario desde un panel. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: tienda con catálogo, checkout de pago y panel de administración de pedidos, productos e inventario.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Elige el alcance que se adapta a tu negocio. Todos son desarrollos de implementación (pago único).',
    items: [
      { icon: Tag, name: 'Catálogo digital', badge: 'Implementación (pago único)', summary: 'Una presencia en línea para mostrar tus productos o servicios de forma profesional.', scope: ['Sitio web con catálogo de productos.', 'Organización por categorías.', 'Página de contacto.'] },
      { icon: ShoppingCart, name: 'Tienda online', badge: 'Implementación (pago único)', featured: true, summary: 'Una tienda completa para vender en línea y gestionar tus pedidos de forma simple.', scope: ['Todo lo del plan Catálogo digital.', 'Carrito de compras.', 'Integración de medios de pago.', 'Gestión de pedidos.', 'Panel de administración de productos.'] },
      { icon: Layers, name: 'Comercio a medida', badge: 'Implementación (pago único)', summary: 'Una solución de e-commerce ajustada a tu operación, con integraciones y reglas comerciales según tu negocio.', scope: ['Todo lo del plan Tienda online.', 'Integraciones (por ejemplo: facturación, inventario, logística u otras según alcance).', 'Reglas comerciales personalizadas (descuentos, promociones, flujos o procesos específicos).'] },
    ],
    notes: ['El alcance, los entregables y los costos externos se acuerdan antes de iniciar.', 'El mantenimiento (actualizaciones, ajustes y soporte) es un servicio opcional, con cotización por separado.'],
  },
  process: {
    title: 'Proceso de entrega',
    lead: 'Un proceso claro y colaborativo para poner tu tienda en línea.',
    steps: [
      { icon: Tag, title: 'Catálogo', text: 'Definimos tus productos, categorías y la estructura de tu tienda.' },
      { icon: Laptop, title: 'Experiencia', text: 'Diseñamos la experiencia de navegación y compra, centrada en tus clientes.' },
      { icon: Blocks, title: 'Integración', text: 'Desarrollamos la tienda y configuramos pagos, pedidos y administración.' },
      { icon: ShoppingCart, title: 'Pruebas de compra', text: 'Validamos el flujo completo de compra, pagos y gestión de pedidos antes del lanzamiento.' },
    ],
  },
  cta: { title: 'Cotiza tu tienda online', text: 'Cuéntanos qué vendes, cómo recibes hoy los pedidos y qué te gustaría mejorar. Te ayudamos a definir el alcance y te enviamos una cotización.', button: 'Cotizar mi tienda online' },
  audience: {
    title: '¿Para quién es?',
    lead: 'Para negocios que ya venden, o están por empezar, y quieren hacerlo también en línea con orden.',
    items: [
      'Marcas y tiendas físicas que quieren abrir un canal de venta en internet.',
      'Negocios que hoy venden por WhatsApp o redes sociales y pierden pedidos entre mensajes.',
      'Emprendimientos con productos propios que necesitan mostrarlos de forma profesional.',
      'Empresas que requieren reglas comerciales propias o conectar la tienda con otras herramientas.',
    ],
  },
  problems: {
    title: 'Problemas que resuelve',
    lead: 'Lo que suele complicarse cuando las ventas en línea crecen sin una tienda propia.',
    items: [
      { title: 'Pedidos dispersos', text: 'Los pedidos llegan por varios canales y cuesta saber cuáles están pagados o pendientes. La tienda los reúne en un panel con su estado.' },
      { title: 'Compras que se quedan a medias', text: 'Cuando comprar depende de escribir y esperar respuesta, el proceso se alarga. El carrito y el pago en línea permiten completar la compra en la misma visita.' },
      { title: 'Productos sin disponibilidad', text: 'Publicar productos agotados genera reclamos. La tienda y el inventario trabajan con la misma información.' },
      { title: 'Trabajo manual repetido', text: 'Copiar pedidos a hojas de cálculo consume tiempo y produce errores. El panel de administración centraliza productos, pedidos y existencias.' },
    ],
  },
  scopeFeatures: {
    title: 'Funcionalidades según el alcance',
    lead: 'Son módulos que pueden incluirse en tu tienda según el alcance que acordemos; no todos los proyectos los necesitan.',
    items: [
      { title: 'Catálogo por categorías', text: 'Fichas de producto con fotos, descripción, variantes y búsqueda.' },
      { title: 'Carrito y checkout', text: 'Proceso de compra con datos de envío y resumen del pedido.' },
      { title: 'Medios de pago', text: 'Integración con una pasarela de pagos compatible con tu país y tu negocio.' },
      { title: 'Seguimiento de pedidos', text: 'Estados de cada pedido, visibles para tu equipo en el panel.' },
      { title: 'Inventario', text: 'Existencias por producto y control de disponibilidad en la tienda.' },
      { title: 'Promociones y reglas comerciales', text: 'Descuentos, cupones o condiciones especiales para tus clientes.' },
      { title: 'Integraciones', text: 'Conexión con facturación, logística u otras herramientas que ya usas.' },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes sobre tiendas online',
    lead: 'Dudas habituales antes de poner una tienda en línea.',
    items: [
      { question: '¿Puedo administrar los productos yo mismo?', answer: 'Sí. Cuando el alcance incluye el panel de administración, puedes crear, editar y ocultar productos, actualizar existencias y revisar pedidos sin depender de nosotros para cada cambio.' },
      { question: '¿Qué medios de pago se pueden integrar?', answer: 'Trabajamos con pasarelas de pago que operen en tu país y se ajusten a tu negocio. En la conversación inicial revisamos cuál usas o cuál te conviene; sus condiciones y comisiones las define cada proveedor.' },
      { question: '¿La tienda se verá bien en el celular?', answer: 'Sí. Diseñamos la navegación y la compra pensando primero en el celular, y las probamos en distintos tamaños de pantalla antes de publicar la tienda.' },
      { question: '¿Pueden conectar la tienda con mi inventario o mi facturación?', answer: 'Es posible cuando el sistema que usas lo permite. Lo revisamos al definir el alcance y te contamos qué se puede conectar y cómo.' },
      { question: '¿Qué pasa después del lanzamiento?', answer: 'Si lo necesitas, te acompañamos con ajustes, actualizaciones y soporte como un servicio aparte, acordado contigo.' },
      { question: '¿Cómo se cotiza una tienda online?', answer: 'Depende de los módulos, las integraciones y el diseño que necesites. Primero acordamos el alcance contigo y con base en eso te enviamos la cotización.' },
    ],
  },
  related: {
    title: 'Servicios relacionados',
    lead: 'Soluciones que suelen acompañar una tienda online.',
    slugs: ['marketplaces', 'sitios-web', 'logistica'],
  },
};
