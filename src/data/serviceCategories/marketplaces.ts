import { CircleCheck, CodeXml, Layers, LayoutList, Pencil, Puzzle, Search, Settings, ShoppingCart, Store, Users } from 'lucide-react';
import type { ServiceCategory } from './types';

// Copy from Images/Servicios y planes para marketplaces-13.png; commercial and SEO content per
// odd/tasks/service-pages-remaining.md S13 (marketplace vs. tienda propia; split payments, commissions and settlements
// depend on requirements and providers). Gudfy and Tanku are a team member's employment experience, not TreesSet clients.
export const marketplaces: ServiceCategory = {
  slug: 'marketplaces',
  label: 'Marketplaces',
  icon: Store,
  metaTitle: 'Desarrollo de marketplaces multivendedor | TreesSet Developers',
  metaDescription: 'Desarrollamos marketplaces donde varios vendedores publican y venden. Definimos roles, catálogo, pedidos y pagos según tu modelo de negocio.',
  hero: {
    badge: 'Marketplaces',
    title: 'Desarrollo de marketplaces',
    highlight: 'para varios vendedores',
    lead: 'Una tienda propia vende tus productos; un marketplace reúne a varios vendedores y compradores en la misma plataforma. Te ayudamos a definir cómo funcionará el tuyo y lo desarrollamos según el alcance acordado.',
    cta: 'Cotizar mi marketplace',
  },
  offers: {
    title: '¿Qué puedes hacer en tu marketplace?',
    items: [
      { icon: Pencil, title: 'Publicaciones', text: 'Crea y gestiona publicaciones de múltiples vendedores.' },
      { icon: Search, title: 'Búsqueda', text: 'Encuentra fácilmente productos o servicios con filtros útiles.' },
      { icon: Users, title: 'Roles', text: 'Define roles como administrador, vendedor y comprador.' },
      { icon: Puzzle, title: 'Integraciones', text: 'Conecta tu plataforma con servicios externos según tus necesidades.' },
    ],
  },
  concept: {
    title: 'Un marketplace con varios vendedores, claro y administrable',
    label: 'Vista conceptual · Propuesta ilustrativa',
    text: 'Así podría verse una plataforma donde varios vendedores publican sus productos o servicios y los compradores exploran con filtros. Imagen ilustrativa con datos de ejemplo.',
    alt: 'Vista conceptual: marketplace con buscador, menú de categorías, vendedores, pedidos y favoritos, y productos publicados por distintos vendedores.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Te proponemos tres planes de implementación, que se ajustan al alcance y nivel de funcionalidad que necesitas para tu marketplace.',
    items: [
      { icon: LayoutList, name: 'Directorio especializado', badge: 'Implementación (único pago)', summary: 'Un punto de encuentro digital para visibilizar vendedores, productos o servicios de un sector específico.', scopeLabel: 'Alcance del plan', scope: ['Perfiles de vendedores o negocios.', 'Publicaciones de productos o servicios.', 'Filtros de búsqueda por categorías y atributos.', 'Opciones de contacto (formulario o enlaces).'] },
      { icon: Settings, name: 'Marketplace administrable', badge: 'Implementación (único pago)', summary: 'Una plataforma con control y gestión centralizada para operar un marketplace de múltiples vendedores.', scopeLabel: 'Alcance del plan', scope: ['Paneles por rol (administrador, vendedor y comprador).', 'Moderación de publicaciones (revisión, aprobación y desactivación).', 'Gestión de publicaciones (crear, editar, activar, desactivar).'] },
      { icon: ShoppingCart, name: 'Plataforma transaccional', badge: 'Implementación (único pago)', summary: 'Un marketplace completo para gestionar la experiencia de compra de principio a fin, con transacciones en línea según el alcance definido.', scopeLabel: 'Alcance del plan', scope: ['Gestión de pedidos (creación, seguimiento y estado).', 'Pagos en línea (integración según el alcance).', 'Reglas comerciales (comisiones, condiciones de venta, políticas operativas, según el negocio).'] },
    ],
    notes: ['Comisiones, validaciones e integraciones se definen antes de construir.', 'El alcance, los entregables y los costos externos se acuerdan antes de iniciar.'],
  },
  references: {
    title: 'Experiencia relacionada del equipo',
    lead: 'Gudfy y Tanku son plataformas multivendedor en las que participó un integrante del equipo como empleado de otra empresa. Son experiencia laboral, no proyectos de clientes de TreesSet Developers.',
    projectIds: ['equipo-gudfy', 'equipo-tanku'],
  },
  process: {
    title: 'Cómo definimos tu marketplace',
    lead: 'Antes de construir acordamos el modelo: quiénes venden, quiénes compran, cómo se cobra y qué controla la administración.',
    steps: [
      { icon: Layers, title: 'Modelo', text: 'Definimos roles, reglas comerciales y el flujo de pagos esperado.' },
      { icon: Pencil, title: 'Experiencia', text: 'Diseñamos cómo publican los vendedores y cómo compran los usuarios.' },
      { icon: CodeXml, title: 'Desarrollo e integración', text: 'Construimos la plataforma e integramos los servicios acordados.' },
      { icon: CircleCheck, title: 'Validación', text: 'Probamos contigo los flujos principales antes de la entrega.' },
    ],
  },
  cta: {
    title: '¿Cómo funcionará tu marketplace?',
    text: 'Cuéntanos tu modelo de negocio, en qué países operará, qué tipos de vendedores participarán y cómo esperas que fluyan los pagos.',
    button: 'Quiero cotizar mi marketplace',
    whatsapp: 'Hola, quiero cotizar un marketplace. Mi modelo de negocio es ___, los vendedores serían ___ y necesito ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para emprendimientos, comercios y organizaciones que quieren reunir a varios vendedores o prestadores de servicios en una sola plataforma y administrar cómo publican, venden y atienden a sus compradores.',
  },
  problems: {
    title: 'Ordena la relación entre vendedores y compradores',
    items: [
      'Vendedores que publican por canales distintos y sin un formato común.',
      'Compradores que no encuentran con facilidad lo que buscan.',
      'Pedidos y conversaciones difíciles de seguir cuando participan varios vendedores.',
      'Reglas comerciales sin definir: quién cobra, cuándo y en qué condiciones.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Roles: administrador, vendedor y comprador, con permisos según su función.',
      'Perfiles de vendedores: información de cada negocio y sus publicaciones.',
      'Catálogo y búsqueda: categorías, atributos y filtros para encontrar productos o servicios.',
      'Moderación: revisión, aprobación o desactivación de publicaciones.',
      'Pedidos: creación, seguimiento y estados visibles para cada participante.',
      'Pagos y comisiones: pagos en línea, pagos divididos, comisiones o liquidaciones, según los requisitos y proveedores disponibles.',
      'Administración: panel para supervisar vendedores, publicaciones y pedidos.',
    ],
    note: 'Los pagos divididos, las comisiones y las liquidaciones dependen de los requisitos de tu negocio, del país y del proveedor de pagos. Los evaluamos antes de construir y los detallamos en la propuesta.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Qué diferencia hay entre un marketplace y una tienda virtual propia?', answer: 'En una tienda propia vendes tus productos. En un marketplace participan varios vendedores, cada uno con sus publicaciones, y la plataforma define reglas, roles y una administración común.' },
      { question: '¿El marketplace puede cobrar comisiones a los vendedores?', answer: 'Podemos evaluarlo. Las comisiones, los pagos divididos y las liquidaciones dependen de los requisitos de tu negocio, del país y de lo que permita el proveedor de pagos.' },
      { question: '¿Puedo lanzar el marketplace sin pagos en línea?', answer: 'Sí. Podemos plantear una primera versión con publicaciones y contacto entre usuarios, y evaluar los pagos en línea en una etapa posterior.' },
      { question: '¿Qué debo definir antes de cotizar un marketplace?', answer: 'El modelo de negocio, los países donde operará, los tipos de vendedores y el flujo de pagos que esperas. Con eso estimamos el alcance.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['ecommerce', 'sistemas-de-gestion'] },
};
