import { Boxes, ChartColumn, ChefHat, Monitor, Printer, ShoppingCart, Users, UtensilsCrossed } from 'lucide-react';
import { SCOPE_PROCESS_STEPS, type ServiceCategory } from './types';

// Commercial and SEO copy from the client (odd/tasks/service-pages-copy-v2.md S3, verbatim); the flow, POS conceptual
// view and plans keep the copy of Images/Restaurante conectado_ servicios y planes-5.png and Images/mockup de restaurantes.png.
export const restaurantes: ServiceCategory = {
  slug: 'restaurantes',
  label: 'Restaurantes',
  icon: UtensilsCrossed,
  metaTitle: 'Desarrollo web para restaurantes | TreesSet Developers',
  metaDescription: 'Creamos páginas web, menús digitales y soluciones a medida para restaurantes. Presenta tu cocina y organiza pedidos o reservas según tus necesidades.',
  hero: {
    title: 'Desarrollo web y soluciones digitales',
    highlight: 'para restaurantes',
    lead: 'Haz que tus clientes conozcan tu restaurante, exploren tu menú y encuentren cómo contactarte. En TreesSet Developers creamos páginas web y herramientas a medida para presentar tu cocina y organizar tu operación.',
    cta: 'Cotizar mi proyecto',
    secondary: { label: 'Conocer La Lupe', href: '/casos/la-lupe' },
  },
  offers: {
    title: '¿Qué te ofrecemos?',
    lead: 'Un conjunto de soluciones que se adaptan a la operación de tu restaurante.',
    items: [
      { icon: Monitor, title: 'Web y carta', text: 'Presencia en línea con tu carta, sedes y contacto por WhatsApp.' },
      { icon: ShoppingCart, title: 'Pedidos y cocina', text: 'Toma de pedidos (en línea o en el restaurante) y envío directo a cocina y bar.' },
      { icon: Printer, title: 'Caja y administración', text: 'Cobro, control diario y movimientos del restaurante de forma centralizada.' },
      { icon: Boxes, title: 'Inventarios', text: 'Control de insumos, existencias y consumo por preparación.' },
    ],
  },
  flow: {
    title: 'Del pedido al cierre, sin perder el hilo.',
    lead: 'De la carta al cierre de caja, una experiencia para clientes y equipo.',
    steps: [
      { icon: Users, title: 'Meseros', text: 'Toma de pedidos en mesas, con meseros o en línea.' },
      { icon: ChefHat, title: 'Cocina y bar', text: 'Envío de pedidos a cocina y bar (comandas).' },
      { icon: Printer, title: 'Caja', text: 'Cobro, control diario y movimientos del restaurante.' },
      { icon: Boxes, title: 'Inventarios', text: 'Control de insumos, existencias y consumo por preparación.' },
      { icon: ChartColumn, title: 'Administración', text: 'Carta, usuarios y reportes operativos.' },
    ],
  },
  concept: {
    title: 'Operación completa, de la mesa a la cocina.',
    text: 'Así puede verse tu restaurante en acción: mesas y pedidos en el punto de venta, cobro en caja y comandas en cocina, todo conectado.',
    alt: 'Vista conceptual: punto de venta del restaurante con mapa de mesas, pedido de la mesa 04, opciones de pago, comandas de cocina e inventario con stock bajo.',
  },
  plans: {
    title: 'Planes propuestos para tu restaurante',
    lead: 'Elige el plan que se ajusta a tu operación actual y a tus objetivos. Son paquetes comerciales que podemos adaptar en alcance según las necesidades de tu restaurante.',
    items: [
      { icon: Monitor, name: 'Presencia digital', eyebrow: 'Plan 1', badge: 'Implementación (pago único)', summary: 'Web, carta, sedes y contacto por WhatsApp.', scopeLabel: 'Incluye', scope: ['Sitio web de tu restaurante.', 'Carta digital (platos, precios y categorías).', 'Información de sedes y horarios.', 'Botón de contacto por WhatsApp.'] },
      { icon: ShoppingCart, name: 'Ventas en línea', eyebrow: 'Plan 2', badge: 'Implementación (pago único)', summary: 'Web, panel de productos, pedidos y pasarela de pagos.', scopeLabel: 'Incluye', scope: ['Todo lo del Plan 1.', 'Panel de productos y gestión de la carta.', 'Pedidos en línea (para domicilio o recoger).', 'Integración con pasarela de pagos.'] },
      {
        icon: Printer,
        name: 'Gestión integral',
        eyebrow: 'Plan 3',
        featured: true,
        summary: 'Pedidos, meseros, cocina y bar, caja, inventarios y administración.',
        scopeLabel: 'Incluye',
        scope: ['Toma de pedidos (mesas, meseros o en línea).', 'Envío de pedidos a cocina y bar (comandas).', 'Caja y control de ventas.', 'Inventarios (insumos, existencias y consumo).', 'Administración (carta, usuarios, reportes operativos).'],
        modes: [
          { title: 'Suscripción', text: 'Uso continuo del sistema, con actualizaciones y soporte.' },
          { title: 'Personalizado · pago único', text: 'Implementación a la medida, según el alcance acordado.' },
        ],
      },
    ],
    notes: ['El alcance, los entregables y los costos externos se acuerdan antes de iniciar.', 'Infraestructura, mantenimiento y servicios externos según alcance.'],
  },
  references: {
    title: 'Proyecto destacado',
    lead: 'La Lupe es un proyecto real de nuestro equipo para un restaurante de comida mexicana.',
    projectIds: ['equipo-la-lupe'],
  },
  process: { title: 'Cómo definimos el alcance', steps: SCOPE_PROCESS_STEPS },
  cta: {
    title: '¿Qué necesita tu restaurante?',
    text: 'Cuéntanos cuántas sedes tienes, cómo recibes los pedidos y qué te gustaría mejorar. Con esa información definimos el alcance y preparamos una cotización.',
    button: 'Cotizar mi solución para restaurante',
    whatsapp: 'Hola, quiero cotizar una solución para mi restaurante. Mi negocio es ___ y necesito ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para restaurantes, cafeterías y negocios de comida que necesitan mejorar su presencia en internet o gestionar sus procesos con herramientas adaptadas a su forma de trabajar.',
  },
  problems: {
    title: 'Tu restaurante, más fácil de conocer y gestionar',
    items: [
      'Información y menús dispersos entre publicaciones y mensajes.',
      'Dificultad para mantener actualizados productos, precios y horarios.',
      'Pedidos y reservas que requieren demasiadas conversaciones.',
      'Procesos operativos que necesitan mayor organización.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Web del restaurante: concepto, fotografías, platos destacados, horarios y sedes.',
      'Menú digital: categorías, productos, descripciones y precios.',
      'Pedidos por WhatsApp: selección de productos y envío del pedido para confirmar disponibilidad.',
      'Reservas: solicitudes o gestión de disponibilidad, según el alcance.',
      'Panel administrativo: actualización de información, productos y pedidos.',
      'Gestión operativa: herramientas para cocina, caja e inventario, si el proyecto lo requiere.',
    ],
    note: 'Definimos contigo las funciones necesarias y las incluimos expresamente en la propuesta.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Puedo empezar solo con una página y un menú digital?', answer: 'Sí. Podemos definir una primera versión enfocada en presentar tu restaurante, mostrar el menú y facilitar el contacto, y evaluar nuevas funciones más adelante.' },
      { question: '¿Puedo actualizar los productos y los precios?', answer: 'Podemos incluir un panel para gestionar esa información. Esta funcionalidad debe formar parte del alcance acordado.' },
      { question: '¿Los pedidos por WhatsApp incluyen pagos en línea?', answer: 'Son funciones distintas. Podemos plantear pedidos enviados por WhatsApp o evaluar una integración de pagos, según lo que necesite el proyecto.' },
      { question: '¿Cuánto cuesta y cuánto tarda?', answer: 'Depende del número de páginas, las funcionalidades, las integraciones y los materiales disponibles. Definimos el alcance antes de presentar el presupuesto y el plazo estimado.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['sistemas-de-gestion'] },
};
