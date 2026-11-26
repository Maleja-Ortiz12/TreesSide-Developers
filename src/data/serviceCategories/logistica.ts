import { ArrowLeftRight, Box, Boxes, Calculator, ChartColumn, CircleCheck, Code, MapIcon, Network, Truck, Users } from 'lucide-react';
import type { ServiceCategory } from './types';

// Commercial and SEO copy per odd/tasks/service-pages-remaining.md S4 (ubicación, evidencias y seguimiento son opciones);
// the conceptual view and plans keep the copy of Images/Control logístico para cada movimiento-4.png.
export const logistica: ServiceCategory = {
  slug: 'logistica',
  label: 'Logística empresarial',
  icon: Truck,
  metaTitle: 'Software de logística empresarial | TreesSet Developers',
  metaDescription: 'Desarrollamos herramientas para coordinar tareas, servicios, rutas, propiedades y equipos, con ubicación y seguimiento según el alcance acordado.',
  hero: {
    badge: 'Logística empresarial',
    title: 'Software de logística',
    highlight: 'para coordinar tu operación',
    lead: 'Organiza en un solo lugar las tareas, los servicios y las rutas de tu equipo. Creamos herramientas para asignar trabajo, consultar su estado y coordinar a las personas que lo realizan.',
    cta: 'Cotizar mi solución logística',
  },
  offers: {
    title: '¿Qué ofrecemos?',
    lead: 'Soluciones de logística empresarial que te dan orden, trazabilidad y control en tu operación.',
    items: [
      { icon: Calculator, title: 'Cálculo de carga', text: 'Calcula y organiza la carga según tu operación, reglas y restricciones.' },
      { icon: Boxes, title: 'Inventarios', text: 'Registra, consulta y controla existencias con trazabilidad.' },
      { icon: ArrowLeftRight, title: 'Flujos operativos', text: 'Gestiona movimientos (entradas, salidas, traslados) con reglas de tu operación.' },
      { icon: ChartColumn, title: 'Reportes', text: 'Genera reportes claros de inventarios, movimientos y operación.' },
    ],
  },
  concept: {
    title: 'Una vista integrada de tu operación logística.',
    label: 'Vista conceptual · Propuesta ilustrativa',
    text: 'Ejemplo conceptual de una calculadora de carga y un tablero de control de bodega con inventarios, movimientos y reportes. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: calculadora de carga por tipo de unidad, dimensiones y peso, junto a un tablero de control de bodega con productos, existencias y ubicaciones.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Elige el alcance que se ajusta a tu operación. Son paquetes de implementación (pago único), con la posibilidad de soporte recurrente opcional por cotización independiente.',
    items: [
      { icon: Box, name: 'Herramienta puntual', summary: 'Implementación única de una calculadora o un registro para un proceso específico de tu operación logística.', scopeLabel: 'Alcance sugerido', scope: ['Una calculadora o registro (según necesidad).', 'Reglas básicas del proceso.', 'Interfaz de uso clara y funcional.'], billing: 'Pago único (implementación)' },
      { icon: Boxes, name: 'Control operativo', summary: 'Implementación única de un sistema de control operativo con inventario, movimientos, roles y reportes, según el alcance definido.', scopeLabel: 'Alcance sugerido', scope: ['Gestión de inventarios (altas, bajas, ajustes).', 'Registro de movimientos (entradas, salidas, traslados).', 'Roles y permisos de acceso.', 'Reportes operativos (según necesidad).'], billing: 'Pago único (implementación)' },
      { icon: Network, name: 'Integración empresarial', summary: 'Implementación única con conexión de sistemas, reglas de negocio y flujos a medida para una operación logística más integrada.', scopeLabel: 'Alcance sugerido', scope: ['Conexión con sistemas existentes (según necesidad).', 'Reglas de negocio personalizadas.', 'Flujos operativos a medida de tu operación.', 'Módulos, reportes y ajustes según alcance.'], billing: 'Pago único (implementación)' },
    ],
    notes: ['Soporte recurrente (opcional): mantenimiento, ajustes y acompañamiento posterior a la implementación, con cotización independiente.', 'El alcance, los entregables y los costos externos se acuerdan antes de iniciar.'],
  },
  // Personal project of a team member (L2); never employment experience presented as logistics or client work.
  references: {
    title: 'Un proyecto relacionado',
    lead: 'La Calculadora de contenedores es un proyecto personal de un integrante del equipo para organizar la carga de cajas y palés. No es un proyecto para clientes y su imagen es una ilustración conceptual.',
    projectIds: ['equipo-calculadora-de-contenedores'],
  },
  process: {
    title: 'Cómo definimos el alcance',
    steps: [
      { icon: MapIcon, title: 'Conocemos tu operación', text: 'Revisamos cómo se asignan, realizan y cierran hoy las tareas.' },
      { icon: Users, title: 'Definimos roles y zonas', text: 'Acordamos usuarios, zonas de operación y necesidades de seguimiento.' },
      { icon: Code, title: 'Desarrollamos', text: 'Construimos la herramienta y compartimos avances revisables.' },
      { icon: CircleCheck, title: 'Probamos con tu equipo', text: 'Verificamos los flujos acordados con quienes los usarán antes de la entrega.' },
    ],
  },
  cta: {
    title: '¿Cómo coordinas hoy tu operación?',
    text: 'Cuéntanos tu proceso actual, el número de usuarios que participarán, tus zonas de operación y qué necesitas en el seguimiento de cada tarea. Con eso definimos el alcance y preparamos una cotización.',
    button: 'Solicitar cotización logística',
    whatsapp: 'Hola, quiero cotizar una solución de logística. Mi negocio es ___, operamos en ___ y necesito coordinar ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para empresas que coordinan personal, servicios a domicilio, rutas de entrega, propiedades o equipos y necesitan saber qué se asignó, a quién y en qué estado está.',
  },
  problems: {
    title: 'Coordina el trabajo que ocurre fuera de la oficina',
    items: [
      'Tareas y servicios asignados por mensajes que se pierden entre conversaciones.',
      'Poca visibilidad sobre qué está pendiente, en curso o terminado.',
      'Rutas y visitas que se planean a mano cada jornada.',
      'Información de propiedades, equipos o clientes repartida en varios archivos.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Asignación de tareas y servicios: quién hace qué, dónde y con qué prioridad.',
      'Rutas y visitas: organización de recorridos y paradas según tu operación.',
      'Propiedades y equipos: registro de lugares, activos o vehículos y su historial.',
      'Estados: tareas pendientes, en curso o terminadas, visibles para tu equipo.',
      'Ubicación: registro de la posición del personal, si el proyecto lo requiere.',
      'Evidencias: fotografías, firmas o notas al cerrar una tarea, según el alcance.',
      'Seguimiento: historial y reportes de las tareas realizadas.',
      'Cálculo de carga: herramientas para organizar cajas, palés o contenedores.',
    ],
    note: 'Ubicación, evidencias y seguimiento son opciones que se definen según el alcance. Los servicios de mapas, mensajería o almacenamiento pueden tener costos de terceros que se indican en la cotización.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿La herramienta puede registrar la ubicación del personal?', answer: 'Podemos evaluarlo. Depende del dispositivo, de los permisos que otorgue cada usuario y del alcance acordado; no es una función obligatoria.' },
      { question: '¿Mi equipo puede adjuntar fotos o firmas al terminar un servicio?', answer: 'Es una opción que podemos incluir para dejar evidencia de cada tarea. Definimos contigo qué datos se guardan y quién puede consultarlos.' },
      { question: '¿Sirve para distintos tipos de operación?', answer: 'La planteamos según tu caso: servicios a domicilio, mantenimiento de propiedades, entregas o visitas técnicas. Por eso empezamos revisando cómo trabajas hoy.' },
      { question: '¿Qué datos de mi operación necesitan para cotizar?', answer: 'Tu proceso actual, el número de usuarios, las zonas donde operas y qué necesitas seguir de cada tarea, como estados, ubicación o evidencias.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['sistemas-de-gestion', 'automatizacion', 'datos-y-analitica'] },
};
