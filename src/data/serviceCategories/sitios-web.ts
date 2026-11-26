import { Building2, CodeXml, FileText, Layers, Monitor, Network, Rocket, Settings, TabletSmartphone, Tag } from 'lucide-react';
import type { ServiceCategory } from './types';

// Copy from Images/Servicios web y planes a medida-15.png; commercial and SEO content per
// odd/tasks/service-pages-remaining.md S15 (no Google rankings or accessibility certifications). La Lupe and
// Bendita Gracia are shown only with the features they actually delivered.
export const sitiosWeb: ServiceCategory = {
  slug: 'sitios-web',
  label: 'Webs corporativas e institucionales',
  icon: Building2,
  metaTitle: 'Sitios web corporativos e institucionales | TreesSet Developers',
  metaDescription: 'Diseñamos sitios web corporativos e institucionales para presentar tus servicios, organizar tu información y facilitar el contacto con tu público.',
  hero: {
    title: 'Diseño de sitios web',
    highlight: 'corporativos e institucionales',
    lead: 'Presenta lo que hace tu organización con un sitio claro y fácil de recorrer. Organizamos tus servicios, proyectos e información de contacto para que tu público encuentre lo que busca.',
    cta: 'Solicitar propuesta',
    chips: ['Corporativas', 'Institucionales', 'Portafolios', 'Contenido administrable'],
  },
  offers: {
    title: '¿Qué incluye este servicio?',
    items: [
      { icon: Monitor, title: 'Presencia profesional', text: 'Un sitio que refleja tu identidad, propósito y servicios.' },
      { icon: Settings, title: 'Gestión de contenidos', text: 'Opciones administrables según tus necesidades.' },
      { icon: TabletSmartphone, title: 'Experiencia multiplataforma', text: 'Diseño adaptable y coherente en computador, tablet y móvil.' },
      { icon: Network, title: 'Escalable y flexible', text: 'Una base sólida para futuros crecimientos.' },
    ],
  },
  concept: {
    title: 'Estructura clara y contenido orientado a tus objetivos',
    label: 'Vista conceptual · Propuesta ilustrativa',
    text: 'Así podría organizarse tu sitio: un mapa de navegación simple con secciones como inicio, nosotros, servicios y contacto. Imagen ilustrativa con contenido de ejemplo.',
    alt: 'Vista conceptual: mapa de navegación del sitio (Inicio, Nosotros, Servicios, Recursos, Contacto) junto a las pantallas Quiénes somos y Nuestros servicios.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Elige el alcance que mejor se adapta a tu organización. Son paquetes comerciales de implementación, con un pago único según el alcance definido.',
    items: [
      { icon: FileText, name: 'Web informativa', summary: 'Una presencia esencial y profesional en la web.', scope: ['Identidad visual alineada a tu marca.', 'Secciones principales: inicio, servicios, contenido (p. ej. nosotros o información clave) y contacto.', 'Diseño adaptable (computador, tablet y móvil).'], billing: 'Pago único (implementación)' },
      { icon: Settings, name: 'Web administrable', featured: true, summary: 'Tu sitio con un panel para editar contenido de forma sencilla.', scope: ['Todo lo del plan Web informativa.', 'Panel de administración para actualizar contenido (textos, imágenes, secciones definidas).', 'Secciones administrables según el alcance acordado.'], billing: 'Pago único (implementación)' },
      { icon: Layers, name: 'Sitio a medida', summary: 'Una solución web diseñada según tus necesidades específicas.', scope: ['Todo lo del plan Web administrable.', 'Funcionalidades personalizadas (p. ej. formularios avanzados, áreas privadas, catálogos, etc.), según requerimiento.', 'Integraciones y estructura personalizada (según el alcance acordado).'], billing: 'Pago único (implementación)' },
    ],
    notes: ['El alcance, los entregables y los costos externos se acuerdan antes de iniciar.', 'Dominio, hosting, contenido y mantenimiento según alcance.'],
  },
  references: {
    title: 'Sitios que puedes conocer',
    lead: 'Bendita Gracia es un sitio con catálogo de velas y pedidos por WhatsApp. La Lupe es la web de un restaurante con su presentación, menú, platos destacados y contacto por WhatsApp. Te mostramos solo las funciones que se entregaron.',
    projectIds: ['equipo-bendita-gracia', 'equipo-la-lupe'],
  },
  process: {
    title: 'Cómo construimos tu sitio',
    steps: [
      { icon: Tag, title: 'Objetivos', text: 'Revisamos tu marca, tus objetivos y el público al que te diriges.' },
      { icon: FileText, title: 'Estructura', text: 'Organizamos las secciones, los textos y los materiales disponibles.' },
      { icon: CodeXml, title: 'Diseño y desarrollo', text: 'Diseñamos y desarrollamos el sitio, con avances que puedes revisar.' },
      { icon: Rocket, title: 'Publicación', text: 'Hacemos las pruebas acordadas y publicamos el sitio según el alcance.' },
    ],
  },
  cta: {
    title: '¿Qué debe comunicar tu sitio?',
    text: 'Cuéntanos tus objetivos, a qué público te diriges, qué secciones e idiomas necesitas y qué materiales tienes listos.',
    button: 'Cotizar mi sitio web',
    whatsapp: 'Hola, quiero cotizar un sitio web corporativo. Mi organización es ___ y necesito ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para empresas, profesionales, fundaciones e instituciones que necesitan presentar sus servicios, proyectos o información con una imagen profesional.',
  },
  problems: {
    title: 'Que tu sitio comunique lo que haces',
    items: [
      'Información desactualizada o repartida en varios canales.',
      'Servicios que no se explican con claridad.',
      'Visitantes que no saben cómo contactarte.',
      'Un sitio difícil de leer en el celular.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Presentación: quiénes son, qué hacen y qué los diferencia.',
      'Servicios: secciones organizadas para explicar cada servicio o área.',
      'Proyectos o portafolio: muestras de trabajo con la información que decidas publicar.',
      'Formularios y contacto: canales para recibir consultas, como un formulario o WhatsApp.',
      'Contenido administrable: panel para actualizar textos, imágenes o secciones definidas.',
      'Diseño adaptable: lectura cómoda en computador, tablet y celular.',
    ],
    note: 'Dominio, alojamiento, redacción de contenidos y mantenimiento se definen en la propuesta, según el alcance.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Qué materiales necesito para empezar mi sitio web?', answer: 'Logotipo, textos, fotografías y la información de tus servicios o proyectos. Si falta parte del material, lo identificamos al definir el alcance.' },
      { question: '¿Podré actualizar el contenido del sitio por mi cuenta?', answer: 'Si el proyecto incluye un panel administrable, podrás editar los textos, imágenes o secciones que se definan en la propuesta.' },
      { question: '¿Mi sitio aparecerá en los primeros resultados de Google?', answer: 'Preparamos una estructura ordenada, con títulos y descripciones adecuados, pero las posiciones en buscadores dependen de muchos factores externos y no las prometemos.' },
      { question: '¿El sitio puede estar en varios idiomas?', answer: 'Podemos evaluarlo. Cuéntanos qué idiomas necesitas y quién preparará las traducciones para incluirlo en el alcance.' },
      { question: '¿El sitio cumple normas de accesibilidad?', answer: 'Cuidamos aspectos como el contraste, la jerarquía de títulos y la navegación según el alcance, pero no entregamos certificaciones de accesibilidad.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['ecommerce', 'redes-sociales'] },
};
