import type { BlogPost } from './types';

// odd/tasks/blog-guides.md S4, S7: explains what changes the price of a website or online store without quoting
// any TreesSet price; reference plans live on /planes. Claims about TreesSet come from
// src/data/serviceCategories/sitios-web.ts, src/data/serviceCategories/ecommerce.ts and src/app/planes/page.tsx.
export const WEBSITE_COST_POST: BlogPost = {
  slug: 'cuanto-cuesta-una-pagina-web',
  title: '¿Cuánto cuesta una página web en Colombia? Lo que define el precio',
  metaTitle: 'Cuánto cuesta una página web en Colombia | TreesSet Developers',
  description:
    'Qué factores cambian el precio de una página web o tienda en línea en Colombia y cómo preparar tu solicitud para recibir una cotización precisa.',
  summary:
    'No hay un precio único para una página web. El valor depende de lo que necesitas que haga, del contenido que tienes listo y de los servicios que la mantienen en línea. Te explicamos cada factor para que entiendas una cotización y pidas la tuya con información clara.',
  datePublished: '2026-12-01',
  readingMinutes: 6,
  sections: [
    {
      heading: 'Por qué no existe un precio único',
      blocks: [
        {
          type: 'p',
          text: 'Preguntar cuánto cuesta una página web se parece a preguntar cuánto cuesta una casa: depende de su tamaño, de lo que tiene adentro y de cuánto trabajo exige construirla. Una página de presentación con datos de contacto y una tienda en línea con carrito y pagos son proyectos muy distintos, aunque las dos se llamen “página web”.',
        },
        {
          type: 'p',
          text: 'Por eso dos cotizaciones para lo que parece el mismo sitio pueden ser muy diferentes. Casi siempre la diferencia está en el alcance: qué secciones se incluyen, quién prepara el contenido, qué funciones tendrá el sitio y qué costos externos quedan por fuera. Entender esos factores te ayuda a comparar propuestas de forma justa y a pedir solo lo que tu negocio necesita.',
        },
      ],
    },
    {
      heading: 'El tipo de sitio que necesitas',
      blocks: [
        {
          type: 'p',
          text: 'El primer factor es el tipo de proyecto. Cada uno resuelve una necesidad diferente y requiere un trabajo distinto:',
        },
        {
          type: 'ul',
          items: [
            'Web informativa: presenta tu negocio, tus servicios y la forma de contactarte.',
            'Web administrable: además de presentar tu negocio, tiene un panel para que actualices textos, imágenes o secciones sin depender de un desarrollador.',
            'Catálogo digital: muestra tus productos organizados por categorías para que tus clientes consulten y te escriban.',
            'Tienda en línea: suma carrito de compras, pagos en línea y gestión de pedidos.',
            'Solución a medida: incluye funciones o integraciones pensadas para un proceso específico de tu negocio.',
          ],
        },
        {
          type: 'p',
          text: 'Antes de pedir una cotización, piensa qué quieres que haga el sitio por ti: ¿que te encuentren y te escriban, que tus clientes revisen tu catálogo o que puedan comprar sin hablar contigo? La respuesta define el punto de partida.',
        },
      ],
    },
    {
      heading: 'Páginas, contenido y diseño',
      blocks: [
        { type: 'h3', text: 'Número de páginas y secciones' },
        {
          type: 'p',
          text: 'No es lo mismo un sitio con inicio, servicios y contacto que uno con decenas de páginas de productos, proyectos o artículos. Cada sección nueva implica diseñarla, organizar su contenido y revisarla en computador, tablet y celular. Si sabes desde el inicio qué secciones necesitas, la cotización será más precisa.',
        },
        { type: 'h3', text: 'Textos y fotografías' },
        {
          type: 'p',
          text: 'El contenido suele ser el factor que más se subestima. Si ya tienes tu logo, los textos definitivos y fotografías con permiso de uso, el trabajo se concentra en el diseño y el desarrollo. Si hace falta escribir textos, hacer una sesión de fotos o cargar muchos productos, ese trabajo adicional también se refleja en la propuesta.',
        },
        { type: 'h3', text: 'Diseño a medida o plantilla' },
        {
          type: 'p',
          text: 'Una plantilla parte de una estructura ya hecha y se adapta a tu marca dentro de sus límites. Un diseño a medida se construye a partir de tu identidad, tu público y tus objetivos, y permite organizar la información como la necesitas. Ninguna opción es mejor por sí misma: lo importante es saber cuál te están ofreciendo y qué tan fácil será hacer cambios más adelante.',
        },
      ],
    },
    {
      heading: 'Funcionalidades e integraciones',
      blocks: [
        {
          type: 'p',
          text: 'Cada función que agregas al sitio suma trabajo de diseño, desarrollo y pruebas. Estas son algunas de las que más influyen en el alcance:',
        },
        {
          type: 'ul',
          items: [
            'Formularios de contacto o de solicitud, y su conexión con un servicio que reciba los mensajes.',
            'Botón o enlace de WhatsApp para que tus clientes te escriban desde cualquier página.',
            'Catálogo de productos con categorías, fotografías, variantes como tallas o colores, y existencias.',
            'Carrito, proceso de compra y conexión con una pasarela de pagos.',
            'Configuración de envíos por zonas, tarifas y condiciones.',
            'Panel de administración para gestionar contenido, productos o pedidos.',
            'Integraciones con otras herramientas, por ejemplo de facturación, inventario o logística.',
          ],
        },
        {
          type: 'p',
          text: 'Las integraciones merecen atención especial. Conectar tu sitio con otra herramienta depende de que esa herramienta lo permita y de las reglas de su proveedor. En el caso de los pagos, además del desarrollo, la pasarela cobra sus propias comisiones y suele pedir que tu cuenta de comercio esté aprobada antes de activar los cobros.',
        },
      ],
    },
    {
      heading: 'Costos recurrentes: dominio, hosting y mantenimiento',
      blocks: [
        {
          type: 'p',
          text: 'El desarrollo del sitio es una parte del costo; mantenerlo en línea es otra. Al revisar una cotización, identifica qué se paga una sola vez y qué se renueva periódicamente:',
        },
        {
          type: 'ul',
          items: [
            'Dominio: la dirección de tu sitio, que se renueva con el proveedor donde está registrado.',
            'Hosting o alojamiento: el servicio donde se publica tu sitio, con su propia renovación.',
            'Mantenimiento: actualizaciones, ajustes y soporte después de la entrega.',
            'Servicios de terceros: correo corporativo, comisiones de pago, envío de formularios u otras herramientas con plan de pago.',
          ],
        },
        {
          type: 'note',
          text: 'Pregunta siempre qué incluye la propuesta y qué queda por fuera. Una cotización clara separa el valor de la implementación de los costos externos o recurrentes, para que no te lleves sorpresas después de publicar.',
        },
      ],
    },
    {
      heading: 'El plazo y la forma de trabajo',
      blocks: [
        {
          type: 'p',
          text: 'El tiempo también influye. Si necesitas el sitio para una fecha concreta, como un lanzamiento o una temporada de ventas, dilo desde el inicio: el plazo cambia la forma de organizar el trabajo y puede influir en la propuesta. Ten en cuenta que el cronograma depende en buena parte de cuándo estén listos el contenido, los accesos y las aprobaciones.',
        },
        {
          type: 'p',
          text: 'Las revisiones también cuentan. Pregunta cuántas rondas de ajustes incluye la propuesta y qué pasa si después quieres agregar páginas o funciones nuevas. Definirlo antes de empezar evita malentendidos y mantiene el proyecto dentro del alcance acordado.',
        },
      ],
    },
    {
      heading: 'Cómo preparar tu solicitud para recibir una cotización precisa',
      blocks: [
        {
          type: 'p',
          text: 'Mientras más clara sea tu solicitud, más precisa será la respuesta. Antes de escribir a cualquier proveedor, reúne esta información:',
        },
        {
          type: 'ol',
          items: [
            'Qué hace tu negocio y a qué público te diriges.',
            'Qué quieres lograr con el sitio: recibir consultas, mostrar tu catálogo o vender en línea.',
            'Qué secciones o páginas imaginas y si necesitas más de un idioma.',
            'Qué funciones necesitas: formularios, WhatsApp, catálogo, pagos, envíos o panel de administración.',
            'Si vendes productos, cuántos tienes aproximadamente y si tienen variantes.',
            'Qué materiales tienes listos: logo, textos, fotografías e información legal.',
            'Si ya tienes dominio, hosting o cuenta en alguna pasarela de pagos.',
            'Si tienes una fecha límite y por qué.',
            'Sitios que te gusten como referencia y qué te gusta de ellos.',
          ],
        },
        {
          type: 'p',
          text: 'Con esa información, en TreesSet Developers acordamos contigo el alcance, los entregables y los costos externos antes de iniciar. Si quieres una referencia antes de escribirnos, en nuestra página de planes encontrarás planes acumulativos con su alcance, lo que no incluyen y los costos recurrentes. El valor final de tu proyecto se confirma en la cotización, según lo que realmente necesitas.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Por qué dos cotizaciones para la misma página web son tan diferentes?',
      answer:
        'Porque casi nunca cotizan lo mismo. Revisa qué secciones, funciones, contenido, revisiones y costos externos incluye cada propuesta antes de compararlas.',
    },
    {
      question: '¿El dominio y el hosting se pagan una sola vez?',
      answer:
        'No. Son servicios que se renuevan periódicamente con su proveedor. La propuesta debe indicar si están incluidos al comienzo y cómo se manejan las renovaciones.',
    },
    {
      question: '¿Puedo empezar con un catálogo y agregar pagos en línea después?',
      answer:
        'Podemos evaluar una implementación por etapas. Conviene contarnos desde el inicio qué funciones quieres incorporar más adelante para planear la solución.',
    },
    {
      question: '¿Dónde veo los planes de TreesSet Developers?',
      answer:
        'En nuestra página de planes encontrarás los planes de referencia, qué incluye cada uno y qué costos se cotizan aparte. El valor de tu proyecto se confirma en la cotización.',
    },
  ],
  related: [
    { label: 'Sitios web corporativos e institucionales', href: '/servicios/sitios-web' },
    { label: 'Desarrollo de tiendas virtuales', href: '/servicios/ecommerce' },
    { label: 'Planes y alcances de referencia', href: '/planes' },
  ],
  cta: {
    title: '¿Quieres saber cuánto costaría tu sitio?',
    text: 'Cuéntanos qué hace tu negocio, qué necesitas que haga tu sitio y qué materiales tienes listos. Te respondemos con una propuesta según tu alcance.',
    servicio: 'sitios-web',
  },
};
