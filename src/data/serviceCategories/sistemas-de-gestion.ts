import { Boxes, ChartColumn, CircleCheck, Code, FileText, Layers, Leaf, Network, Search, Settings, Users } from 'lucide-react';
import type { ServiceCategory } from './types';

// Copy from Images/Sistemas de gestión a medida-2.png.
export const sistemasDeGestion: ServiceCategory = {
  slug: 'sistemas-de-gestion',
  label: 'Sistemas de gestión',
  icon: Layers,
  metaTitle: 'Sistemas de gestión a medida para tu operación | TreesSet Developers',
  metaDescription: 'Software de gestión modular para ordenar registros, procesos, roles y reportes de tu equipo en un solo lugar. Definimos el alcance contigo y lo cotizamos.',
  hero: {
    title: 'Una operación conectada.',
    highlight: 'Un sistema hecho para ti.',
    lead: 'Diseñamos e implementamos sistemas de gestión modulares que organizan tu operación, centralizan la información y se adaptan a la forma de trabajar de tu equipo.',
    cta: 'Solicitar una consulta',
  },
  offers: {
    title: '¿Qué puedes hacer con tu sistema?',
    items: [
      { icon: Users, title: 'Roles', text: 'Define permisos y niveles de acceso según tu operación.' },
      { icon: FileText, title: 'Registros', text: 'Centraliza y mantén organizada la información de tu equipo y procesos.' },
      { icon: Network, title: 'Procesos', text: 'Gestiona flujos de trabajo de forma clara y ordenada.' },
      { icon: ChartColumn, title: 'Reportes', text: 'Consulta y analiza la información clave para tu operación.' },
    ],
  },
  concept: {
    title: 'Panel de operación',
    text: 'Tu sistema de gestión reúne registros, procesos, reportes y roles en un panel de operación, con los procesos en curso y la actividad de la operación a la vista. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: panel de operación de un sistema de gestión con accesos a registros, procesos, reportes y roles, procesos en curso y un gráfico de actividad.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Elige el alcance que mejor se ajusta a tu operación. Todos los planes son implementaciones únicas (diseño, construcción, pruebas y puesta en marcha).',
    items: [
      { icon: Leaf, name: 'Módulo esencial', badge: 'Implementación única', summary: 'Ideal para iniciar con un proceso específico y organizar la información clave de tu operación.', scope: ['Implementación de un (1) proceso.', 'Gestión de registros asociados.', 'Permisos básicos de acceso.'], billing: 'Pago único (implementación)' },
      { icon: Boxes, name: 'Gestión conectada', badge: 'Implementación única', featured: true, summary: 'Una solución más completa para operar varios procesos de forma integrada y con mejor control.', scope: ['Implementación de varios módulos (p. ej. registros, procesos y reportes).', 'Gestión de roles y permisos.', 'Configuración de flujos de trabajo.', 'Reportes operativos de la operación.'], billing: 'Pago único (implementación)' },
      { icon: Settings, name: 'Plataforma a medida', badge: 'Implementación única', summary: 'Una solución diseñada para necesidades específicas, con integraciones, reglas de operación y módulos personalizados.', scope: ['Diseño de la arquitectura y módulos requeridos.', 'Integraciones con otras herramientas o fuentes.', 'Reglas de negocio y automatizaciones de la operación.', 'Módulos personalizados según tu necesidad.'], billing: 'Pago único (implementación)' },
    ],
    notes: ['Suscripción disponible cuando exista una plataforma compatible con tu operación; condiciones por acordar.', 'El alcance, los entregables y los costos externos se acuerdan antes de iniciar.'],
  },
  process: {
    title: 'Proceso de entrega',
    lead: 'Un camino claro y colaborativo para que tu sistema quede en operación.',
    steps: [
      { icon: Search, title: 'Operación', text: 'Entendemos tu operación, objetivos y necesidades.' },
      { icon: Layers, title: 'Módulos', text: 'Definimos los módulos, roles, procesos y alcance del sistema.' },
      { icon: Code, title: 'Construcción', text: 'Diseñamos, desarrollamos y configuramos la solución de acuerdo con lo definido.' },
      { icon: CircleCheck, title: 'Validación', text: 'Probamos el sistema contigo, ajustamos lo necesario y lo dejamos en operación.' },
    ],
  },
  cta: { title: 'Cotiza tu sistema de gestión', text: 'Cuéntanos cómo trabaja hoy tu equipo y qué proceso quieres ordenar primero. Con esa información definimos el alcance y te enviamos una cotización.', button: 'Cotizar mi sistema' },
  audience: {
    title: '¿Para quién es?',
    lead: 'Para equipos cuya operación ya no cabe en hojas de cálculo, correos y mensajes.',
    items: [
      'Empresas y pymes con la información repartida en archivos, correos y chats.',
      'Áreas operativas que necesitan seguir solicitudes, órdenes o casos por etapas.',
      'Organizaciones con varios roles que deben consultar o editar información distinta.',
      'Negocios con procesos propios que no encajan en un software genérico.',
    ],
  },
  problems: {
    title: 'Problemas que resuelve',
    lead: 'Señales de que tu operación necesita un sistema propio.',
    items: [
      { title: 'Información dispersa', text: 'Cada persona guarda los datos en su propio archivo. El sistema reúne los registros en un solo lugar.' },
      { title: 'Procesos que dependen de la memoria', text: 'Las tareas avanzan a punta de recordatorios. Los flujos de trabajo muestran en qué etapa está cada caso y quién lo atiende.' },
      { title: 'Accesos sin control', text: 'Todos ven todo o nadie sabe quién cambió qué. Los roles y permisos definen qué puede consultar o editar cada persona.' },
      { title: 'Reportes armados a mano', text: 'Preparar un informe implica copiar y pegar datos. Los reportes salen de la información que el equipo ya registró.' },
    ],
  },
  scopeFeatures: {
    title: 'Funcionalidades según el alcance',
    lead: 'Son módulos que pueden incluirse según el alcance acordado; empezamos por lo que tu operación necesita primero.',
    items: [
      { title: 'Registros', text: 'Formularios y listados para clientes, productos, activos u otra información de tu operación.' },
      { title: 'Flujos de trabajo', text: 'Etapas, responsables y estados para solicitudes, órdenes o casos.' },
      { title: 'Roles y permisos', text: 'Accesos diferenciados según el cargo o el área.' },
      { title: 'Reportes y tableros', text: 'Consultas, filtros y exportación de la información clave.' },
      { title: 'Notificaciones', text: 'Avisos cuando un proceso cambia de etapa o requiere una acción.' },
      { title: 'Integraciones', text: 'Conexión con herramientas o fuentes de datos que ya usas, cuando lo permiten.' },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes sobre sistemas de gestión',
    lead: 'Lo que suelen preguntarnos los equipos antes de empezar.',
    items: [
      { question: '¿Por qué un sistema a medida y no un software ya hecho?', answer: 'Un software genérico obliga a adaptar tu proceso a sus pantallas. Un sistema a medida se construye alrededor de cómo trabaja tu equipo, con los módulos que realmente usas. Si una herramienta existente te sirve, también te lo diremos.' },
      { question: '¿Podemos empezar con un solo proceso?', answer: 'Sí. Puedes empezar por el proceso que más pesa en tu operación y sumar módulos después, sobre la misma base.' },
      { question: '¿Qué pasa con la información que ya tenemos en hojas de cálculo?', answer: 'Revisamos tus archivos actuales y, si el alcance lo incluye, preparamos la carga inicial de esos datos en el sistema.' },
      { question: '¿Quién puede usar el sistema?', answer: 'Las personas que definas. Cada usuario entra con su propia cuenta y ve solo lo que su rol le permite.' },
      { question: '¿Cómo se cotiza un sistema de gestión?', answer: 'Primero entendemos tu operación y definimos módulos, roles y procesos. Con ese alcance acordado preparamos la cotización.' },
    ],
  },
  related: {
    title: 'Servicios relacionados',
    lead: 'Servicios que complementan un sistema de gestión.',
    slugs: ['automatizacion', 'datos-y-analitica', 'logistica'],
  },
};
