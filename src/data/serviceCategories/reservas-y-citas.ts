import { Bell, Calendar, CalendarCheck, CircleCheck, CodeXml, Headphones, Link, SlidersHorizontal, Users } from 'lucide-react';
import type { ServiceCategory } from './types';

// Commercial and SEO copy per odd/tasks/service-pages-remaining.md S10 (recordatorios, pagos y sincronización son opciones);
// the conceptual view and plans keep the copy of Images/Cada cita en su lugar-10.png.
export const reservasYCitas: ServiceCategory = {
  slug: 'reservas-y-citas',
  label: 'Reservas y citas',
  icon: CalendarCheck,
  metaTitle: 'Sistema de reservas y citas en línea | TreesSet Developers',
  metaDescription: 'Creamos agendas en línea con servicios, profesionales y disponibilidad para recibir solicitudes de reserva. Recordatorios y pagos, según el alcance.',
  hero: {
    badge: 'Reservas y citas',
    title: 'Agenda de reservas y citas',
    highlight: 'en línea',
    lead: 'Permite que tus clientes vean tus servicios y soliciten una cita en los horarios disponibles. Organizamos la agenda de tus profesionales con las reglas de atención de tu negocio.',
    cta: 'Cotizar mi agenda de reservas',
  },
  offers: {
    title: '¿Qué incluye este servicio?',
    items: [
      { icon: Calendar, title: 'Disponibilidad', text: 'Define horarios y días de atención de forma flexible.' },
      { icon: Users, title: 'Profesionales', text: 'Gestiona uno o varios profesionales y sus agendas.' },
      { icon: CalendarCheck, title: 'Reservas', text: 'Permite que tus clientes reserven en línea, de forma simple y clara.' },
      { icon: Bell, title: 'Recordatorios', text: 'Envía avisos automáticos para reducir inasistencias.' },
    ],
  },
  concept: {
    title: 'Flujo de reserva y agenda semanal',
    label: 'Vista conceptual · Propuesta ilustrativa',
    text: 'Tu cliente elige el servicio, selecciona un día y un horario disponible y completa el formulario de reserva; tú consultas la agenda semanal de cada profesional desde la administración. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: flujo de reserva del cliente en cuatro pasos (servicio, fecha y hora, datos, confirmación) y agenda semanal por profesional para la administración.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Tres opciones de implementación, según el alcance que necesites.',
    items: [
      { icon: Calendar, name: 'Agenda digital', badge: 'Implementación (pago único)', summary: 'Pon en línea tus servicios y horarios con un formulario de reserva sencillo y efectivo.', scopeLabel: 'Alcance del plan', scope: ['Configuración de servicios.', 'Definición de horarios de atención.', 'Formulario de reserva en la web.'] },
      { icon: Users, name: 'Agenda administrable', badge: 'Implementación (pago único)', featured: true, summary: 'Una agenda más completa para gestionar profesionales, disponibilidad y el estado de cada reserva desde un panel de administración.', scopeLabel: 'Alcance del plan', scope: ['Gestión de uno o varios profesionales.', 'Configuración de disponibilidad por profesional.', 'Administración de reservas y sus estados (pendiente, confirmada, cancelada, etc.).', 'Panel de administración y consulta de agenda.'] },
      { icon: Link, name: 'Reservas conectadas', badge: 'Implementación (pago único)', summary: 'Lleva tu agenda al siguiente nivel con pagos, recordatorios e integraciones según el alcance de tu operación.', scopeLabel: 'Alcance del plan', scope: ['Todo lo incluido en Agenda administrable.', 'Integración de pagos en línea (según alcance).', 'Recordatorios automáticos (según alcance).', 'Integraciones con otras herramientas (según alcance).'] },
    ],
    notes: ['Mensajería, pasarelas y mantenimiento tienen costos externos según uso.', 'El alcance, los entregables y los costos externos se acuerdan antes de iniciar.'],
  },
  // Personal project of a team member (L2), published in the project catalogue.
  references: {
    title: 'Un proyecto relacionado',
    lead: 'UptownHair es un proyecto personal de una integrante del equipo: una aplicación de reservas para salones de belleza. No es un proyecto para clientes.',
    projectIds: ['equipo-uptownhair'],
  },
  process: {
    title: 'Cómo definimos tu agenda',
    steps: [
      { icon: Headphones, title: 'Conocemos tu atención', text: 'Revisamos cómo recibes hoy las citas y quién atiende cada servicio.' },
      { icon: SlidersHorizontal, title: 'Definimos reglas', text: 'Acordamos sedes, profesionales, disponibilidad y políticas de reserva.' },
      { icon: CodeXml, title: 'Construimos la agenda', text: 'Configuramos servicios y flujo de reserva con avances revisables.' },
      { icon: CircleCheck, title: 'Probamos reservas', text: 'Verificamos solicitudes, cambios y cancelaciones antes de la entrega.' },
    ],
  },
  cta: {
    title: '¿Cómo organizas hoy tus citas?',
    text: 'Cuéntanos cuántas sedes y profesionales tienes, tus reglas de disponibilidad y tus políticas de reserva. Con eso definimos el alcance y preparamos una cotización.',
    button: 'Quiero ordenar mi agenda',
    whatsapp: 'Hola, quiero cotizar una solución de reservas y citas. Mi negocio es ___, tenemos ___ profesionales y necesito ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para negocios que atienden con cita previa, como salones de belleza, consultorios, estudios o centros de servicios, y necesitan ordenar la agenda de uno o varios profesionales o sedes.',
  },
  problems: {
    title: 'Cada solicitud de cita, en un solo lugar',
    items: [
      'Citas agendadas por mensajes, llamadas y redes al mismo tiempo.',
      'Cruces de horario entre profesionales o servicios.',
      'Clientes que no saben qué horarios hay disponibles.',
      'Cancelaciones y cambios difíciles de registrar.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Catálogo de servicios: nombre, duración y profesional que lo presta.',
      'Profesionales y sedes: agenda propia para cada persona o lugar de atención.',
      'Disponibilidad: horarios, descansos y reglas de atención configurables.',
      'Solicitudes de reserva: el cliente elige servicio, fecha y hora disponibles.',
      'Administración: consulta, confirmación y cambios de citas desde un panel.',
      'Recordatorios: avisos por correo u otros canales, sujetos a integración.',
      'Pagos y sincronización: anticipos o conexión con calendarios externos, según el alcance.',
    ],
    note: 'Recordatorios, pagos y sincronización dependen de integraciones con terceros que pueden tener costos propios; se definen en la cotización.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿El cliente reserva directamente o envía una solicitud?', answer: 'Las dos opciones son posibles. Puedes confirmar cada solicitud o permitir reservas directas en los horarios disponibles, según tus políticas.' },
      { question: '¿Puedo manejar varias sedes y profesionales?', answer: 'Sí. La agenda puede organizarse por sede y por profesional, cada uno con su disponibilidad y los servicios que presta.' },
      { question: '¿Se pueden enviar recordatorios de las citas?', answer: 'Es una opción sujeta al alcance. Depende del canal elegido, como correo o mensajería, y de los proveedores que se integren.' },
      { question: '¿Cómo se manejan las cancelaciones y los cambios?', answer: 'Definimos contigo tus políticas de reserva: con cuánta anticipación se puede cancelar o reprogramar y quién puede hacerlo.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['sistemas-de-gestion', 'automatizacion'] },
};
