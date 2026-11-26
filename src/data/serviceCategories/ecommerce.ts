import { Boxes, CreditCard, Layers, Package, ShoppingCart, Tag } from 'lucide-react';
import { SCOPE_PROCESS_STEPS, type ServiceCategory } from './types';

// Commercial and SEO copy from the client (odd/tasks/service-pages-copy-v2.md S4, verbatim); the conceptual view and plans
// keep the copy of Images/Servicios y planes de e-commerce-1.png.
export const ecommerce: ServiceCategory = {
  slug: 'ecommerce',
  label: 'E-commerce',
  icon: ShoppingCart,
  metaTitle: 'Desarrollo de tiendas virtuales | TreesSet Developers',
  metaDescription: 'Desarrollamos tiendas virtuales a medida con catálogo, carrito y opciones de pago y envío según tu proyecto. Cuéntanos qué necesita tu negocio.',
  hero: {
    title: 'Desarrollo de tiendas virtuales',
    highlight: 'para tu negocio',
    lead: 'Convierte tu catálogo en una experiencia de compra clara y fácil de usar. Creamos tiendas virtuales adaptadas a tus productos, tus clientes y la manera en que administras tu negocio.',
    cta: 'Cotizar mi tienda virtual',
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
    label: 'Vista conceptual · Propuesta ilustrativa',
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
  process: { title: 'Cómo definimos el alcance', steps: SCOPE_PROCESS_STEPS },
  cta: {
    title: 'Construyamos la tienda que necesita tu marca',
    text: 'Cuéntanos qué vendes, cuántos productos tienes, a dónde realizas envíos y cómo quieres recibir los pagos.',
    button: 'Quiero cotizar mi tienda',
    whatsapp: 'Hola, quiero cotizar una tienda virtual. Vendo ___, tengo aproximadamente ___ productos y necesito vender en ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para marcas y comercios que quieren empezar a vender por internet, renovar su tienda o dejar de gestionar todo su catálogo y sus pedidos de forma manual.',
  },
  problems: {
    title: 'Facilita el camino entre descubrir un producto y comprarlo',
    items: [
      'Catálogos desactualizados o difíciles de consultar.',
      'Consultas repetitivas sobre precios, opciones y disponibilidad.',
      'Pedidos repartidos entre mensajes y registros manuales.',
      'Experiencias de compra que resultan confusas en el celular.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Catálogo organizado: categorías, fotografías y fichas de producto.',
      'Variaciones: tallas, colores u otras opciones que necesites.',
      'Carrito y compra: selección de productos y proceso de pedido.',
      'Pagos: integración de pasarelas según el país, proveedor y requisitos.',
      'Envíos: configuración de zonas, tarifas y condiciones acordadas.',
      'Administración: gestión de productos, existencias y pedidos.',
      'Cuentas de clientes: historial de compras y funciones definidas para el proyecto.',
    ],
    note: 'Las integraciones, costos de terceros y funcionalidades se especifican en la cotización.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Puedo empezar con un catálogo y añadir compra en línea después?', answer: 'Podemos evaluar una implementación por etapas. Conviene definir desde el inicio qué funciones necesitarás incorporar para planear la solución.' },
      { question: '¿Qué métodos de pago puedo ofrecer?', answer: 'Depende del país, de las pasarelas disponibles y de los requisitos de tu negocio. Revisamos las opciones antes de definir la integración.' },
      { question: '¿Puedo administrar mis productos y pedidos?', answer: 'Podemos incluir herramientas para gestionar productos, precios, existencias y pedidos, según el alcance acordado.' },
      { question: '¿La cotización incluye dominio, alojamiento y comisiones de pago?', answer: 'La propuesta debe indicar qué incluye y qué servicios tienen costos externos o recurrentes, como dominio, alojamiento, pasarelas o herramientas de terceros.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['sistemas-de-gestion', 'automatizacion'] },
};
