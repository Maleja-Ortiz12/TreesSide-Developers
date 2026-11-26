import { CirclePlay, CodeXml, Layers, Monitor, MonitorPlay, Radio, SlidersHorizontal, Target } from 'lucide-react';
import type { ServiceCategory } from './types';

// Layout, art and conceptual view from Images/Plataformas de streaming a tu medida-1 mockup actualizado.png; commercial and
// SEO copy from odd/tasks/service-pages-remaining.md S5: a web that embeds an existing provider's player is distinguished
// from a custom streaming platform, and hosting, distribution and providers are external costs.
// References: personal team projects only, without the unverified station or traffic figures of the catalogue.
export const streaming: ServiceCategory = {
  slug: 'streaming',
  label: 'Streaming',
  icon: Radio,
  metaTitle: 'Webs y plataformas de streaming | TreesSet Developers',
  metaDescription: 'Creamos webs con el reproductor de tu proveedor y plataformas de streaming a medida para emisoras, audio y video. Cuéntanos qué transmites y cómo.',
  hero: {
    // StreamingLayout draws one sentence per line.
    title: 'Webs y plataformas de streaming.',
    highlight: 'Tu señal, tu audiencia.',
    lead: 'Creamos webs que integran el reproductor de tu proveedor actual y, cuando el proyecto lo requiere, plataformas de streaming a medida para audio y video en vivo o bajo demanda.',
    cta: '',
  },
  offers: {
    title: '¿Web con reproductor o plataforma propia?',
    lead: 'La opción adecuada depende del servicio de transmisión que ya usas y de lo que necesitas administrar.',
    items: [
      { icon: Monitor, title: 'Web con reproductor integrado', text: 'Tu web muestra el reproductor o la señal de tu proveedor actual junto con tu programación y tus datos de contacto. La transmisión sigue a cargo de ese proveedor.' },
      { icon: Layers, title: 'Plataforma de streaming personalizada', text: 'Una plataforma propia con directorio, contenidos, usuarios o accesos, conectada a los servicios de transmisión y alojamiento que se definan. Requiere más desarrollo e infraestructura.' },
    ],
  },
  concept: {
    title: 'Vista conceptual',
    text: 'Ejemplo de portal de streaming con directorio de emisoras, reproductor en vivo, programación y contenido a la carta.',
    alt: 'Vista conceptual del portal Radio del Valle: emisoras, reproductor en vivo, programación de hoy y contenido a la carta.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: '',
    items: [
      { icon: Radio, name: 'Reproductor esencial', summary: 'Página de streaming y reproductor conectado a una fuente acordada.', scope: [], billing: 'Pago único' },
      { icon: MonitorPlay, name: 'Plataforma administrable', summary: 'Reproductor, directorio o programación y panel para gestionar contenidos según alcance.', scope: [], billing: 'Pago único' },
      { icon: SlidersHorizontal, name: 'Streaming a medida', summary: 'Roles, múltiples fuentes e integraciones adaptadas a tu operación.', scope: [], billing: 'Pago único' },
    ],
    // First note is the recurring-support bar ("label: text"); the second, the external-cost line below it.
    notes: [
      'Acompañamiento recurrente: mantenimiento, seguimiento y ajustes por cotizar.',
      'Alojamiento, ancho de banda, proveedores y derechos de contenido se definen según contratación.',
    ],
  },
  references: {
    title: 'Proyectos de nuestro equipo',
    lead: 'Radios web que integrantes de TreesSet desarrollaron como proyectos personales. No son trabajos realizados para clientes.',
    projectIds: ['equipo-emisoras-latinas', 'equipo-radio-navidad'],
    summaries: {
      'equipo-emisoras-latinas': 'Plataforma para escuchar radio latina en vivo, con un directorio de emisoras y un reproductor web.',
      'equipo-radio-navidad': 'Radio web con reproducción en vivo y administración del contenido visual.',
    },
  },
  process: {
    title: 'Nuestro proceso de trabajo',
    steps: [
      { icon: Target, title: 'Fuente y objetivos', text: 'Revisamos tu proveedor o señal actual, el tipo de contenido y lo que esperas de la web.' },
      { icon: Monitor, title: 'Experiencia', text: 'Definimos si basta con integrar un reproductor o si conviene una plataforma propia, y diseñamos la navegación.' },
      { icon: CodeXml, title: 'Desarrollo e integración', text: 'Construimos la solución e integramos los servicios acordados, con avances revisables.' },
      { icon: CirclePlay, title: 'Pruebas de reproducción', text: 'Validamos la reproducción en los navegadores y dispositivos acordados antes de la entrega.' },
    ],
  },
  cta: {
    title: 'Demos una plataforma a tu contenido.',
    text: 'Cuéntanos qué tipo de contenido transmites, qué proveedor usas hoy, cuál es tu audiencia estimada y si necesitas controlar el acceso. Con esa información definimos el alcance y preparamos una cotización.',
    button: 'Cotizar mi proyecto de streaming',
    whatsapp: 'Hola, quiero cotizar una solución de streaming. Mi proyecto es ___, transmito con ___ y necesito ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para emisoras, medios, creadores y organizaciones que transmiten audio o video, en vivo o bajo demanda, y quieren ofrecerlo desde una web propia.',
  },
  problems: {
    title: 'Tu contenido, fácil de encontrar y reproducir',
    items: [
      'La señal solo está disponible en una aplicación o plataforma externa.',
      'La programación y los enlaces de transmisión están dispersos entre redes y mensajes.',
      'El reproductor actual es difícil de encontrar o no se adapta bien al celular.',
      'Actualizar programas, episodios o emisoras requiere ayuda técnica cada vez.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Reproductor web: integración del reproductor o la señal de tu proveedor, adaptada al celular.',
      'Directorio y programación: emisoras, programas, horarios o episodios organizados para consultar.',
      'Contenido bajo demanda: grabaciones, episodios o videos publicados desde un panel, según el alcance.',
      'Administración de contenido: un panel para actualizar la programación, las imágenes y los textos.',
      'Accesos: contenido público o reservado a usuarios registrados, si el proyecto lo requiere.',
      'Integraciones: conexión con tu proveedor de transmisión u otros servicios cuando su documentación y sus condiciones lo permitan.',
    ],
    note: 'El alojamiento, el ancho de banda, la distribución y los proveedores de transmisión pueden generar costos externos que se pagan aparte, según cada proveedor.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Puedo usar el servicio de transmisión que ya tengo?', answer: 'En muchos casos, sí. Revisamos si tu proveedor ofrece un reproductor, un enlace de la señal o una API que podamos integrar en tu web, y te explicamos qué permite.' },
      { question: '¿Qué diferencia hay entre una web con reproductor y una plataforma propia?', answer: 'La web con reproductor muestra la señal que ya transmite tu proveedor. Una plataforma propia suma funciones como directorios, contenido bajo demanda, usuarios o accesos, y requiere más desarrollo e infraestructura.' },
      { question: '¿Pueden limitar el contenido a usuarios registrados?', answer: 'Podemos evaluar accesos con registro o permisos según el tipo de contenido. Esta función se define en el alcance y puede depender de las opciones de tu proveedor.' },
      { question: '¿Qué costos externos debo tener en cuenta?', answer: 'El alojamiento, el ancho de banda, los servicios de transmisión, el dominio y los derechos de uso del contenido pueden tener costos propios. En la propuesta indicamos cuáles aplican a tu proyecto.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['sitios-web', 'infraestructura'] },
};
