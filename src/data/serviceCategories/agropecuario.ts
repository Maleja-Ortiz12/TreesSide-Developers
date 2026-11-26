import { Boxes, ChartColumn, CircleCheck, ClipboardList, Database, Laptop, PawPrint, Sprout } from 'lucide-react';
import type { ServiceCategory } from './types';

// Copy from Images/Tecnología para la gestión agropecuaria-11.png; commercial and SEO content per
// odd/tasks/service-pages-remaining.md S11 (no offline mode, sensors or real-time tracking unless agreed). The agro app
// reference is a team member's personal project with a conceptual image, not client work.
export const agropecuario: ServiceCategory = {
  slug: 'agropecuario',
  label: 'Soluciones agropecuarias',
  icon: Sprout,
  metaTitle: 'Software para la gestión agropecuaria | TreesSet Developers',
  metaDescription: 'Desarrollamos herramientas para registrar cultivos, ganadería, actividades, inventarios y costos de tu operación agropecuaria, según tus procesos.',
  hero: {
    title: 'Software a medida',
    highlight: 'para la gestión agropecuaria',
    lead: 'Registra y consulta en un solo lugar lo que pasa en tu finca o unidad productiva: actividades, cultivos, animales, insumos y costos. Diseñamos la herramienta según tus procesos y la conectividad con la que trabajas.',
    cta: 'Cotizar mi herramienta agropecuaria',
  },
  offers: {
    title: '¿Qué te ofrecemos?',
    lead: 'Desarrollamos herramientas a la medida de tu operación agropecuaria, con módulos que se adaptan a tus actividades, registros y necesidades de gestión.',
    items: [
      { icon: Sprout, title: 'Cultivos', text: 'Siembra, labores y seguimiento de tus cultivos.' },
      { icon: PawPrint, title: 'Ganadería', text: 'Registro y control de la información de tu hato.' },
      { icon: Boxes, title: 'Gastos e inventarios', text: 'Control de gastos, insumos, productos y existencias.' },
      { icon: ChartColumn, title: 'Reportes', text: 'Consolidación de la operación en reportes claros y útiles.' },
    ],
  },
  concept: {
    title: 'Así podría verse tu operación',
    label: 'Vista conceptual · Propuesta ilustrativa',
    text: 'Una vista con lotes de cultivo, registro de animales y actividades de campo, organizada para consultarla con facilidad. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: panel de gestión agropecuaria con lotes de cultivo, registro de ganadería y registro de campo (fertilización, control de plagas, mantenimiento de cercas).',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Elige el plan que mejor se adapta a tu operación. Todos son implementaciones a la medida (pago único), con un alcance claro y definido desde el inicio.',
    items: [
      { icon: Sprout, eyebrow: 'Plan 1', name: 'Registro de campo', badge: 'Implementación (pago único)', summary: 'Digitaliza los registros de una actividad específica y consúltalos de forma organizada.', scope: ['Una actividad del campo (según necesidad).', 'Registro, consulta y organización de la información.'], billing: 'Por implementación (pago único)' },
      { icon: PawPrint, eyebrow: 'Plan 2', name: 'Gestión agropecuaria', badge: 'Implementación (pago único)', summary: 'Gestiona tu operación de cultivos o ganadería, con control de gastos, inventario y reportes según el alcance que definas.', scope: ['Módulos de cultivos o ganadería (según necesidad).', 'Gastos, inventario y reportes.'], billing: 'Por implementación (pago único)' },
      { icon: Boxes, eyebrow: 'Plan 3', name: 'Operación a medida', badge: 'Implementación (pago único)', summary: 'Una solución más completa para operaciones con múltiples unidades productivas, procesos, roles e integraciones.', scope: ['Múltiples unidades (cultivos y/o ganadería).', 'Varios procesos.', 'Gestión de roles.', 'Las integraciones que definamos.'], billing: 'Por implementación (pago único)' },
    ],
    notes: ['El alcance, los entregables y los costos externos se acuerdan antes de iniciar.'],
  },
  references: {
    title: 'Proyecto personal relacionado',
    lead: 'La aplicación de gestión agropecuaria es un proyecto personal de una integrante del equipo, no un desarrollo para un cliente. La imagen es una ilustración conceptual, no una captura real.',
    projectIds: ['equipo-aplicacion-de-gestion-agropecuaria'],
  },
  process: {
    title: 'Cómo definimos tu herramienta',
    steps: [
      { icon: ClipboardList, title: 'Operación', text: 'Conocemos tu tipo de operación y los procesos prioritarios.' },
      { icon: Database, title: 'Registros', text: 'Definimos qué información se captura, quién la registra y cómo se consulta.' },
      { icon: Laptop, title: 'Desarrollo', text: 'Construimos la herramienta según el alcance y la conectividad disponible.' },
      { icon: CircleCheck, title: 'Validación', text: 'Revisamos la herramienta contigo y ajustamos lo acordado.' },
    ],
  },
  cta: {
    title: 'Conversemos sobre tu operación',
    text: 'Cuéntanos qué tipo de operación tienes, qué procesos quieres registrar primero, cuántas personas usarán la herramienta y con qué conectividad cuentas en campo.',
    button: 'Cotizar mi solución agropecuaria',
    whatsapp: 'Hola, quiero cotizar una solución agropecuaria. Mi operación es ___ y necesito registrar ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para fincas, productores, agrónomos, ganaderos y unidades productivas que quieren dejar atrás los cuadernos y las hojas de cálculo dispersas, y consultar su información de forma ordenada.',
  },
  problems: {
    title: 'Información del campo que sí puedes consultar',
    items: [
      'Labores y actividades anotadas en cuadernos o mensajes.',
      'Dificultad para saber cuánto se ha gastado en cada lote o actividad.',
      'Insumos sin un control claro de entradas y salidas.',
      'Datos de animales o cultivos difíciles de encontrar cuando se necesitan.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Registro de actividades: labores, fechas y responsables.',
      'Cultivos: lotes, siembras y seguimiento de labores.',
      'Ganadería: registro y consulta de la información de los animales.',
      'Inventarios: insumos, productos y existencias.',
      'Costos y gastos: registro por actividad, lote o periodo.',
      'Reportes: consultas y resúmenes de la operación.',
      'Usuarios: accesos según la función de cada persona, si el proyecto lo requiere.',
    ],
    note: 'El funcionamiento sin conexión, los sensores y el seguimiento en tiempo real no se incluyen por defecto: solo se desarrollan si se evalúan y acuerdan en la propuesta.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿La herramienta funciona en zonas sin internet?', answer: 'Depende de lo que se acuerde. El funcionamiento sin conexión requiere un diseño específico, por eso revisamos la conectividad disponible antes de definir el alcance.' },
      { question: '¿Puedo empezar registrando una sola actividad del campo?', answer: 'Sí. Podemos empezar por el proceso prioritario de tu operación y evaluar después otros módulos, como inventarios o costos.' },
      { question: '¿Se puede conectar con sensores o equipos de medición?', answer: 'No forma parte del alcance por defecto. Si lo necesitas, revisamos los equipos y la forma en que comparten datos antes de proponer una integración.' },
      { question: '¿Quiénes de la finca pueden usar la herramienta?', answer: 'Definimos los usuarios y sus permisos según tu operación; por ejemplo, quien registra en campo y quien consulta los reportes.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['sistemas-de-gestion', 'datos-y-analitica'] },
};
