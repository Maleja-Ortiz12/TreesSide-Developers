import { CircleCheck, CodeXml, Database, FileText, Layers, MessageCircle, Sparkles, Target } from 'lucide-react';
import type { ServiceCategory } from './types';

// Commercial and SEO copy per odd/tasks/service-pages-remaining.md S9 (capacidades inteligentes e integraciones, S20); the
// conceptual view and plans keep the copy of Images/Servicios de inteligencia artificial y APIs-9.png.
export const inteligenciaArtificial: ServiceCategory = {
  slug: 'inteligencia-artificial',
  label: 'Inteligencia artificial y APIs',
  icon: Sparkles,
  metaTitle: 'Inteligencia artificial e integración de APIs | TreesSet Developers',
  metaDescription: 'Integramos asistentes con IA y APIs en tus sistemas a partir de casos de uso reales, con revisión humana donde haga falta. Cuéntanos qué necesitas.',
  hero: {
    title: 'Inteligencia artificial e integración de APIs',
    highlight: 'para tu negocio',
    lead: 'Incorpora capacidades inteligentes donde aportan: responder consultas sobre tu información, clasificar solicitudes o conectar tus sistemas mediante APIs. Partimos de casos de uso concretos y definimos contigo dónde hace falta revisión humana.',
    cta: 'Cotizar mi caso de uso',
  },
  offers: {
    title: '¿Qué incluye este servicio?',
    items: [
      { icon: MessageCircle, title: 'Asistentes', text: 'Conversacionales, con tu información y enfocados en tareas reales de tu operación.' },
      { icon: FileText, title: 'Documentos', text: 'Consulta y uso de documentos (guías, políticas, catálogos, etc.) como fuente de conocimiento.' },
      { icon: CodeXml, title: 'APIs', text: 'Diseño e implementación de APIs a medida para conectar datos, servicios y procesos.' },
      { icon: Layers, title: 'Integraciones', text: 'Conexión con tus sistemas, herramientas y canales de comunicación definidos.' },
    ],
  },
  concept: {
    title: 'Espacio de trabajo: Asistente, fuentes y APIs',
    label: 'Vista conceptual · Propuesta ilustrativa',
    text: 'Una vista de referencia de cómo se integran el asistente, tus fuentes de información y las APIs en una solución unificada. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: asistente conectado que responde con base en fuentes de información como documentos, catálogo, APIs y sistemas integrados.',
  },
  plans: {
    title: 'Elige la solución que se ajusta a tu necesidad',
    lead: 'Paquetes de implementación (pago único) diseñados para diferentes alcances de inteligencia, conexión de datos e integraciones.',
    items: [
      { icon: CodeXml, name: 'API a medida', summary: 'Implementación de endpoints personalizados para exponer o consumir información, con un modelo de IA y una integración puntual.', scope: ['Diseño, implementación y puesta en marcha de una API.', 'Con modelo e integración definida.'], billing: 'Pago único (implementación)' },
      { icon: MessageCircle, name: 'Asistente conectado', summary: 'Asistente conversacional enfocado en la consulta de documentos o un catálogo de información, disponible en un canal definido.', scope: ['Configuración del asistente.', 'Conexión con fuente(s) de información (documentos o catálogo).', 'Habilitación en un canal (ej. web, interno).'], billing: 'Pago único (implementación)' },
      { icon: Layers, name: 'Solución inteligente', summary: 'Solución integral con múltiples fuentes de información, flujos de trabajo, integraciones y roles de usuario, según el alcance definido.', scope: ['Diseño e implementación de una solución con varias fuentes.', 'Flujos de interacción.', 'Integraciones con sistemas.', 'Gestión de roles según necesidad.'], billing: 'Pago único (implementación)' },
    ],
    notes: ['El alcance, los entregables y los costos externos se acuerdan antes de iniciar.', 'Consumo de modelos, hosting y acompañamiento recurrente se cotizan aparte.'],
  },
  // Personal project of a team member (L2); its image is a conceptual illustration.
  references: {
    title: 'Un proyecto relacionado',
    lead: 'La API de Tienda + Asistente IA es un proyecto personal de un integrante del equipo. No es un proyecto para clientes y su imagen es una ilustración conceptual.',
    projectIds: ['equipo-api-de-tienda-asistente-ia'],
  },
  process: {
    title: 'Del caso de uso a la integración',
    steps: [
      { icon: Target, title: 'Definimos el caso de uso', text: 'Acordamos qué se quiere resolver y cómo se evaluarán las respuestas.' },
      { icon: Database, title: 'Revisamos fuentes y sistemas', text: 'Identificamos la información, los sistemas involucrados y sus accesos.' },
      { icon: CodeXml, title: 'Integramos', text: 'Construimos el asistente, la API o la integración y compartimos avances.' },
      { icon: CircleCheck, title: 'Evaluamos con ejemplos', text: 'Probamos respuestas y casos límite contigo antes de la entrega.' },
    ],
  },
  cta: {
    title: '¿Qué te gustaría resolver con IA o APIs?',
    text: 'Cuéntanos tus casos de uso, las fuentes de información disponibles y los sistemas involucrados. Con eso evaluamos la viabilidad y preparamos una cotización.',
    button: 'Quiero evaluar mi caso',
    whatsapp: 'Hola, quiero cotizar una solución de inteligencia artificial o integración de APIs. Mi negocio es ___ y necesito ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para empresas que quieren aplicar la inteligencia artificial a tareas concretas o conectar sus sistemas, plataformas y fuentes de información mediante APIs.',
  },
  problems: {
    title: 'Información y sistemas que no trabajan juntos',
    items: [
      'Preguntas frecuentes que se responden a mano consultando documentos.',
      'Sistemas que no comparten datos y obligan a registrar lo mismo dos veces.',
      'Textos, solicitudes o documentos que deben leerse y clasificarse uno por uno.',
      'Dudas sobre dónde la IA ayuda de verdad y dónde no conviene usarla.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Asistentes: respuestas basadas en tus documentos, catálogos o bases de conocimiento.',
      'Clasificación y extracción: lectura de textos o documentos para organizar su información.',
      'Desarrollo de APIs: servicios para exponer o consultar datos de tus sistemas.',
      'Integraciones: conexión con plataformas y servicios de terceros mediante sus APIs.',
      'Revisión humana: aprobación de respuestas o acciones cuando el caso lo requiere.',
    ],
    note: 'Los resultados de la IA pueden contener errores y requieren supervisión según el caso. El consumo de modelos, APIs y servicios de terceros puede generar costos que se indican en la cotización.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Las respuestas del asistente siempre son correctas?', answer: 'No. Los modelos de IA pueden equivocarse o responder con información incompleta. Por eso limitamos las fuentes, probamos con ejemplos reales y definimos en qué casos debe revisar una persona.' },
      { question: '¿Cuándo se necesita revisión humana?', answer: 'Cuando una respuesta o acción tiene consecuencias importantes, como decisiones con clientes, pagos, datos sensibles o información legal. En esos casos el sistema propone y una persona aprueba.' },
      { question: '¿Usar inteligencia artificial tiene costos recurrentes?', answer: 'Normalmente sí. Muchos modelos y servicios cobran por consumo, y algunas integraciones dependen de planes de terceros. Los identificamos en la propuesta.' },
      { question: '¿Pueden conectar sistemas aunque no usemos IA?', answer: 'Sí. Podemos desarrollar o integrar APIs para que tus sistemas compartan información, con o sin componentes de inteligencia artificial.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['automatizacion', 'datos-y-analitica', 'sistemas-de-gestion'] },
};
