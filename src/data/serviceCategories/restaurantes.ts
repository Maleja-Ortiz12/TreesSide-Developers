import { Boxes, ChartColumn, ChefHat, Code, FileText, Monitor, Printer, ShoppingCart, Users, UtensilsCrossed } from 'lucide-react';
import type { ServiceCategory } from './types';

// Copy from Images/Restaurante conectado_ servicios y planes-5.png, combined with the flow,
// POS conceptual view and La Lupe reference of Images/mockup de restaurantes.png.
export const restaurantes: ServiceCategory = {
  slug: 'restaurantes',
  label: 'Restaurantes',
  icon: UtensilsCrossed,
  metaTitle: 'Web, carta digital y sistema para restaurantes | TreesSet Developers',
  metaDescription: 'Web con carta y precios, pedidos en línea y un sistema para cocina, caja e inventarios, según lo que necesite tu restaurante. Cuéntanos y cotiza.',
  hero: {
    title: 'Tu restaurante,',
    highlight: 'conectado de la carta a la caja.',
    lead: 'Soluciones digitales para restaurantes que integran la presencia en línea, los pedidos, la cocina, la caja y la administración en un solo ecosistema.',
    cta: 'Solicita una asesoría',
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
    title: 'Nuestro proceso de entrega',
    lead: 'Un proceso claro, colaborativo y enfocado en la operación real de tu restaurante.',
    steps: [
      { icon: UtensilsCrossed, title: 'Operación', text: 'Conocemos tu restaurante, tu forma de trabajo y tus objetivos.' },
      { icon: FileText, title: 'Alcance', text: 'Definimos juntos las funcionalidades, módulos y entregables del plan.' },
      { icon: Code, title: 'Configuración o desarrollo', text: 'Implementamos y configuramos la solución según el alcance acordado.' },
      { icon: Users, title: 'Prueba con tu equipo', text: 'Validamos la operación contigo y tu equipo, y realizamos los ajustes finales.' },
    ],
  },
  cta: { title: 'Cotiza la solución para tu restaurante', text: 'Cuéntanos cómo trabaja tu restaurante y qué quieres mejorar primero. Definimos contigo el alcance y te enviamos una cotización.', button: 'Solicitar cotización' },
  audience: {
    title: '¿Para qué restaurantes es?',
    lead: 'Para negocios de comida que quieren ordenar su presencia en línea, su operación diaria o ambas.',
    items: [
      'Restaurantes que necesitan una web con su carta, sus sedes y un contacto fácil de encontrar.',
      'Negocios que reciben pedidos por teléfono, WhatsApp o redes sociales y quieren organizarlos.',
      'Restaurantes con servicio a la mesa que buscan conectar meseros, cocina y caja.',
      'Cocinas con servicio de catering o eventos que quieren recibir solicitudes más claras.',
    ],
  },
  problems: {
    title: 'Lo que ayuda a resolver',
    lead: 'Situaciones frecuentes en la operación de un restaurante y cómo las aborda cada módulo.',
    items: [
      { title: 'Una carta difícil de consultar', text: 'Una foto o un PDF de la carta se lee mal en el celular. Una carta web con precios se actualiza con facilidad y se comparte con un enlace.' },
      { title: 'Pedidos que se pierden', text: 'Las comandas en papel y los mensajes sueltos generan errores. Un flujo de pedidos lleva cada orden de la mesa a cocina y bar.' },
      { title: 'Un cierre de caja manual', text: 'Cuadrar las ventas al final de la jornada toma tiempo. La caja registra cobros y movimientos en un mismo lugar.' },
      { title: 'Insumos sin control', text: 'Sin registro de consumo es difícil anticipar faltantes. El inventario descuenta insumos según lo que se prepara.' },
    ],
  },
  scopeFeatures: {
    title: 'Funcionalidades según el alcance',
    lead: 'Son módulos que pueden incluirse según el alcance que acordemos: puedes empezar con la web y sumar la operación cuando la necesites.',
    items: [
      { title: 'Web y carta', text: 'Presentación del restaurante, carta con fotos y precios, sedes, horarios y botón de WhatsApp.' },
      { title: 'Pedidos para domicilio o recoger', text: 'Pedidos hechos por tus clientes en la web, con pago en línea cuando lo requieras.' },
      { title: 'Toma de pedidos en mesa', text: 'Los meseros registran cada orden por mesa en un celular o una tableta.' },
      { title: 'Comandas para cocina y bar', text: 'Cada estación recibe sus pedidos y marca en qué estado van.' },
      { title: 'Caja', text: 'Cobros, medios de pago y cierre de la jornada en un solo registro.' },
      { title: 'Inventarios y administración', text: 'Insumos, existencias, usuarios, carta y reportes operativos.' },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes sobre restaurantes',
    lead: 'Lo que suelen preguntarnos los restaurantes antes de empezar.',
    items: [
      { question: '¿Puedo empezar solo con la web y la carta?', answer: 'Sí. Puedes empezar por la presencia en línea y sumar pedidos, caja o inventarios más adelante. Definimos el alcance para que lo nuevo se conecte con lo que ya tienes.' },
      { question: '¿Puedo actualizar la carta y los precios yo mismo?', answer: 'Cuando el alcance incluye un panel de administración, sí: cambias platos, precios y fotos sin depender de nosotros. Si tu web es solo informativa, acordamos cómo se harán esas actualizaciones.' },
      { question: '¿Las pantallas de punto de venta, cocina y caja son de un restaurante real?', answer: 'No. Son vistas conceptuales que muestran cómo podría funcionar la propuesta. Cada sistema se configura o desarrolla según el alcance que acordemos con tu restaurante.' },
      { question: '¿Qué hicieron para La Lupe?', answer: 'Desarrollamos su sitio web: presentación del restaurante, menú con precios y enlace directo a cada plato, carrusel de platos destacados con fotos reales y una sección de catering con un botón que abre WhatsApp con el mensaje de cotización.' },
      { question: '¿La web puede llevar a mis clientes a WhatsApp?', answer: 'Sí. Podemos incluir botones que abren WhatsApp con un mensaje listo, o un flujo de pedidos en línea con pago, según cómo prefieras atender a tus clientes.' },
      { question: '¿Cómo se cotiza una solución para mi restaurante?', answer: 'Cuéntanos cómo opera tu restaurante y qué quieres resolver primero. Con el alcance definido te enviamos una cotización a la medida.' },
    ],
  },
  related: {
    title: 'Servicios relacionados',
    lead: 'Otras soluciones que suelen complementar la operación de un restaurante.',
    slugs: ['sitios-web', 'reservas-y-citas', 'sistemas-de-gestion'],
  },
};
