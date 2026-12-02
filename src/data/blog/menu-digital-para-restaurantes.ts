import type { BlogPost } from './types';

// S6/S7 (odd/tasks/blog-guides.md): La Lupe claims come only from src/data/cases.ts (la-lupe),
// src/data/team.ts and src/data/serviceCategories/sitios-web.ts; optional modules from
// src/data/serviceCategories/restaurantes.ts. No prices, figures or results are stated.
export const DIGITAL_MENU_POST: BlogPost = {
  slug: 'menu-digital-para-restaurantes',
  title: 'Menú digital para restaurantes: ventajas de tener tu carta en la web',
  metaTitle: 'Menú digital para restaurantes: ventajas | TreesSet Developers',
  description: 'Ventajas de publicar el menú y la presentación de tu restaurante en la web, qué preparar y cómo se ve en un caso real: La Lupe.',
  summary: 'Una carta en PDF o en fotos por el chat cumple, pero se queda corta cada vez que cambias un plato o un precio. Te contamos qué gana tu restaurante con un menú y una presentación web, qué necesitas preparar y cómo se ve en un proyecto real: La Lupe.',
  datePublished: '2026-12-01',
  readingMinutes: 6,
  sections: [
    {
      heading: 'PDF, fotos por el chat o menú web: qué cambia',
      blocks: [
        { type: 'p', text: 'Muchos restaurantes comparten la carta como un PDF o como fotos que envían por WhatsApp cada vez que alguien pregunta qué hay. Funciona mientras la carta no cambie. Pero cuando ajustas un precio, sacas un plato o agregas uno nuevo, toca rehacer el archivo y volver a enviarlo, y las versiones viejas siguen circulando en conversaciones y grupos.' },
        { type: 'p', text: 'Un menú web es una página de tu propio sitio con tus platos, categorías y descripciones. Quien la abre ve la versión que tú publicaste, sin descargar nada y sin pedirte la carta por mensaje. Tú decides qué aparece, en qué orden y con qué fotos.' },
        { type: 'p', text: 'No se trata de eliminar el chat: tus clientes van a seguir escribiéndote. La diferencia es que llegan a la conversación sabiendo qué ofreces, y tú dejas de responder la misma pregunta una y otra vez.' },
      ],
    },
    {
      heading: 'Ventajas de tener tu menú en la web',
      blocks: [
        {
          type: 'ul',
          items: [
            'Siempre actualizado: cambias la carta en un solo lugar y quien abra el enlace ve la versión vigente. Cómo se hacen esos cambios, si tú mismo desde un panel o con apoyo del equipo, se define en el alcance del proyecto.',
            'Cómodo de leer en el celular: el texto se adapta a la pantalla, sin tener que hacer zoom sobre una foto borrosa o un PDF pensado para imprimir.',
            'Un enlace que puedes compartir: el mismo enlace sirve para tus redes sociales, tu perfil de WhatsApp o un código QR en las mesas o en el mostrador.',
            'Platos destacados: puedes mostrar primero lo que mejor representa a tu cocina, con fotos de tus propios platos.',
            'Contacto directo por WhatsApp: un botón abre la conversación con tu restaurante, sin que el cliente tenga que copiar el número.',
            'Más fácil de encontrar en Google: el texto de una página web lo pueden leer los buscadores, algo que no pasa igual con la foto de una carta. No garantiza una posición, pero le da a Google información real sobre lo que ofreces.',
          ],
        },
        { type: 'p', text: 'Ninguna de estas ventajas depende de tener un sistema complejo. Con una página bien organizada ya resuelves buena parte de las preguntas que hoy te llegan por mensaje.' },
      ],
    },
    {
      heading: 'Más que una carta: la presentación de tu restaurante',
      blocks: [
        { type: 'p', text: 'El menú funciona mejor dentro de un sitio que presente tu restaurante. Quien llega por primera vez quiere saber qué tipo de cocina tienes, cómo es el lugar, dónde estás y cómo contactarte. Si eso está en la misma web que la carta, no tiene que buscarlo en otra parte.' },
        { type: 'p', text: 'Una presentación web para un restaurante suele reunir:' },
        {
          type: 'ul',
          items: [
            'El concepto del restaurante: qué cocina ofreces y qué lo hace tuyo.',
            'Fotografías reales del lugar y de los platos.',
            'Platos destacados, con acceso directo al menú completo.',
            'Horarios y sedes, con la dirección de cada una.',
            'Contacto por WhatsApp visible en toda la página.',
          ],
        },
        { type: 'p', text: 'Así, el enlace que compartes no es solo una lista de platos: es la primera impresión que se lleva alguien que todavía no te conoce.' },
      ],
    },
    {
      heading: 'Qué necesitas preparar antes de empezar',
      blocks: [
        { type: 'p', text: 'La parte técnica la resolvemos nosotros, pero el contenido del menú es tuyo. Tener esto a mano hace que el proyecto avance sin vueltas:' },
        {
          type: 'ol',
          items: [
            'La lista de platos, cada uno con su nombre y una descripción corta: qué lleva, para cuántas personas es o si es picante.',
            'Las categorías y su orden: entradas, platos fuertes, para compartir, bebidas, postres o la forma en que ya organizas tu carta.',
            'Fotos de tus platos reales, bien iluminadas. Pocas fotos buenas funcionan mejor que muchas regulares.',
            'Los precios vigentes. Los defines tú y eres quien sabe cuándo cambian, así que conviene acordar desde el principio quién los actualiza y cómo.',
            'Los datos de contacto: número de WhatsApp, horarios y dirección de cada sede.',
            'Los platos que quieres destacar en la portada.',
          ],
        },
        { type: 'p', text: 'Si todavía no tienes todo listo, puedes empezar con una primera versión enfocada en presentar tu restaurante, mostrar el menú y facilitar el contacto, y sumar más cosas después.' },
      ],
    },
    {
      heading: 'Un ejemplo real: la web de La Lupe',
      blocks: [
        { type: 'p', text: 'La Lupe es un restaurante de comida mexicana que ofrece fajitas, taquizas y platos para compartir, y además lleva su comida a fiestas en casa. Su sitio web es un proyecto real de nuestro equipo y está publicado en lalupe.co.' },
        { type: 'p', text: 'Esto es lo que tiene su web:' },
        {
          type: 'ul',
          items: [
            'Presentación del restaurante, para que quien no lo conoce entienda qué cocina ofrece.',
            'Menú digital con precios, fácil de consultar desde el celular, y un enlace propio para cada plato que se puede compartir.',
            'Platos estrella en un carrusel con fotos reales del restaurante y acceso al menú.',
            'Una sección de catering para fiestas en casa, con un botón que abre WhatsApp con el mensaje de cotización ya escrito.',
          ],
        },
        { type: 'p', text: 'Es un buen ejemplo de lo que explicamos arriba: el menú está en un solo lugar, cada plato tiene un enlace que se puede enviar por chat y el contacto llega directo al WhatsApp del restaurante.' },
        { type: 'note', text: 'La web de La Lupe incluye presentación, menú, platos destacados y contacto por WhatsApp. No incluye pedidos en línea, pagos, punto de venta ni herramientas de cocina; lo aclaramos para que sepas exactamente qué se entregó.' },
      ],
    },
    {
      heading: 'Si después necesitas más: pedidos, reservas y operación',
      blocks: [
        { type: 'p', text: 'Una web con menú es un buen punto de partida, pero no tiene por qué ser el final. Según cómo trabaje tu restaurante, se pueden plantear funciones adicionales:' },
        {
          type: 'ul',
          items: [
            'Pedidos por WhatsApp: el cliente selecciona productos y envía el pedido para que confirmes disponibilidad.',
            'Pedidos en línea para domicilio o para recoger, con integración de una pasarela de pagos.',
            'Reservas: desde solicitudes hasta gestión de disponibilidad, según el alcance.',
            'Un panel administrativo para actualizar información, productos y pedidos.',
            'Herramientas para cocina, caja e inventario, si el proyecto lo requiere.',
          ],
        },
        { type: 'p', text: 'Estas funciones son adiciones posibles, no algo que tenga la web de La Lupe. Cada una se define contigo y se incluye expresamente en la propuesta, para que sepas desde el principio qué vas a recibir.' },
      ],
    },
  ],
  faq: [
    {
      question: '¿Puedo empezar solo con la página y el menú digital?',
      answer: 'Sí. Podemos definir una primera versión enfocada en presentar tu restaurante, mostrar el menú y facilitar el contacto, y evaluar nuevas funciones más adelante.',
    },
    {
      question: '¿Quién actualiza los platos y los precios?',
      answer: 'Los precios los defines tú. Podemos incluir un panel para que actualices productos y precios por tu cuenta; esa función debe formar parte del alcance acordado.',
    },
    {
      question: '¿La web de La Lupe recibe pedidos o pagos en línea?',
      answer: 'No. Su web tiene presentación, menú con precios, platos destacados y contacto por WhatsApp, incluida la cotización de catering. Pedidos en línea y pagos son funciones distintas que se definen en el alcance de cada proyecto.',
    },
    {
      question: '¿Cuánto cuesta y cuánto tarda un menú web?',
      answer: 'Depende del número de páginas, las funcionalidades, las integraciones y los materiales disponibles. Definimos el alcance antes de presentar el presupuesto y el plazo estimado.',
    },
  ],
  related: [
    { label: 'Desarrollo web y menú digital para restaurantes', href: '/servicios/restaurantes' },
    { label: 'Caso La Lupe: web y menú de un restaurante mexicano', href: '/casos/la-lupe' },
  ],
  cta: {
    title: '¿Quieres tu menú en la web?',
    text: 'Cuéntanos cómo es tu restaurante, cuántas sedes tienes y qué quieres mostrar. Con esa información definimos el alcance y preparamos una cotización.',
    servicio: 'restaurantes',
  },
};
