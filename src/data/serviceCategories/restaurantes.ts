import { Boxes, ChartColumn, ChefHat, ClipboardCheck, Monitor, Printer, Rocket, ShoppingCart, Users, UtensilsCrossed } from 'lucide-react';
import type { ServiceCategory } from './types';

// FAQ and closing: odd/tasks/restaurantes-operacion.md S3-S5. The operational hero is `pageHero` in RestaurantLayout because
// `hero` also feeds the /servicios category card; metadata, hero, offers, flow and plans stay unchanged for shared consumers.
export const restaurantes: ServiceCategory = {
  slug: 'restaurantes',
  label: 'Restaurantes',
  icon: UtensilsCrossed,
  metaTitle: 'Desarrollo web para restaurantes | TreesSet Developers',
  metaDescription: 'Creamos páginas web, menús digitales y soluciones a medida para restaurantes. Presenta tu cocina y organiza pedidos o reservas según tus necesidades.',
  hero: {
    badge: 'SOLUCIONES PARA RESTAURANTES',
    title: 'Que descubran tu sabor.',
    highlight: 'Que sea fácil contactarte.',
    lead: 'Una web con la identidad de tu restaurante, un menú fácil de explorar y canales claros para recibir consultas.',
    cta: 'Cotizar mi web de restaurante',
    secondary: { label: 'Explorar soluciones', href: '#soluciones' },
    chips: ['Menú desde el celular', 'Ubicación y sedes', 'Contacto por WhatsApp'],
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
  process: {
    title: 'Así damos forma a tu proyecto.',
    steps: [
      { icon: UtensilsCrossed, title: 'Conocemos tu restaurante', text: 'Entendemos tu propuesta, platos, sedes y cómo atiendes hoy.' },
      { icon: ClipboardCheck, title: 'Definimos el alcance', text: 'Acordamos las funciones y contenidos de tu sitio.' },
      { icon: Monitor, title: 'Diseñamos y desarrollamos', text: 'Creamos una web alineada a la identidad de tu restaurante.' },
      { icon: Rocket, title: 'Publicamos y entregamos', text: 'Dejamos tu sitio en línea, listo para que lo uses.' },
    ],
  },
  cta: {
    title: 'Que cada pedido llegue a donde debe.',
    text: 'Cuéntanos cómo funcionan hoy tus pedidos, caja y cocina.',
    button: 'Cotizar mi solución',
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
      { question: '¿Puedo usarlo desde una tablet o computador?', answer: 'Definimos contigo los dispositivos desde los que necesitas trabajar. La compatibilidad de las funciones operativas con tu tablet o computador se valida dentro del alcance del proyecto.' },
      { question: '¿Se puede conectar con mi página o carta digital?', answer: 'Podemos desarrollar una web y carta digital con pedidos en línea, y conectar los pedidos con cocina y bar según el alcance. Si ya tienes una página o carta, evaluamos la integración antes de incluirla en la propuesta. Los pagos en línea se acuerdan por separado.' },
      { question: '¿Puedo comenzar con algunos módulos?', answer: 'Sí. Podemos definir una primera versión con las funciones que necesitas hoy, por ejemplo web, menú y contacto por WhatsApp, y evaluar nuevas funciones más adelante. El alcance y las conexiones de cada etapa se acuerdan antes de iniciar.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['sistemas-de-gestion'] },
};
