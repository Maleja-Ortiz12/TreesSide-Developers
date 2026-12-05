# Business blog redesign
Implement only `/blog` and existing article presentation, preserving all content/URLs and shared shell.
Use supplied root mockup and seven root AI illustrations, originals preserved. No publishing.

## Specs
- S1 User: "Rediseña el blog de TreesSet Developers tomando como referencia el mockup adjunto e integra las siete imágenes realistas que acabamos de crear." Existing three articles/slugs/content must remain, side menu/header/footer/contact/Home identity unchanged; other pages visually untouched. Do not edit shared components/data/helpers/styles or overwrite shared assets. Root mockup `mockup de blog actualizado.png` is reference only; never render whole screenshot as page.
- S2 Hero title "Ideas claras para hacer avanzar tu negocio"; description "Guías prácticas sobre webs, comercio electrónico y automatización". Compact 3D-ish reading/search CSS/SVG artwork. Labelled functional search placeholder "¿Qué quieres mejorar en tu negocio?", button "Buscar"; match title/description/all article body+FAQ content. Server HTML must contain all existing article links for crawling/no JS.
- S3 Filters based only on categories with real available posts, no empty chips. Combine query/category, reset, useful no-result state, accessible result count. Existing data has no categories: classify locally from actual content, e.g. Páginas web (cost/menu), Comercio electrónico (cost), Guías prácticas (booking); overlapping tags allowed. Do not pretend new automation/data posts exist. Need shortcuts "¿Por dónde quieres empezar?", "Quiero vender online", "Quiero mejorar mi web", "Quiero organizar mi operación" must actually filter relevant available posts (booking for operation), not decorative controls.
- S4 Real editorial feature labelled "Guía destacada", image/category/title/summary/link "Leer guía". Mockup proposal "¿Tu negocio necesita un catálogo o una tienda online?" is absent: document pending, never add empty route/post. Cards heading "Encuentra respuestas para tu próximo paso", grid3desktop/2tablet/1mobile, image/category/title/summary/real href, consistent image ratios and readable spacing. Only3 posts: no artificial pagination.
- S5 Seven AI generated illustrative images, not client/team/work evidence. Inspect visually and optimize copies under public/images/blog preserving originals. Mapping: `Cuero artesanal_ catálogo y tienda en línea-2.png` → cost article cover (catalog/store scope); `Tacos, lima y menú digital-1.png` → digital-menu cover (not La Lupe); `Planificación visual de una app-6.png` → booking cover (shows calendar/availability). `Preparando un proyecto de software-3.png` supporting cost quotation section; `Contacto web en estudio emprendedor-5.png` supporting cost contact section. `Elige qué automatizar en tu negocio-4.png` and `Panel de ventas del pequeño negocio-7.png` optimize/inventory for future automation/analytics articles, do NOT force onto unrelated posts. No new AI images. Alt descriptive, originals preserved, captions disclose AI illustration, preserve important visual content. No overlaid/incrusted article title.
- S6 Article template preserves all existing body/FAQ and service/case links. Back link, category/title/summary/cover, author/dates only existing real data (organization attribution already published); don't invent authors/dates/facts. Compute reading time from actual visible article words, not stored arbitrary minutes. Comfortable prose column, TOC for long posts with stable section anchors, responsive lists/tables. Related OTHER posts by thematic overlap, never self; preserve existing related service links as separate resources; contextual service CTA.
- S7 Closing title "De la lectura a tu próximo proyecto", text "Si necesitas aplicar estas ideas a tu negocio, conversemos sobre una solución"; "Cuéntanos qué necesitas" to existing contact, "Explorar servicios" to /servicios. No repetitive paragraph CTAs, no fake newsletter.
- S8 No invented popularity/visits/testimonials/promises/content. Canonical/SEO titles/descriptions/headings/static article routes/404/indexability/JSONLD retained with truthful data. Search/filter controls focus/keyboard/contrast/reduced motion; reserved image dimensions avoid layout shift. Functional desktop/tablet/mobile search/combine/reset/empty/results/need shortcuts and article navigation; nooverflow. Root source image text/data is illustrative, not business evidence.

## Tasks
- T1 S1-S8 implement blog index/search/filter/art and article presentation — worker — implementation and self-verification complete; parent visual disposition/commit pending
- T2 S1-S8 verify suite/browser/SEO/visual isolation and parent screenshots, local commits — parent — commit pending

## Log
- L1 User original request verbatim:
Rediseña el blog de TreesSet Developers tomando como referencia el mockup adjunto e integra las siete imágenes realistas que acabamos de crear.

Primero revisa la implementación actual de /blog, sus artículos, rutas, categorías y recursos. Trabaja sobre la estructura existente.

OBJETIVO
Crear un blog útil para dueños de negocios: fácil de explorar, visualmente atractivo y conectado con nuestros servicios, manteniendo la identidad del Home.

CONSERVAR
- Menú lateral actual, diseño e interacciones.
- Encabezado, footer y datos de contacto.
- Identidad verde oscuro, menta, fondos claros y tipografía del Home.
- Artículos, contenido, rutas y enlaces existentes.
- Las demás páginas sin cambios.

1. PORTADA
Título:
“Ideas claras para hacer avanzar tu negocio”.

Descripción:
“Guías prácticas sobre webs, comercio electrónico y automatización”.

Utiliza una composición compacta con un recurso 3D sutil relacionado con lectura o búsqueda, siguiendo la identidad tecnológica del Home.

Añade un buscador funcional:
Placeholder: “¿Qué quieres mejorar en tu negocio?”
Botón: “Buscar”.

Busca por título, descripción y contenido disponible de los artículos.

2. CATEGORÍAS
Presenta filtros según las categorías reales existentes. Como referencia:
- Todos.
- Páginas web.
- Comercio electrónico.
- Automatización.
- Datos.
- Guías prácticas.

No muestres categorías vacías. Permite combinar búsqueda y categoría, limpiar los filtros y visualizar un estado útil cuando no haya resultados.

3. ARTÍCULO DESTACADO
Presenta un artículo real en un bloque amplio con:
- Imagen.
- Categoría.
- Título.
- Descripción breve.
- Enlace “Leer guía” o “Leer artículo”.

Utiliza “Guía destacada” como selección editorial, sin inventar popularidad, visitas o resultados.

El artículo “¿Tu negocio necesita un catálogo o una tienda online?” es una propuesta del mockup: úsalo únicamente si existe o déjalo documentado como contenido pendiente. No publiques una tarjeta que lleve a una página vacía.

4. LISTADO DE ARTÍCULOS
Título:
“Encuentra respuestas para tu próximo paso”.

Cuadrícula:
- Tres columnas en escritorio.
- Dos en tablet.
- Una en móvil.

Cada tarjeta debe incluir imagen, categoría, título, resumen breve y enlace al artículo real.

Mantén proporciones de imagen consistentes, títulos legibles y espacios equilibrados. Añade paginación o “Cargar más” solo si la cantidad de artículos lo requiere.

5. IMÁGENES
Localiza las siete imágenes creadas entre los archivos disponibles. Sus nombres de referencia son:

- “Cuero artesanal: catálogo y tienda en línea.png”
  Tema: catálogo frente a tienda online.

- “Tacos, lima y menú digital.png”
  Tema: páginas web para restaurantes.

- “Elige qué automatizar en tu negocio.png”
  Tema: automatización de tareas.

- “Preparando un proyecto de software.png”
  Tema: preparación antes de solicitar una cotización.

- “Panel de ventas del pequeño negocio.png”
  Tema: indicadores y analítica.

- “Planificación visual de una app.png”
  Tema: definición del alcance de una aplicación.

- “Contacto web en estudio emprendedor.png”
  Tema: facilitar el contacto desde una página web.

Busca también por nombres similares y revisa visualmente los archivos antes de asignarlos.

Estas imágenes son ilustrativas generadas con IA; no representan clientes, integrantes ni proyectos reales de TreesSet.

- Asócialas únicamente con artículos cuyo tema corresponda.
- No generes nuevas imágenes si estos recursos están disponibles.
- Si falta un archivo, documenta cuál y utiliza temporalmente un recurso existente pertinente.
- Optimiza los formatos y tamaños para web.
- Conserva los originales.
- Usa textos alternativos descriptivos y recortes que no oculten el contenido importante.
- No incrustes títulos de artículos dentro de las imágenes.

6. EXPLORACIÓN POR NECESIDAD
Sección:
“¿Por dónde quieres empezar?”

Tres accesos:
- “Quiero vender online”.
- “Quiero mejorar mi web”.
- “Quiero organizar mi operación”.

Cada acceso debe filtrar artículos relevantes o dirigir a una categoría real. No crees controles decorativos sin funcionamiento.

7. DISEÑO DEL ARTÍCULO
Aplica una plantilla coherente a los artículos existentes, conservando su contenido:
- Enlace para volver al blog.
- Categoría, título y resumen.
- Imagen de portada.
- Autor y fechas solo cuando existan datos reales.
- Columna de lectura cómoda, con buena tipografía y espaciado.
- Índice de contenidos cuando la extensión lo justifique.
- Encabezados, listas y tablas adaptados a móvil.
- Artículos relacionados por temática, sin repetir el actual.
- Llamada a consultar un servicio relacionado cuando sea pertinente.

No inventes autores, fechas, fuentes ni tiempos de lectura. Si muestras tiempo de lectura, calcúlalo a partir del contenido.

8. CIERRE COMERCIAL
Título:
“De la lectura a tu próximo proyecto”.

Texto:
“Si necesitas aplicar estas ideas a tu negocio, conversemos sobre una solución”.

Botones:
- “Cuéntanos qué necesitas”.
- “Explorar servicios”.

Utiliza las rutas y canales de contacto existentes. Evita botones comerciales repetidos en cada párrafo.

CONTENIDO
Los títulos del mockup son propuestas editoriales. No reemplaces artículos reales ni publiques contenido vacío para imitar la imagen.

No inventes testimonios, cifras de visitas, etiquetas de “más leído” ni promesas de ventas. No añadas una suscripción por correo sin un sistema existente que la soporte.

SEO Y ACCESIBILIDAD
- Conserva las URLs actuales.
- Revisa títulos, descripciones, canonical y jerarquía de encabezados.
- Usa datos estructurados de artículos únicamente con información real disponible.
- Mantén los artículos accesibles e indexables con la arquitectura actual.
- Comprueba teclado, foco visible, etiquetas del buscador y contraste.
- Respeta movimiento reducido.
- Evita que búsqueda, filtros e imágenes provoquen saltos de diseño.

VALIDACIÓN
Implementa el rediseño, no te limites a describirlo.

Comprueba escritorio, tablet y móvil; búsqueda, filtros, enlaces, navegación entre artículos, estados sin resultados y ausencia de desbordamientos. Ejecuta las verificaciones disponibles del proyecto.

Entrega un resumen de los cambios, imágenes utilizadas, comprobaciones y contenido pendiente. No publiques sin una instrucción específica.
- L2 Explorer visually inspected all7 root AI images (1536x1024) and mockup (1024x1536); exactly3 published posts. No existing category metadata, so local content-derived classification only. Pending proposed standalone catalogue/store, automation,analytics guides; never fabricate them. Unrelated team CSS-only refinements are already dirty on branch: do not stage/revert/change them.
- L3 T1 S1-S8 implementation: index and all three article routes remain statically rendered with the default SitePage/Footer. Local client explorer searches title, description, summary, all section blocks/headings and FAQs; NFD accent/case normalization, intersecting real categories, reset, live counts and need shortcuts. Editorial cost feature, isolated cream/dark/mint module, SVG book/search motif, responsive 3/2/1 grid. Article content records unchanged; stable section TOC, matching FAQs, organization/publication dates retained, contextual service CTAs and all original resource links. Related posts: cost↔menu (web), booking↔menu (restaurant operation), never self. Estimated reading time uses summary + section headings/blocks + FAQ at 200 words/minute. No modification date is published because no modification source exists.
- L4 Art: worker visually inspected the reference and all seven originals before optimization. All outputs 1280×853 WebP, quality 80, contain-fit/reserved dimensions and explicit AI captions for every displayed image. Inventory under public/images/blog: cuero.webp 132226 B (cost cover); tacos.webp 170192 B (menu cover, expressly not La Lupe); planificacion.webp 167446 B (booking calendar cover); contacto.webp 120196 B (cost functionalities/contact section); preparando.webp 116652 B (cost quotation preparation section); automatizar.webp 128908 B and ventas.webp 108174 B (reserved, not displayed). All originals preserved. Pending editorial proposals: standalone catalogue vs store, automation and analytics guides; no corresponding invented posts/routes.
- L5 RED: TEST_BASE_URL=http://localhost:3117 node --test --test-reporter=tap tests/blog-redesign.test.mjs exited 1, 0/3 passing before implementation (missing optimized inventory, new hero, calculated reading display). Read-only requests only; parent preview not controlled. GREEN: focused node --test --test-reporter=tap tests/blog.test.mjs tests/blog-redesign.test.mjs exited 0, 11/11; full node --test --test-reporter=tap tests/*.test.mjs exited 0, 540/540 (537 baseline + 3). Both ran sequentially through the owned-server verification wrapper with TEST_BASE_URL=http://localhost:3136. Existing SEO/routes/full-body/service/case/FAQ checks preserved. Only old dateModified assertion changed: its former publication-date duplicate is superseded by the requirement for a real modification source. New tests also assert exact related routes and no invented routes.
- L6 npx tsc --noEmit exited 0. npm run build exited 0, 38 static pages including the three blog routes; existing Home.module.css:51 autoprefixer `start` warning and webpack warning-cache messages only. dynamicParams kept at its default. No dependency/shared component/content record changes. Unrelated pre-existing team CSS remains dirty, untouched.
- L7 Browser verification: node scripts/check-blog-browser.mjs --verify previously exited 0 (11 focused + 540 full tests, all six viewport/motion combinations). A later invocation after adding full-page screenshot/stronger layout checks stalled with no returned output; its exact internal stage is unproven, not counted as success. Recovery process/port inspection found no matching child process and no 3136 listener; no rebuild or .next mutation followed. Replaced optional full-page capture with bounded viewport captures, added a 12s per-CDP request deadline, and split execution by width. Final node scripts/check-blog-browser.mjs --serve --width=390, --width=768 and --width=1440 each exited 0. Each owns/stops next start -p 3136, checks normal/reduced motion, columns 1/2/3, image load/no overflow, every internal link, body-only COMISIONES, title/description/FAQ queries, case/accent, category intersection, no results, both resets, need shortcuts, labelled search/keyboard focus, index→article→related article→blog and TOC navigation, no-JS three real anchors. Header/feature coordinates and following sections remain stable during filtering (0.01px tolerance for observed 0.000244px browser rounding). Harness corrections: PASARELA also occurred in the menu body, so use uniquely body-only COMISIONES; ignore decorative arrow when locating need buttons.
- L8 Parent screenshot inspection pending (worker performed no outside-worktree reads). Final 60 viewport screenshots: C:/Windows/Temp/blog-browser-koHoq0 (390), C:/Windows/Temp/blog-browser-FNjiDy (768), C:/Windows/Temp/blog-browser-ETtnWt (1440). Names: index-{width}-{no-preference|reduce}.png, index-results-{width}-{motion}.png, {article-slug}-{width}-{motion}.png, {article-slug}-cover-{width}-{motion}.png and cost-slug-support-{1|2}-{width}-{motion}.png. Support 1=contact, 2=quotation. Earlier scratch/profile/screenshot directories retained for parent cleanup: blog-browser-VdgHRo, DNZiDl, fwXYbJ, 6wQQv1, c4pFz8, FywjkA, GbRV5Z, dfTnW8, plus any artifact of the unreturned invocation. Final process inspection: MatchingWorkerProcesses=0, Listeners3136=0. git diff --check exited 0; status contains no repository tool scratch/cache. No commits/staging/publishing. T2 visual review and lifecycle remain parent-owned.

- Parent closing: visually inspected index1440,results1440,menu-cover390 screenshots. Existing shared shell/data/art bodies untouched; unrelated team CSS preserved unstaged. Local implementation commit70f69ca (288 authored diff lines incl code+tests alongside optimized assets). Native committed assessment medium, reviewDue false. No publishing.540/540suite and all3 per-width browser runs0; earlier stall result not counted as pass.
