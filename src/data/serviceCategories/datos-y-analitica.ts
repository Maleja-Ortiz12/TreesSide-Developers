import { ChartColumn, CircleCheck, ClipboardList, Database, FileText, Monitor, RefreshCw, Search } from 'lucide-react';
import type { ServiceCategory } from './types';

// Commercial and SEO copy per odd/tasks/service-pages-remaining.md S3 (consulta e interpretación de información, S20); the
// conceptual view and plans keep the copy of Images/Datos visibles, decisiones más claras-3.png.
export const datosYAnalitica: ServiceCategory = {
  slug: 'datos-y-analitica',
  label: 'Datos y analítica',
  icon: ChartColumn,
  metaTitle: 'Análisis de datos y reportes para empresas | TreesSet Developers',
  metaDescription: 'Organizamos tu información, conectamos fuentes de datos y creamos reportes y tableros con los indicadores que tu equipo necesita consultar.',
  hero: {
    title: 'Análisis de datos y reportes',
    highlight: 'para tu empresa',
    lead: 'Reúne la información que hoy está repartida entre hojas de cálculo, sistemas y archivos. Organizamos tus datos y creamos reportes y tableros para que tu equipo consulte e interprete lo que necesita.',
    cta: 'Cotizar mi proyecto de datos',
  },
  offers: {
    title: '¿Qué ofrecemos en este servicio?',
    lead: 'Un conjunto de capacidades que convierten tus datos en valor real.',
    items: [
      { icon: Database, title: 'Limpieza de datos', text: 'Revisión, depuración y estandarización para datos confiables y listos para analizar.' },
      { icon: ChartColumn, title: 'BI (Inteligencia de negocio)', text: 'Modelado y análisis de información para entender el estado y la evolución de tu negocio.' },
      { icon: Search, title: 'Exploración de datos', text: 'Análisis descriptivo y exploratorio para descubrir patrones, tendencias y oportunidades.' },
      { icon: FileText, title: 'Reportes', text: 'Informes y visualizaciones claras, útiles y alineadas a tus objetivos.' },
    ],
  },
  concept: {
    title: 'Panel de análisis del negocio',
    label: 'Vista conceptual · Propuesta ilustrativa',
    text: 'Un panel que reúne tus indicadores, la evolución de cada indicador y su composición, con accesos a resumen, análisis y reportes. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: panel de análisis del negocio con cuatro indicadores, un gráfico de evolución del indicador y un gráfico de composición.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Elige el alcance que mejor se ajuste a tus necesidades.',
    items: [
      { icon: ClipboardList, name: 'Diagnóstico de datos', eyebrow: 'Plan 1', summary: 'Revisión de la calidad de tus datos, limpieza básica y hallazgos definidos.', scope: ['Diagnóstico de fuentes acordadas.', 'Revisión y mejora de la calidad de datos.', 'Limpieza básica y estandarización.', 'Entrega de hallazgos y recomendaciones.'], billing: 'Implementación (única vez)' },
      { icon: Monitor, name: 'Dashboard de negocio', eyebrow: 'Plan 2', summary: 'Un tablero de control a la medida, con indicadores, filtros y visualizaciones claras.', scope: ['Integración de fuentes acordadas.', 'Definición de indicadores clave.', 'Diseño y desarrollo del dashboard.', 'Filtros y visualizaciones interactivas.'], billing: 'Implementación (única vez)' },
      { icon: RefreshCw, name: 'Analítica continua', eyebrow: 'Plan 3', summary: 'Implementación y acompañamiento para mantener tus reportes actualizados y útiles.', scope: ['Implementación inicial (fuentes, modelo y reportes).', 'Actualización de reportes según frecuencia pactada.', 'Seguimiento y ajustes según tus necesidades.', 'Acompañamiento continuo en el uso y análisis.'], billing: 'Implementación (única vez) + servicio recurrente (según la frecuencia pactada)' },
    ],
    notes: ['Fuentes, volumen y licencias se acuerdan.', 'El alcance, los entregables y los costos externos se acuerdan antes de iniciar.'],
  },
  // Personal analysis exercises of a team member (L2); their images are conceptual views.
  references: {
    title: 'Ejercicios de análisis del equipo',
    lead: 'Son ejercicios personales de análisis de un integrante del equipo; no son proyectos para clientes y sus imágenes son vistas conceptuales.',
    projectIds: ['equipo-dashboard-bi-superstore', 'equipo-eda-renta-ciudadana', 'equipo-analisis-de-ventas-de-cafeteria'],
  },
  process: {
    title: 'Cómo trabajamos con tus datos',
    steps: [
      { icon: Search, title: 'Entendemos las preguntas', text: 'Identificamos qué necesitas consultar y quién usará la información.' },
      { icon: Database, title: 'Revisamos las fuentes', text: 'Evaluamos los datos disponibles, su calidad y sus accesos.' },
      { icon: ChartColumn, title: 'Construimos reportes y tableros', text: 'Compartimos avances para validar indicadores y vistas.' },
      { icon: CircleCheck, title: 'Validamos contigo', text: 'Revisamos los resultados con tu equipo y hacemos la entrega acordada.' },
    ],
  },
  cta: {
    title: '¿Qué información necesitas consultar?',
    text: 'Cuéntanos qué fuentes de datos usas, qué indicadores necesitas y quiénes serán los usuarios que consultarán la información. Con eso definimos el alcance y preparamos una cotización.',
    button: 'Cotizar reportes y tableros',
    whatsapp: 'Hola, quiero cotizar una solución de datos y analítica. Mi negocio es ___ y necesito consultar ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para empresas y equipos que ya registran información en hojas de cálculo, sistemas o plataformas y necesitan consultarla con orden, compararla y presentarla en reportes claros.',
  },
  problems: {
    title: 'Información que existe, pero cuesta consultar',
    items: [
      'Datos repartidos entre archivos, sistemas y plataformas que no se comunican.',
      'Reportes que se arman a mano cada vez que alguien los pide.',
      'Cifras distintas para una misma pregunta según quién prepare el informe.',
      'Indicadores difíciles de seguir o de explicar al resto del equipo.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Organización de datos: revisión, limpieza y estructura de la información acordada.',
      'Conexión de fuentes: hojas de cálculo, bases de datos o sistemas, según sus accesos.',
      'Reportes: consultas y resúmenes con la información que tu equipo necesita.',
      'Tableros de indicadores: gráficos y filtros para seguir los indicadores definidos contigo.',
      'Análisis exploratorio: revisión de tendencias y patrones en los datos disponibles.',
      'Accesos: vistas según quién consulta la información.',
    ],
    note: 'Los indicadores se definen contigo a partir de tus datos. Las licencias de herramientas de visualización y otros costos de terceros se indican en la cotización.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Qué información necesitan para empezar un proyecto de datos?', answer: 'Las fuentes donde hoy guardas la información, como hojas de cálculo, bases de datos o sistemas, los indicadores que quieres seguir y quiénes los consultarán. Con eso evaluamos el alcance.' },
      { question: '¿Pueden trabajar con datos incompletos o desordenados?', answer: 'Sí. Revisamos su calidad antes de construir reportes. Si faltan datos o hay inconsistencias, te lo indicamos y acordamos cómo tratarlas; no completamos cifras por suposición.' },
      { question: '¿Los reportes se actualizan solos?', answer: 'Depende de cómo se accede a cada fuente. Cuando una fuente permite conexión directa, evaluamos la actualización automática; en otros casos se definen cargas periódicas de información.' },
      { question: '¿Ustedes sacan las conclusiones por nosotros?', answer: 'Te ayudamos a leer los reportes y a explicar lo que muestran los datos. Las conclusiones y decisiones de negocio siguen siendo de tu equipo.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['sistemas-de-gestion', 'automatizacion', 'inteligencia-artificial'] },
};
