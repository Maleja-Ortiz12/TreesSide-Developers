import type { BlogPost } from './types';

// odd/tasks/blog-guides.md T3 (S5, S7). TreesSet deliverables follow src/data/serviceCategories/reservas-y-citas.ts
// (recordatorios, pagos y sincronización solo "según el alcance") and restaurantes.ts (reservas según el alcance).
export const BOOKING_SYSTEM_POST: BlogPost = {
  slug: 'sistema-de-reservas-y-citas-para-negocios',
  title: 'Sistema de reservas y citas: cómo dejar de agendar a mano por WhatsApp',
  metaTitle: 'Sistema de reservas y citas para negocios | TreesSet Developers',
  description:
    'Cómo dejar de agendar citas a mano por WhatsApp: qué falla en el chat, qué incluye un sistema de reservas en línea y cómo preparar el cambio.',
  summary:
    'Si tu peluquería, consultorio o restaurante recibe las citas por chat, cada reserva depende de que alguien lea, responda y anote a tiempo. Te contamos qué suele fallar, qué incluye una agenda en línea y cómo prepararte para dar el paso sin dejar de atender por WhatsApp.',
  datePublished: '2026-12-01',
  readingMinutes: 6,
  sections: [
    {
      heading: 'Qué pasa cuando agendas a mano por WhatsApp',
      blocks: [
        {
          type: 'p',
          text: 'Agendar por chat funciona mientras el volumen es bajo. El cliente escribe, tú revisas la libreta o el calendario, propones un horario y esperas la respuesta. El problema aparece cuando llegan varios mensajes a la vez, cuando atiendes con más de una persona o cuando la agenda vive en la cabeza de quien contesta el teléfono.',
        },
        {
          type: 'ul',
          items: [
            'Citas dobles: dos personas quedan en el mismo horario porque el espacio se ofreció en dos conversaciones distintas antes de anotarlo.',
            'Inasistencias: la cita se acordó hace días, nadie la recordó y el cliente no llega. Ese espacio ya no se puede ofrecer a otra persona.',
            'Tiempo respondiendo: buena parte del día se va en preguntas repetidas como qué horarios hay, cuánto dura un servicio o si todavía queda espacio el sábado.',
            'Sin historial: la información queda repartida entre chats, notas y llamadas. Es difícil saber cuántas citas tuviste, quién canceló o qué servicio pidió cada cliente la última vez.',
          ],
        },
        {
          type: 'p',
          text: 'Nada de esto significa que estés haciendo algo mal. Significa que el chat es una buena herramienta para conversar, pero no para llevar una agenda con reglas, horarios y varias personas atendiendo.',
        },
      ],
    },
    {
      heading: 'Qué incluye normalmente un sistema de reservas en línea',
      blocks: [
        {
          type: 'p',
          text: 'Un sistema de reservas es una agenda que tus clientes pueden consultar por su cuenta. En lugar de preguntar por chat, entran a una página, eligen lo que necesitan y ven solo los horarios que de verdad están libres. Estas son las piezas más comunes:',
        },
        {
          type: 'ul',
          items: [
            'Disponibilidad: días, horarios de atención y descansos, para que nadie pueda pedir una hora en la que no atiendes.',
            'Servicios y profesionales: cada servicio con su duración y la persona que lo presta, de modo que la agenda sepa cuánto tiempo bloquear y en qué columna.',
            'Confirmaciones y recordatorios: avisos al cliente cuando reserva y antes de su cita.',
            'Cancelaciones y cambios: reglas claras sobre con cuánta anticipación se puede cancelar o reprogramar, y quién puede hacerlo.',
            'Panel de administración: una vista donde tú o tu equipo consultan la agenda, confirman solicitudes y registran cambios.',
          ],
        },
        { type: 'h3', text: 'Lo que podemos desarrollar en TreesSet' },
        {
          type: 'p',
          text: 'En TreesSet construimos agendas en línea con catálogo de servicios (nombre, duración y profesional que lo presta), agenda propia para cada profesional o sede, disponibilidad con horarios, descansos y reglas de atención configurables, y solicitudes de reserva en las que el cliente elige servicio, fecha y hora disponibles. Desde un panel de administración puedes consultar la agenda, confirmar citas y manejar sus estados, como pendiente, confirmada o cancelada.',
        },
        {
          type: 'note',
          text: 'Los recordatorios automáticos, los pagos en línea y la sincronización con calendarios externos son opciones que se definen según el alcance. Dependen de integraciones con terceros que pueden tener costos propios, y se acuerdan en la cotización antes de empezar.',
        },
      ],
    },
    {
      heading: 'Tres ejemplos: peluquería, consultorio y restaurante',
      blocks: [
        {
          type: 'note',
          text: 'Los siguientes son ejemplos ilustrativos para que imagines cómo se aplica a tu caso; no describen negocios ni clientes reales.',
        },
        { type: 'h3', text: 'Peluquería o salón de belleza' },
        {
          type: 'p',
          text: 'Un corte no dura lo mismo que un tinte, y no todos los estilistas hacen los mismos servicios. Con una agenda en línea, el cliente elige el servicio, el sistema le muestra quién lo presta y en qué horarios cabe completo. Si alguien quiere atender con una persona en particular, puede escogerla. Tú ves en el panel la agenda de cada estilista y evitas que dos clientes queden en la misma silla a la misma hora.',
        },
        { type: 'h3', text: 'Consultorio' },
        {
          type: 'p',
          text: 'En un consultorio suele importar más el orden que la rapidez: primeras consultas con una duración, controles con otra, y franjas reservadas para trámites o descansos. Una agenda configurada con esas reglas evita que se ofrezcan horarios que no corresponden. Además, puedes decidir si el paciente reserva directamente o si envía una solicitud que alguien del equipo confirma antes de dejarla en firme.',
        },
        { type: 'h3', text: 'Restaurante' },
        {
          type: 'p',
          text: 'En un restaurante la reserva no depende de un profesional, sino de la capacidad y de los turnos. Lo que se suele definir es en qué horarios se aceptan reservas, para cuántas personas y con qué anticipación. Según el alcance, puede funcionar como un formulario de solicitud que el restaurante confirma o como una gestión de disponibilidad más completa. Si además necesitas carta digital o pedidos, eso se plantea dentro de una solución para restaurantes.',
        },
      ],
    },
    {
      heading: 'Cómo preparar el cambio antes de empezar',
      blocks: [
        {
          type: 'p',
          text: 'La parte técnica es solo una mitad del trabajo. La otra es poner por escrito cómo funciona hoy tu agenda, porque esas reglas son las que el sistema va a aplicar. Antes de hablar con cualquier proveedor, te sirve tener claro lo siguiente:',
        },
        {
          type: 'ol',
          items: [
            'Lista de servicios: todo lo que se puede reservar, con un nombre que tus clientes entiendan.',
            'Duraciones: cuánto tiempo ocupa cada servicio, incluido el tiempo de preparación o limpieza si lo necesitas entre una cita y otra.',
            'Horarios: días y horas de atención, descansos y fechas especiales, por persona o por sede si tienes varias.',
            'Quién hace qué: qué profesional presta cada servicio, o en un restaurante, qué capacidad tienes por turno.',
            'Reglas de reserva: con cuánta anticipación se puede reservar, cancelar o cambiar una cita, y si las reservas quedan confirmadas al momento o pasan primero por revisión.',
            'Datos que pides al cliente: lo mínimo para atenderlo bien, como nombre y un medio de contacto.',
          ],
        },
        {
          type: 'p',
          text: 'No hace falta que todo esté perfecto. Con un primer borrador de estas listas ya se puede conversar sobre el alcance y ajustar los detalles durante el proyecto.',
        },
      ],
    },
    {
      heading: 'WhatsApp puede seguir siendo uno de tus canales',
      blocks: [
        {
          type: 'p',
          text: 'Pasar a una agenda en línea no te obliga a dejar WhatsApp. Muchos clientes van a seguir escribiéndote por ahí, y está bien. La diferencia es que, en lugar de negociar el horario mensaje por mensaje, puedes responder con el enlace a tu página de reservas para que la persona elija por su cuenta entre los horarios libres.',
        },
        {
          type: 'p',
          text: 'Así el chat queda para lo que hace mejor: resolver dudas, atender casos especiales y mantener el trato cercano con tus clientes. La agenda, en cambio, queda en un solo lugar y con las mismas reglas para todos.',
        },
        {
          type: 'p',
          text: 'Si más adelante quieres que los recordatorios lleguen por mensajería, esa es una integración que se evalúa dentro del alcance, junto con el proveedor del canal y sus costos.',
        },
      ],
    },
    {
      heading: 'Cómo definimos tu agenda en TreesSet',
      blocks: [
        {
          type: 'p',
          text: 'Si decides dar el paso con nosotros, el trabajo sigue cuatro etapas:',
        },
        {
          type: 'ol',
          items: [
            'Conocemos tu atención: revisamos cómo recibes hoy las citas y quién atiende cada servicio.',
            'Definimos reglas: acordamos sedes, profesionales, disponibilidad y políticas de reserva.',
            'Construimos la agenda: configuramos servicios y flujo de reserva con avances que puedes revisar.',
            'Probamos reservas: verificamos solicitudes, cambios y cancelaciones antes de la entrega.',
          ],
        },
        {
          type: 'p',
          text: 'El alcance, los entregables y los costos externos se acuerdan antes de iniciar, para que sepas desde el principio qué incluye tu agenda y qué queda como opción para más adelante.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Tengo que dejar de atender por WhatsApp?',
      answer:
        'No. WhatsApp puede seguir siendo tu canal para conversar con tus clientes. La agenda en línea se encarga de mostrar los horarios disponibles y registrar las reservas, y tú puedes compartir su enlace desde el chat.',
    },
    {
      question: '¿El cliente reserva directamente o envía una solicitud?',
      answer:
        'Las dos opciones son posibles. Puedes confirmar cada solicitud o permitir reservas directas en los horarios disponibles, según tus políticas.',
    },
    {
      question: '¿Sirve si trabajo solo o si tengo varias sedes?',
      answer:
        'Sí. La agenda puede manejar uno o varios profesionales, y también organizarse por sede, cada uno con su disponibilidad y los servicios que presta.',
    },
    {
      question: '¿Se pueden enviar recordatorios de las citas?',
      answer:
        'Es una opción sujeta al alcance. Depende del canal elegido, como correo o mensajería, y de los proveedores que se integren, que pueden tener costos propios.',
    },
    {
      question: '¿Cuánto cuesta un sistema de reservas?',
      answer:
        'Depende del alcance: cuántas sedes y profesionales tienes, tus reglas de disponibilidad y si necesitas recordatorios, pagos u otras integraciones. Con esa información preparamos una cotización.',
    },
  ],
  related: [
    { label: 'Reservas y citas en línea', href: '/servicios/reservas-y-citas' },
    { label: 'Sistemas de gestión a medida', href: '/servicios/sistemas-de-gestion' },
    { label: 'Soluciones para restaurantes', href: '/servicios/restaurantes' },
  ],
  cta: {
    title: '¿Cómo organizas hoy tus citas?',
    text: 'Cuéntanos qué servicios ofreces, cuántos profesionales o sedes tienes y cómo recibes hoy las reservas. Con eso definimos el alcance y preparamos una cotización.',
    servicio: 'reservas-y-citas',
  },
};
