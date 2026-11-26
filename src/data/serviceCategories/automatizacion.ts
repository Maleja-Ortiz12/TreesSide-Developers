import { Bot, CircleCheck, FileIcon, Layers, Link, MapIcon, Play, Settings, SlidersHorizontal, Workflow } from 'lucide-react';
import type { ServiceCategory } from './types';

// Commercial and SEO copy per odd/tasks/service-pages-remaining.md S8 (flujos y tareas, S20); the conceptual view and plans
// keep the copy of Images/Automatización empresarial_ menos tareas, más tiempo-8.png. No verified project for this service.
export const automatizacion: ServiceCategory = {
  slug: 'automatizacion',
  label: 'Automatización empresarial',
  icon: Workflow,
  metaTitle: 'Automatización de procesos empresariales | TreesSet Developers',
  metaDescription: 'Automatizamos flujos y tareas repetitivas conectando las herramientas que ya usas. Revisamos accesos y APIs antes de proponer cada automatización.',
  hero: {
    badge: 'Automatización empresarial',
    title: 'Automatización de procesos',
    highlight: 'y tareas repetitivas',
    lead: 'Conecta las aplicaciones que ya usa tu empresa y reduce el trabajo de copiar datos, enviar avisos o preparar documentos a mano. Diseñamos flujos que ejecutan esas tareas con las reglas que definamos contigo.',
    cta: 'Cotizar mi automatización',
  },
  offers: {
    title: '¿Qué incluye este servicio?',
    lead: 'Automatizamos tareas, conectamos herramientas y organizamos la información para que tus procesos sean más ágiles, ordenados y consistentes.',
    items: [
      { icon: Bot, title: 'RPA', text: 'Automatización de tareas repetitivas en tus sistemas.' },
      { icon: Link, title: 'Integración de herramientas', text: 'Conexión y flujo de información entre las aplicaciones que usas.' },
      { icon: FileIcon, title: 'Documentos', text: 'Generación, transformación y organización de documentos de forma automática.' },
      { icon: Play, title: 'Ejecuciones', text: 'Programación y ejecución automatizada de procesos según tus reglas.' },
    ],
  },
  concept: {
    title: 'Así puede verse tu automatización',
    label: 'Vista conceptual · Propuesta ilustrativa',
    text: 'Un flujo que recibe información, la procesa con reglas definidas, la integra en tus herramientas y ejecuta las acciones correspondientes. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: flujo de automatización en cuatro pasos: recibe información, aplica reglas, integra datos y ejecuta acciones.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Tres formas de llevar la automatización a tu operación, según el alcance y el acompañamiento que necesites.',
    items: [
      { icon: Layers, name: 'Flujo puntual', eyebrow: 'Plan 1', badge: 'Implementación (una sola vez)', summary: 'Automatización de una tarea delimitada, con reglas claras y un alcance específico.', scope: ['Un flujo de automatización.', 'Reglas de negocio definidas.', 'Conexión con las herramientas necesarias.', 'Entrega y puesta en marcha.'], billing: 'Una sola vez (implementación)' },
      { icon: Link, name: 'Proceso conectado', eyebrow: 'Plan 2', badge: 'Implementación (una sola vez)', summary: 'Automatización de un proceso de varias etapas, con integración entre herramientas y manejo de errores.', scope: ['Flujo de varias etapas.', 'Integración entre herramientas.', 'Manejo de errores y validaciones.', 'Entrega, pruebas y puesta en marcha.'], billing: 'Una sola vez (implementación)' },
      { icon: Settings, name: 'Operación acompañada', eyebrow: 'Plan 3', badge: 'Implementación + servicio recurrente', featured: true, summary: 'Implementación de la automatización y un servicio recurrente de acompañamiento, con monitoreo y ajustes dentro del alcance acordado.', scope: ['Implementación del flujo o proceso acordado.', 'Monitoreo de la operación.', 'Ajustes dentro del alcance acordado.', 'Soporte y acompañamiento periódico.'], billing: 'Implementación (una sola vez) + servicio recurrente (mensual)' },
    ],
    notes: ['El alcance, los entregables y los costos externos se acuerdan antes de iniciar.', 'Licencias y servicios externos por separado.'],
  },
  process: {
    title: 'De la tarea manual al flujo automatizado',
    steps: [
      { icon: MapIcon, title: 'Mapeamos el flujo', text: 'Revisamos los pasos actuales, las aplicaciones y quién interviene.' },
      { icon: SlidersHorizontal, title: 'Definimos reglas y excepciones', text: 'Acordamos qué se automatiza, con qué frecuencia y qué pasa cuando algo falla.' },
      { icon: Settings, title: 'Construimos el flujo', text: 'Conectamos las herramientas y compartimos avances revisables.' },
      { icon: CircleCheck, title: 'Probamos con casos reales', text: 'Verificamos el flujo con ejemplos de tu proceso antes de la entrega.' },
    ],
  },
  cta: {
    title: '¿Qué tarea repite tu equipo una y otra vez?',
    text: 'Cuéntanos cómo funciona hoy el flujo actual, qué aplicaciones usas, con qué frecuencia se repite el proceso y qué excepciones aparecen. Con eso evaluamos la viabilidad y preparamos una cotización.',
    button: 'Quiero automatizar un proceso',
    whatsapp: 'Hola, quiero cotizar una solución de automatización. Mi negocio es ___, usamos ___ y necesito automatizar ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para equipos que repiten los mismos pasos entre correos, hojas de cálculo, formularios y otras aplicaciones, y quieren dedicar ese tiempo a trabajo que sí requiere criterio.',
  },
  problems: {
    title: 'Menos pasos manuales entre tus herramientas',
    items: [
      'Datos que se copian a mano de una aplicación a otra.',
      'Avisos, correos o documentos que alguien debe preparar cada vez.',
      'Errores de digitación al pasar información entre sistemas.',
      'Procesos que se detienen cuando la persona encargada no está.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Flujos entre aplicaciones: datos que pasan de un sistema a otro con reglas definidas.',
      'Formularios y registros: información que se recibe, valida y guarda sin reescribirla.',
      'Documentos: generación de archivos a partir de plantillas e información existente.',
      'Avisos: correos o notificaciones cuando ocurre un evento acordado.',
      'Tareas programadas: procesos que se ejecutan con la frecuencia definida.',
      'Manejo de excepciones: alertas o revisión de una persona cuando un caso no cumple las reglas.',
    ],
    note: 'La viabilidad depende de los accesos, las APIs y las restricciones de cada herramienta. Licencias y servicios externos se indican en la cotización.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Se puede automatizar cualquier aplicación?', answer: 'No siempre. Depende de que la herramienta ofrezca una API, integraciones o accesos que lo permitan, y de sus restricciones de uso. Lo revisamos antes de proponer la solución.' },
      { question: '¿Qué pasa cuando un caso no encaja en las reglas?', answer: 'Definimos las excepciones desde el inicio. El flujo puede detenerse, enviar un aviso o dejar el caso para que lo revise una persona.' },
      { question: '¿La automatización reemplaza a mi equipo?', answer: 'No es el objetivo. Se encarga de pasos repetitivos y deja a las personas las tareas que requieren criterio, aprobación o atención al cliente.' },
      { question: '¿En qué se diferencia de un asistente con inteligencia artificial?', answer: 'La automatización ejecuta pasos con reglas definidas; un asistente con IA interpreta textos o preguntas. Si tu caso necesita ambas cosas, puede combinarse con el servicio de inteligencia artificial y APIs.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['inteligencia-artificial', 'sistemas-de-gestion', 'datos-y-analitica'] },
};
