import { Boxes, Brush, Code, FlaskConical, Gamepad2, Laptop, Layers, Lightbulb, MousePointerClick, Puzzle, Settings, SlidersHorizontal } from 'lucide-react';
import type { ServiceCategory } from './types';

// Layout and art from Images/Servicios de videojuegos y planes-7.png (GamesLayout); commercial and SEO copy from
// odd/tasks/service-pages-remaining.md S7: prototype, initial version and complete game are distinguished, and no
// publication, monetisation or commercial success is promised. References: personal team projects only.
export const videojuegos: ServiceCategory = {
  slug: 'videojuegos',
  label: 'Videojuegos',
  icon: Gamepad2,
  metaTitle: 'Desarrollo de videojuegos y prototipos | TreesSet Developers',
  metaDescription: 'Desarrollamos prototipos jugables, versiones iniciales y videojuegos a medida. Cuéntanos el género, la plataforma y las mecánicas de tu idea.',
  hero: {
    badge: 'Servicio de Videojuegos',
    title: 'Desarrollo de videojuegos: ideas que se juegan, mundos que se',
    highlight: 'exploran.',
    lead: 'Diseñamos y desarrollamos prototipos jugables, versiones iniciales y videojuegos a medida. Antes de proponer un alcance, definimos contigo el género, la plataforma y las mecánicas.',
    cta: 'Cuéntanos tu juego',
    secondary: { label: 'Explorar posibilidades', href: '#posibilidades' },
  },
  // GamesLayout pairs each card, in order, with its art (web, prototipo, interactivo).
  offers: {
    title: '¿Qué quieres crear?',
    items: [
      { icon: Gamepad2, title: 'Juegos web', text: 'Experiencias jugables en el navegador, según el motor y el alcance acordados.' },
      { icon: Boxes, title: 'Prototipos jugables', text: 'Validamos mecánicas y la experiencia de juego antes de ampliar el contenido.' },
      { icon: MousePointerClick, title: 'Experiencias interactivas', text: 'Propuestas lúdicas para marcas, educación o entretenimiento.' },
    ],
  },
  flow: {
    title: 'De la mecánica a la experiencia.',
    lead: '',
    steps: [
      { icon: Settings, title: 'Mecánicas', text: 'Definimos las reglas, los retos y la interacción.' },
      { icon: Gamepad2, title: 'Interfaz y controles', text: 'Diseñamos una experiencia clara y jugable.' },
      { icon: Brush, title: 'Arte y sonido', text: 'Integramos los recursos visuales y sonoros acordados.' },
      { icon: SlidersHorizontal, title: 'Pruebas y ajustes', text: 'Probamos, iteramos y refinamos la experiencia.' },
    ],
  },
  concept: {
    title: 'Así puede verse tu juego',
    text: 'Una referencia conceptual de la experiencia de juego: entorno, interacción y flujo básico.',
    alt: 'Vista conceptual: personaje en un mundo de islas flotantes con ruinas y cascadas, con indicadores de vida, brújula y controles táctiles en pantalla.',
  },
  plans: {
    title: 'Planes propuestos',
    lead: 'Tres opciones de alcance para llevar tu idea de juego a la realidad.',
    items: [
      { icon: Gamepad2, name: 'Prototipo jugable', badge: 'Implementación única', summary: 'Una versión funcional y enfocada en validar tu idea de juego.', scope: ['Desarrollo de la mecánica principal.', 'Escenario de prueba (nivel o entorno básico).', 'Validación de la jugabilidad y la experiencia.'] },
      { icon: Laptop, name: 'Juego web', badge: 'Implementación única', summary: 'Un juego completo para navegador, con una experiencia definida y lista para su uso.', scope: ['Desarrollo de la experiencia de juego.', 'Interfaz e interacción (UI) y controles.', 'Alcance definido según tus objetivos.'] },
      { icon: Puzzle, name: 'Experiencia a medida', badge: 'Implementación única', summary: 'Un desarrollo personalizado con mayor alcance, según las necesidades de tu proyecto.', scope: ['Diseño y desarrollo de mecánicas de juego.', 'Contenido (niveles, retos, progresión, etc.).', 'Arte y recursos visuales según el alcance.', 'Integraciones y funcionalidades adicionales.'] },
    ],
    notes: ['El alcance, los entregables y los costos externos se acuerdan antes de iniciar.'],
  },
  references: {
    title: 'Videojuegos de nuestro equipo',
    lead: 'Juegos que integrantes de TreesSet desarrollaron en Unity y C# como proyectos personales. No son trabajos realizados para clientes.',
    projectIds: ['equipo-atherium-3d-game', 'equipo-dimension-shift'],
    summaries: {
      'equipo-atherium-3d-game': 'Videojuego en 3D de ambientación medieval, con mecánicas interactivas, desarrollado en Unity y C#.',
      'equipo-dimension-shift': 'Videojuego de peleas en 3D con escenarios aleatorios y dos niveles, desarrollado en Unity y C#.',
    },
  },
  process: {
    title: 'Nuestro proceso de desarrollo.',
    steps: [
      { icon: Lightbulb, title: 'Concepto', text: 'Definimos el género, la plataforma, las mecánicas, las referencias y el alcance.' },
      { icon: Layers, title: 'Prototipo', text: 'Construimos una versión jugable para validar la mecánica principal.' },
      { icon: Code, title: 'Desarrollo', text: 'Ampliamos el juego con el contenido, la interfaz y el arte acordados.' },
      { icon: FlaskConical, title: 'Pruebas', text: 'Probamos, ajustamos y entregamos la versión acordada.' },
    ],
  },
  cta: {
    title: 'Definamos juntos el alcance de tu juego.',
    text: 'Cuéntanos el género, la plataforma, las mecánicas principales, la dirección artística que imaginas y los recursos con los que cuentas. Con eso te proponemos si conviene empezar por un prototipo, una versión inicial o un juego completo.',
    button: 'Cotizar mi videojuego',
    whatsapp: 'Hola, quiero cotizar el desarrollo de un videojuego. Mi idea es ___ y necesito ___.',
  },
  audience: {
    title: '¿Para quién es?',
    text: 'Para creadores, estudios independientes, marcas e instituciones educativas que tienen una idea de juego o de experiencia interactiva y quieren convertirla en algo jugable.',
  },
  problems: {
    title: 'De la idea a algo que se puede jugar',
    items: [
      'Una idea de juego que todavía no se ha probado con jugadores.',
      'Mecánicas difíciles de explicar sin una versión jugable.',
      'Un alcance que crece sin definir qué entra en cada etapa.',
      'Recursos de arte o sonido que no sabes cómo integrar.',
    ],
  },
  scopeFeatures: {
    title: '¿Qué podemos desarrollar?',
    items: [
      'Prototipo: una versión jugable y acotada para probar la mecánica principal antes de invertir en contenido.',
      'Versión inicial: el juego con las mecánicas, los niveles y los menús prioritarios, listo para probarlo con jugadores.',
      'Juego completo: el contenido, la progresión y los ajustes acordados para el alcance final.',
      'Plataforma: definimos contigo si el juego será para navegador, computador u otro dispositivo y revisamos su viabilidad técnica.',
      'Experiencias interactivas: propuestas lúdicas para marcas, educación o entretenimiento.',
      'Arte y sonido: integramos los recursos que aportes; la creación de arte o música original se evalúa en cada propuesta.',
    ],
    note: 'No prometemos publicación, monetización ni éxito comercial. La publicación en tiendas depende de sus cuentas, requisitos y revisiones, y las licencias de recursos de terceros se revisan aparte.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Qué diferencia hay entre un prototipo, una versión inicial y un juego completo?', answer: 'El prototipo prueba la mecánica principal con lo mínimo. La versión inicial suma los niveles, menús e interfaz prioritarios para probarla con jugadores. El juego completo incluye todo el contenido y los ajustes acordados para el alcance final.' },
      { question: '¿Pueden publicar el juego en tiendas o plataformas?', answer: 'Podemos preparar la versión acordada para la plataforma definida. La publicación depende de las cuentas, los requisitos y las revisiones de cada tienda, así que no prometemos su aprobación ni resultados comerciales.' },
      { question: '¿Ustedes crean el arte y la música del juego?', answer: 'Podemos integrar los recursos que aportes o recursos con una licencia adecuada. La creación de arte o música original se revisa al definir el alcance y se cotiza según el caso.' },
      { question: '¿Qué necesitan para cotizar mi juego?', answer: 'El género, la plataforma, las mecánicas principales, la dirección artística y los recursos disponibles, como bocetos o referencias. Con eso te proponemos por qué etapa empezar.' },
    ],
  },
  related: { title: 'Servicios relacionados', slugs: ['sitios-web'] },
};
