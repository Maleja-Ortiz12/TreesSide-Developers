import { Boxes, ChartColumn, FileText, Layers, Leaf, Network, Settings, Users } from 'lucide-react';
import { SCOPE_PROCESS_STEPS, type ServiceCategory } from './types';

// Commercial and SEO copy from the client (odd/tasks/service-pages-copy-v2.md S5, verbatim); the conceptual view and plans
// keep the copy of Images/Sistemas de gestión a medida-2.png.
export const sistemasDeGestion: ServiceCategory = {
  slug: 'sistemas-de-gestion',
  label: 'Sistemas de gestión',
  icon: Layers,
  metaTitle: 'Software de gestión a medida | TreesSet Developers',
  metaDescription: 'Creamos sistemas de gestión a medida para organizar procesos, coordinar equipos y centralizar información. Define tu proyecto con TreesSet Developers.',
  hero: {
    title: 'Software de gestión a medida',
    highlight: 'para empresas',
    lead: 'Centraliza la información y organiza los procesos que hoy manejas entre mensajes, hojas de cálculo y herramientas desconectadas. Desarrollamos software adaptado a la operación de tu empresa.',
    cta: 'Hablemos de mi operación',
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
    label: 'Interfaz conceptual · Propuesta ilustrativa',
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
    title: 'Empezamos por entender tu operación',
    lead: 'Primero entendemos cómo trabaja tu equipo. Después identificamos las prioridades y proponemos los módulos necesarios. Podemos plantear una primera versión y ampliar sus funciones por etapas.',
    steps: SCOPE_PROCESS_STEPS,
  },
  cta: {
    title: '¿Qué proceso te está quitando más tiempo?',
    text: 'Explícanos cómo lo gestionas actualmente, cuántas personas participan y qué necesitas controlar. Con eso podremos proponer una solución y estimar su alcance.',
    button: 'Cotizar mi sistema de gestión',
    whatsapp: 'Hola, quiero cotizar un sistema de gestión. Actualmente manejamos ___ con ___ y necesitamos mejorar ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para empresas y equipos que necesitan coordinar personas, consultar información y dar seguimiento a sus procesos desde un mismo sistema.',
  },
  problems: {
    title: 'Organiza los procesos que sostienen tu negocio',
    items: [
      'Información duplicada o dispersa.',
      'Falta de claridad sobre estados y responsables.',
      'Tareas repetitivas que consumen tiempo.',
      'Dificultad para consultar datos y preparar reportes.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Paneles administrativos: información y acciones según cada función.',
      'Usuarios y permisos: accesos adecuados para cada integrante.',
      'Gestión de procesos: pedidos, servicios, tareas, reservas o inventario.',
      'Seguimiento: estados, responsables y registro de cambios.',
      'Reportes: consultas, filtros y exportaciones según tus necesidades.',
      'Integraciones: conexión con otras herramientas cuando sea técnicamente viable.',
      'Automatización: acciones para reducir tareas repetitivas.',
    ],
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Debo reemplazar todas mis herramientas?', answer: 'No necesariamente. Primero revisamos cuáles conviene conservar, cuáles pueden integrarse y qué procesos requieren una solución nueva.' },
      { question: '¿Pueden conectar el sistema con herramientas que ya usamos?', answer: 'Podemos evaluar integraciones según las APIs, permisos, documentación y restricciones de cada proveedor.' },
      { question: '¿Podemos desarrollar el sistema por módulos?', answer: 'Sí, podemos proponer una primera versión con los procesos prioritarios y definir ampliaciones posteriores, según la arquitectura y el alcance acordados.' },
      { question: '¿Cómo se calcula el presupuesto?', answer: 'Revisamos los procesos, roles de usuario, módulos, integraciones y necesidades de implementación. Con esa información preparamos una propuesta.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['automatizacion'] },
};
