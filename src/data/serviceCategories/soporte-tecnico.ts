import { Building2, CalendarDays, CircleCheck, Mail, Monitor, Search, Settings, SlidersHorizontal, Wrench } from 'lucide-react';
import type { ServiceCategory } from './types';

// Copy from Images/Diagnóstico, mantenimiento y soporte técnico-12.png; commercial and SEO content per
// odd/tasks/service-pages-remaining.md S12 (only the confirmed scope: diagnóstico, mantenimiento, configuración,
// soporte remoto o presencial según disponibilidad). The plans stay as data for /planes.
export const soporteTecnico: ServiceCategory = {
  slug: 'soporte-tecnico',
  label: 'Servicio técnico',
  icon: Wrench,
  metaTitle: 'Servicio técnico y soporte de equipos | TreesSet Developers',
  metaDescription: 'Diagnóstico, mantenimiento y configuración de equipos y software, con soporte remoto o presencial según disponibilidad. Cuéntanos qué está fallando.',
  hero: {
    badge: 'Servicio técnico',
    title: 'Servicio técnico y soporte',
    highlight: 'para tus equipos y software',
    lead: 'Revisamos qué está fallando, te explicamos las alternativas y, con tu aprobación, realizamos el mantenimiento, la configuración o el soporte que tu equipo necesita.',
    cta: 'Solicitar servicio técnico',
  },
  offers: {
    title: '¿En qué te apoyamos?',
    lead: 'Un servicio técnico integral para mantener tus equipos en buen estado y en operación.',
    items: [
      { icon: Search, title: 'Diagnóstico', text: 'Identificamos la causa de la falla y la mejor alternativa de solución.' },
      { icon: Settings, title: 'Mantenimiento', text: 'Limpieza, revisión y ajustes preventivos y correctivos.' },
      { icon: SlidersHorizontal, title: 'Configuración', text: 'Ajustamos tus equipos y software según tus necesidades de uso.' },
      { icon: Monitor, title: 'Soporte remoto / presencial', text: 'Te acompañamos a distancia o en sitio, según disponibilidad.' },
    ],
  },
  concept: {
    title: 'Seguimiento de una solicitud de servicio',
    label: 'Vista conceptual · Propuesta ilustrativa',
    text: 'Así podría verse el seguimiento de una solicitud: el estado actual, las actividades realizadas y la próxima acción. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: panel de tickets de servicio con equipo, asunto, estado (en diagnóstico, en atención, en espera, finalizado) y última actualización.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Elige la modalidad que mejor se adapte a tus necesidades de soporte y operación.',
    items: [
      { icon: Wrench, name: 'Diagnóstico y solución puntual', featured: true, summary: 'Atención por servicio, ideal para resolver una necesidad específica en tus equipos.', scope: ['Revisión.', 'Propuesta de solución.', 'Atención acordada.'], billing: 'Por servicio' },
      { icon: CalendarDays, name: 'Mantenimiento programado', summary: 'Mantenimiento preventivo y correctivo para mantener tus equipos en buen estado de operación.', scope: ['Limpieza, revisión y configuración de equipos definidos.'], billing: 'Por jornada o paquete (acorde a la necesidad acordada)' },
      { icon: Building2, name: 'Soporte para empresas', summary: 'Acompañamiento continuo para la operación de tus equipos, con canales de atención definidos.', scope: ['Soporte recurrente con bolsa de horas o visitas, según lo acordado.'], billing: 'Recurrente (mensual o por periodo acordado)' },
    ],
    notes: ['El alcance, los entregables y los costos externos se acuerdan antes de iniciar.', 'Repuestos, licencias, desplazamientos y recuperación especializada se cotizan según caso.'],
  },
  process: {
    title: 'Cómo atendemos tu solicitud',
    lead: 'Separamos el diagnóstico de la atención: primero entendemos la falla y después acordamos qué hacer.',
    steps: [
      { icon: Mail, title: 'Recibimos tu caso', text: 'Nos cuentas qué equipo o sistema falla y qué está pasando.' },
      { icon: Search, title: 'Diagnosticamos', text: 'Revisamos el equipo e identificamos la causa y las alternativas de solución.' },
      { icon: Wrench, title: 'Acordamos y atendemos', text: 'Con tu aprobación, realizamos la atención remota o presencial, según disponibilidad.' },
      { icon: CircleCheck, title: 'Verificamos contigo', text: 'Probamos el resultado y cerramos el servicio contigo.' },
    ],
  },
  cta: {
    title: '¿Qué está fallando en tu equipo?',
    text: 'Cuéntanos qué equipo o sistema presenta el problema, qué ocurre y, si necesitas atención presencial, dónde se encuentra. Con eso te indicamos los siguientes pasos.',
    button: 'Solicitar diagnóstico',
    whatsapp: 'Hola, quiero cotizar un servicio técnico. Mi equipo o sistema es ___, el problema es ___ y estoy en ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para personas, emprendimientos y empresas que necesitan resolver una falla, mantener sus equipos en buen estado o configurar el software con el que trabajan.',
  },
  problems: {
    title: 'Cuando la tecnología frena tu trabajo',
    items: [
      'Equipos lentos, que se bloquean o fallan sin una causa clara.',
      'Programas o dispositivos que no quedaron bien configurados.',
      'Equipos que llevan tiempo sin limpieza ni revisión preventiva.',
      'Dudas sobre si conviene reparar, ajustar o reemplazar.',
    ],
  },
  scopeFeatures: {
    title: '¿En qué podemos ayudarte?',
    items: [
      'Diagnóstico: identificamos la causa de la falla y te presentamos alternativas de solución.',
      'Mantenimiento preventivo: limpieza, revisión y ajustes para conservar el equipo en buen estado.',
      'Mantenimiento correctivo: atención de las fallas identificadas en el diagnóstico.',
      'Configuración: ajuste de equipos y software según la forma en que los usas.',
      'Soporte remoto o presencial: atención a distancia o en sitio, según disponibilidad.',
      'Acompañamiento a empresas: atención periódica con canales y visitas definidos en el acuerdo.',
    ],
    note: 'Repuestos, licencias, desplazamientos y recuperación especializada de información se cotizan aparte, según cada caso.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Atienden de forma presencial o solo remota?', answer: 'Podemos atender a distancia o en sitio, según disponibilidad y ubicación. Lo confirmamos cuando nos cuentas dónde está el equipo.' },
      { question: '¿El diagnóstico incluye la reparación?', answer: 'Son pasos distintos. Primero identificamos la causa y te presentamos las alternativas; la atención se realiza cuando apruebas la propuesta.' },
      { question: '¿Los repuestos y las licencias están incluidos en el servicio técnico?', answer: 'No. Repuestos, licencias y desplazamientos se cotizan aparte, según lo que requiera cada caso.' },
      { question: '¿Qué información debo enviar para solicitar servicio técnico?', answer: 'El tipo de equipo o sistema, una descripción del problema, desde cuándo ocurre y, si se necesita atención presencial, la ubicación.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['infraestructura'] },
};
