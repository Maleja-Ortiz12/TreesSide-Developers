import { Activity, AppWindow, Cloud, CodeXml, Database, Layers, Network, Rocket, Search, Server, Settings } from 'lucide-react';
import type { ServiceCategory } from './types';

// Copy from Images/Infraestructura tecnológica para crecer-14.png; commercial and SEO content per
// odd/tasks/service-pages-remaining.md S14: only the confirmed capabilities (servidores en la nube, redes, despliegues
// y dominios, respaldos y monitoreo), implementation distinguished from recurring administration, no uptime or
// security promises. Certificates are not part of the confirmed scope (dato pendiente de confirmar).
export const infraestructura: ServiceCategory = {
  slug: 'infraestructura',
  label: 'Infraestructura',
  icon: Server,
  metaTitle: 'Infraestructura en la nube y despliegues | TreesSet Developers',
  metaDescription: 'Configuramos servidores en la nube, redes, despliegues, dominios, respaldos y monitoreo para tus aplicaciones. Implementación o administración recurrente.',
  hero: {
    badge: 'Infraestructura',
    title: 'Infraestructura en la nube',
    highlight: 'para tus aplicaciones',
    lead: 'Preparamos el entorno donde funcionan tus aplicaciones: servidores, redes, despliegues, dominios y respaldos. Puedes contratar solo la implementación o sumar una administración recurrente.',
    cta: 'Hablemos de mi infraestructura',
  },
  offers: {
    title: '¿Qué incluye este servicio?',
    items: [
      { icon: Cloud, title: 'Servidores en la nube', text: 'Provisionamiento y configuración de servidores según tu necesidad.' },
      { icon: Network, title: 'Redes', text: 'Configuración de conectividad, seguridad y acceso controlado.' },
      { icon: AppWindow, title: 'Despliegues y dominios', text: 'Publicación de tu aplicación y configuración de dominio.' },
      { icon: Database, title: 'Respaldos y monitoreo', text: 'Copias de seguridad y seguimiento del estado del entorno.' },
    ],
  },
  concept: {
    title: 'Entornos, estado y respaldos',
    label: 'Vista conceptual · Propuesta ilustrativa',
    text: 'Así podrían organizarse los entornos de producción, pruebas y desarrollo, con su estado y su último respaldo. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: panel de infraestructura con los entornos de producción, staging y desarrollo, su estado y su último respaldo.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Tres opciones comerciales para implementar y operar tu infraestructura, según el punto en el que se encuentre tu proyecto.',
    items: [
      { icon: Rocket, name: 'Puesta en marcha', badge: 'Implementación (única vez)', summary: 'Configuración inicial y despliegue de tu aplicación, con dominio y el entorno acordado.', scope: ['Configuración del entorno inicial.', 'Despliegue de la aplicación.', 'Configuración de dominio.', 'Ajustes básicos para su operación.'], billing: 'Una sola vez' },
      { icon: Layers, name: 'Infraestructura conectada', badge: 'Implementación (única vez)', summary: 'Implementación de una infraestructura más completa, con servidores, red, base de datos y respaldo, según la arquitectura acordada.', scope: ['Configuración de servidores (nube).', 'Configuración de red y accesos.', 'Implementación de base de datos.', 'Configuración de respaldos.', 'Despliegue de la aplicación y dominio.'], billing: 'Una sola vez' },
      { icon: Settings, name: 'Administración continua', badge: 'Servicio recurrente', featured: true, summary: 'Seguimiento y operación del entorno, con mantenimiento, respaldos y ajustes dentro del alcance acordado.', scope: ['Seguimiento del estado del entorno.', 'Mantenimiento y ajustes operativos.', 'Gestión de respaldos.', 'Ajustes de configuración dentro del alcance.'], billing: 'Recurrente' },
    ],
    notes: ['Proveedores de nube, dominios, licencias y consumo se pagan según contratación.', 'No se garantiza un tiempo de disponibilidad (uptime).', 'El alcance, los entregables y los costos externos se acuerdan antes de iniciar.'],
  },
  process: {
    title: 'De tu arquitectura actual al entorno acordado',
    steps: [
      { icon: Search, title: 'Diagnóstico', text: 'Revisamos tu arquitectura actual, proveedores, aplicaciones y necesidades operativas.' },
      { icon: Layers, title: 'Arquitectura', text: 'Definimos los componentes y el alcance de la implementación.' },
      { icon: CodeXml, title: 'Implementación', text: 'Configuramos, desplegamos y validamos el entorno acordado.' },
      { icon: Activity, title: 'Administración opcional', text: 'Si la contratas, damos seguimiento al entorno dentro del alcance recurrente acordado.' },
    ],
  },
  cta: {
    title: '¿En qué punto está tu infraestructura?',
    text: 'Cuéntanos cómo está montada hoy tu aplicación, qué proveedores usas y qué necesitas resolver: publicarla, ordenar el entorno o mantenerlo en el tiempo.',
    button: 'Cotizar mi infraestructura',
    whatsapp: 'Hola, quiero cotizar un servicio de infraestructura. Mi aplicación es ___, hoy usamos ___ y necesito ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para empresas y equipos que tienen una aplicación lista para publicar, necesitan ordenar un entorno existente o quieren apoyo para administrarlo después de la implementación.',
  },
  problems: {
    title: 'Una base técnica más clara y ordenada',
    items: [
      'Aplicaciones publicadas sin un proceso de despliegue definido.',
      'Dominios, servidores y accesos configurados por distintas personas sin un registro común.',
      'Respaldos que no se hacen con regularidad o que nadie ha verificado.',
      'Poca visibilidad sobre el estado del entorno.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos configurar?',
    items: [
      'Servidores en la nube: aprovisionamiento y configuración según las necesidades de tu aplicación.',
      'Redes y accesos: conectividad y permisos de acceso definidos para el entorno.',
      'Despliegues: publicación de tu aplicación en el entorno acordado.',
      'Dominios: configuración del dominio con el que se accede a tu aplicación.',
      'Respaldos: copias de seguridad según la frecuencia y el alcance acordados.',
      'Monitoreo: seguimiento del estado del entorno.',
      'Administración recurrente: mantenimiento, respaldos y ajustes del entorno, como servicio aparte de la implementación.',
    ],
    note: 'Proveedores de nube, dominios, licencias y consumo se pagan según cada contratación. No prometemos disponibilidad absoluta (uptime) ni seguridad total.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Qué diferencia hay entre implementar y administrar la infraestructura?', answer: 'La implementación deja configurado el entorno acordado. La administración recurrente es un servicio aparte para dar seguimiento, mantener los respaldos y hacer ajustes dentro de un alcance definido.' },
      { question: '¿Pueden trabajar con mi proveedor de nube actual?', answer: 'Revisamos tu proveedor y tu arquitectura actuales antes de proponer cambios. La viabilidad depende de los accesos y servicios disponibles en tu cuenta.' },
      { question: '¿Quién paga los servidores, el dominio y el consumo?', answer: 'Se pagan aparte del servicio, según la contratación con cada proveedor. Antes de iniciar te indicamos qué servicios externos se necesitan.' },
      { question: '¿Mi aplicación quedará siempre en línea y protegida?', answer: 'Ningún entorno está libre de interrupciones o riesgos. Configuramos respaldos y monitoreo según el alcance, pero no prometemos disponibilidad absoluta ni seguridad total.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['soporte-tecnico', 'sistemas-de-gestion'] },
};
