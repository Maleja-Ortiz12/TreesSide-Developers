# Team page redesign
Redesign only `/equipo` from root `mokup del equipo actualizado.png`, keeping the Home identity and every member's full data.
Local only; no publishing without an explicit instruction.

## Specs
- S1 Scope: "Rediseña únicamente la página /equipo de TreesSet Developers tomando como referencia el último mockup adjunto." Keep: side menu (position, design, interactions), header, footer navigation and contact data (user correction: /equipo uses compact HomeClosing showClosing={false}, without the large "Lo que sigue" sphere; shared footer code stays unchanged), current profile behaviour, routes and portfolio links, all other pages unchanged. Isolated styles; no edits to shared components/data/assets used elsewhere.
- S2 Hero: title "Distintas mentes. Un mismo propósito"; description "Conoce a las personas que conectan desarrollo, datos y automatización"; buttons "Conocer al equipo" (scrolls to members) and "Ver proyectos" (/proyectos). Right side reuses the existing technological tree with discreet member elements (e.g. initials chips). Text/image balanced, vertically centred considering the header.
- S3 Members: title "Personas detrás de cada solución"; 4 members, 2 columns desktop / 1 mobile. Each summary card: real portraits restored exactly to the pre-693b0eb summary presentation (original fit/crop and green decorative forms); real portraits also remain in full profiles, full name and current specialty, short contribution description, up to 3 main capabilities, 1–2 real portfolio projects by existing attribution, "Ver perfil" button, "Portafolio" link. Members: Ronaldo Delgado Correa, Jorge Luis Puentes Brochero, María Alejandra Ortiz Páez, Jorge Luis Ramírez Trochez. Never reassign work or invent roles, education or experience. Subtle green 3D shapes / transparency / soft shadows accompany portraits without hurting legibility. Larger legible Home sans text, aligned actions, a 2×2 desktop grid and rounded pale surface; shared shell/footer code unchanged; compact footer selected only in /equipo.
- S4 Full profiles stay accessible in the current profile view: biography, technologies, contribution areas, education, projects and participation, external links. Cards summarise; no content removed.
- S5 Capabilities: title "Capacidades que se complementan"; blocks "Web y aplicaciones", "Datos e integraciones", "Automatización e IA" with existing descriptions based on published experience unchanged; three dark rounded cards with substantial mint-green dimensional browser/code, data-cylinder and connected-cubes SVG illustrations left of descriptions, light green connectors below; three desktop columns / one mobile column. Reuse existing icons with CSS/SVG depth, glow and gradients, no dependencies or generated images.
- S6 Experience: title "Conoce la experiencia detrás del equipo"; text "Explora su formación, tecnologías y participación en proyectos". Replace the mockup's generic windows with existing project images/screenshots (original proportions, verified authorship), no new interfaces/photos, concept proposals never shown as delivered, distinguish personal projects / employment experience / TreesSet work; La Lupe only real captures and features. Avoid repeatedly spotlighted La Lupe/Bendita/Floraltech/Ocho80/Emisoras/UptownHair/Entre Lanas in summary examples and experience composition; use other actual catalog works with verified member attribution and existing captures, 1–2 per member when supported. Never fabricate unique work; report unavoidable honest reuse. All original full-profile projects remain. Buttons "Explorar perfiles" (back to members) and "Ver proyectos" (/proyectos).
- S7 Closing: title "Tu próxima idea la construimos contigo"; button "Hablemos de tu proyecto" to existing contact.
- S8 Design: follow the mockup with real components; Home typography; alternate dark green and light surfaces; 3D shapes as details; no gold, no serif, no styles foreign to Home; legible names, balanced cards, aligned buttons; optimized images, no heavy animation; reduced motion, contrast, keyboard.
- S9 Validation: desktop/tablet/mobile, links, profile open/close, focus, no overflow; shared components/styles must not alter other pages. Missing image → document pending + initials/neutral existing asset.

## Tasks
- T1 S1-S9 implement isolated team page redesign with tests — worker — commits 20b2ab0, 0bf3e69
- T2 S1-S9 integration: suite, browser checks, parent visual review, local commits — parent — docs commit

- T3 S3/S6 (S1/S4/S8/S9 preservation): followup mockup initials, typography and varied attributed showcases; focused/full/browser verification — worker; parent visual review pending.

- T4 S1/S3/S5/S9 user correction: restore original summary portraits, compact /equipo footer, mockup capability illustrations; preserve diversified projects and profile lifecycle — worker.

## Log
- L14 User correction (verbatim): "cuando te dije que igaual al mockup me referia al footer, a la parte de capacidades y ya, dejas las fotos de los integrantres tal cual como estaban". Overrides prior initials-only summaries and full-footer preservation; no hero/project/content changes.
- L15 T4 S1/S3/S5/S9: visually read the source mockup. Restored summary photo markup and portrait/shape dimensions, ring, crop/fit from `693b0eb^`; kept profile photos and current diversified project selection. Only /equipo selects `HomeClosing showClosing={false}`; shared footer/navigation/contact/social/legal untouched. Enlarged existing browser/code, cylinder and cube SVGs with gradient depth/glow plus light connectors; all capability descriptions unchanged. RED on 3117: focused redesign/footer tests 7/11 pass, exit 1, intended summary portrait/compact footer/illustration structure failures. GREEN on 3134: focused four-file run 16/16, exit 0 (first run 15/16 exposed obsolete sphere 'Hablemos' label assertion, corrected to retained contact link/email). `npx tsc --noEmit` and `npm run build` exit 0; full `TEST_BASE_URL=http://localhost:3134 node --test --test-reporter=tap tests/*.test.mjs` 537/537 pass, exit 0. Existing Home.module.css:51 autoprefixer/webpack serialization and Node MODULE_TYPELESS_PACKAGE_JSON warnings remain.
- L16 T4 browser `TEST_BASE_URL=http://localhost:3134 node scripts/check-team-browser.mjs` exit 0 BROWSER_CHECK_PASS: 390/768/1440 × normal/reduced motion; 10/10 visible images loaded, all four original summary photo sources/fit/position and 98px rendered interiors verified; all four full-profile photos load; Escape/back focus restoration and visible keyboard focus, no overflow, unchanged real captures/provenance. One compact footer, 13 retained links, no sphere. Screenshots for parent visual review (worker did not read external files): `C:/Windows/Temp/team-browser-99etcP/{390,768,1440}-{full,profile}.png` and `1440-capabilities.png`. Parent preview 3117 untouched; dedicated 3134 freed after checks. No shared source/data/assets modified, no commit/push; original untracked mockups preserved. External screenshot/browser profile directory and `C:/Windows/Temp/team-3134.log` retained for parent cleanup.
- L1 User original request (verbatim):
sigamos con el del equipo mokup del equipo actualizad            Rediseña únicamente la página /equipo de TreesSet Developers tomando como referencia el último mockup adjunto.

El diseño debe mantener la misma identidad del Home actual: verde oscuro, acentos menta, tipografía moderna, árbol tecnológico y formas 3D sutiles.

PRIMERO
Revisa los componentes, datos, imágenes, proyectos y enlaces existentes. Reutiliza los recursos del proyecto y conserva la información completa de cada integrante.

CONSERVAR
- Menú lateral actual, ubicación, diseño e interacciones.
- Encabezado, footer y datos de contacto.
- Funcionamiento actual de los perfiles.
- Rutas y enlaces de portafolios.
- Las demás páginas sin cambios.

1. PORTADA
Título:
“Distintas mentes. Un mismo propósito”.

Descripción:
“Conoce a las personas que conectan desarrollo, datos y automatización”.

Botones:
- “Conocer al equipo”: desplaza hasta los integrantes.
- “Ver proyectos”: dirige a /proyectos.

A la derecha, reutiliza el árbol tecnológico disponible y acompáñalo con elementos discretos que representen a los integrantes. Mantén el equilibrio entre texto e imagen y centra verticalmente la composición considerando el encabezado.

2. INTEGRANTES
Título:
“Personas detrás de cada solución”.

Presenta los cuatro integrantes en una cuadrícula de dos columnas en escritorio y una en móvil.

Cada tarjeta debe incluir:
- Fotografía real disponible o iniciales.
- Nombre completo y especialidad actuales.
- Descripción breve de su aporte.
- Hasta tres capacidades principales.
- Uno o dos proyectos reales de su portafolio.
- Botón “Ver perfil”.
- Enlace “Portafolio”.

Conserva los datos de:
- Ronaldo Delgado Correa.
- Jorge Luis Puentes Brochero.
- María Alejandra Ortiz Páez.
- Jorge Luis Ramírez Trochez.

Usa las atribuciones existentes para seleccionar los proyectos de cada persona. No asignes trabajos a otro integrante ni inventes cargos, formación o experiencia.

Añade profundidad con formas 3D verdes, transparencias y sombras suaves, siguiendo el mockup. Estos elementos deben acompañar las fotografías o iniciales sin dificultar la lectura.

3. PERFILES COMPLETOS
Mantén accesibles:
- Biografía.
- Tecnologías.
- Áreas de aporte.
- Formación.
- Proyectos y participación.
- Enlaces externos.

Resume la información en las tarjetas y conserva el detalle dentro de la vista de perfil actual. No elimines contenido para ajustar el diseño.

4. CAPACIDADES
Título:
“Capacidades que se complementan”.

Tres bloques:
- Web y aplicaciones.
- Datos e integraciones.
- Automatización e IA.

Utiliza descripciones basadas en la experiencia publicada. Reutiliza iconos o recursos 3D existentes; si no hay recursos adecuados, crea elementos ligeros con CSS o SVG coherentes con el diseño.

5. EXPERIENCIA Y PROYECTOS
Título:
“Conoce la experiencia detrás del equipo”.

Texto:
“Explora su formación, tecnologías y participación en proyectos”.

Sustituye las ventanas genéricas del mockup por una composición con imágenes y capturas de proyectos que ya estén disponibles en el repositorio.

- Mantén la identidad y proporciones originales de las capturas.
- Selecciona proyectos con información y autoría verificadas.
- No generes nuevas interfaces ni fotografías para representar trabajos existentes.
- No utilices las propuestas conceptuales como proyectos entregados.
- Distingue proyectos personales, experiencia laboral y trabajos de TreesSet.
- Para La Lupe, muestra exclusivamente sus capturas y funcionalidades reales.

Botones:
- “Explorar perfiles”: vuelve a los integrantes.
- “Ver proyectos”: dirige a /proyectos.

6. CIERRE
Título:
“Tu próxima idea la construimos contigo”.

Botón:
“Hablemos de tu proyecto”, conectado con el contacto existente.

DISEÑO
- Sigue la composición del mockup mediante componentes reales.
- Mantén la tipografía del Home y alterna verde oscuro con fondos claros.
- Usa formas 3D como detalles, sin cambiar la identidad visual.
- Evita introducir colores dorados, tipografías serif o estilos diferentes al Home.
- Mantén nombres legibles, tarjetas equilibradas y botones alineados.
- Optimiza imágenes y evita animaciones pesadas.
- Respeta movimiento reducido, contraste y navegación por teclado.

VALIDACIÓN
Comprueba escritorio, tablet y móvil; enlaces, apertura y cierre de perfiles, foco y ausencia de desbordamientos.

Evita que los cambios en componentes o estilos compartidos alteren otras páginas.

Implementa el rediseño y entrega un resumen de los cambios, recursos reutilizados y comprobaciones realizadas. Si falta una imagen, documenta el pendiente y utiliza iniciales o un recurso neutral existente. No publiques sin una instrucción específica.o
- L2 Branch feat/team-redesign from feat/nosotros-redesign (includes unpublished plans/projects/nosotros work). Known assets: /images/mockup/tree.webp (full tree, opaque teal bg, blended in nosotros with radial mask), team photos /images/team/{ronaldo-delgado,jorge-puentes,maria-alejandra-ortiz,jorge-ramirez}.webp, member data src/data/team.ts, project provenance src/lib/projectEvidence.ts. Footer: user asked to keep it ("CONSERVAR ... footer"), so /equipo keeps its current footer even though the mockup shows a compact one.
- L3 T1 implementation (S1-S9): isolated page-local components in `src/components/team/{TeamMembers.tsx,TeamSections.tsx,TeamRedesign.module.css,teamSummary.ts}` and composition in `src/app/equipo/page.tsx`. Hero reuses `/images/mockup/tree.webp` with cover/radial mask and decorative RD/JP/MA/JR chips. Light member cards use actual portraits, current data, three skills, two attributed projects, green CSS shapes and portfolio links. Full in-place profiles retain biographies, technologies, contributions, education, all projects and external links; selecting a member hides the other cards, focuses the back button, and returning restores the initiating button. Escape also closes. The old profile had no hash/deep-link behaviour to preserve. Added complementary capabilities, real-capture experience composition and requested contact closing. Navbar, rail and the complete current `<HomeClosing />` remain unchanged.
- L4 Card project attribution: Ronaldo — Ocho80 / Radio Navidad; Jorge Puentes — Floraltech E-Commerce / Atherium 3D Game; María Alejandra — Dimension Shift / UptownHair; Jorge Ramírez — Emisoras Latinas / Christmas Radio Navidad (canonical catalog entry Radio Navidad). All eight highlight entries carry `Proyecto personal del equipo`, resolved using the existing catalog/provenance helper. Experience captures: La Lupe (`Proyecto personal del equipo`), Bendita Gracia (`Proyecto para cliente`), Floraltech E-Commerce (`Proyecto personal del equipo`), Luhos (`Experiencia laboral`). All are existing WebP captures, shown contain with original proportions; no conceptual imagery. No missing resources.
- L5 Test-first evidence: added `tests/team-redesign.test.mjs` before implementation; RED against the existing preview (`TEST_BASE_URL=http://localhost:3117 node --test --test-reporter=tap tests/team-redesign.test.mjs`) observed 0/7 passing, 7 intended failures (missing sections/copy/new styles); the initial piped RED output did not separately capture the runner exit code. GREEN on port 3132: 7/7 passing, exit 0. One new test expectation was corrected from a nonexistent middle-dot between project name and provenance to the actual separate-label spacing. Parent approved expanding edit surfaces to six old team tests; only superseded copy, layout selectors and heading levels were updated, with member assertions retained and scoped to the members section rather than the new capability articles.
- L6 Verification: `npx tsc --noEmit` exit 0; `npm run build` exit 0; `npx next start -p 3132` started in background, `/equipo` HTTP 200. `TEST_BASE_URL=http://localhost:3132 node --test --test-reporter=tap tests/team-redesign.test.mjs` exit 0, 7/7 passing. `TEST_BASE_URL=http://localhost:3132 node --test --test-reporter=tap tests/*.test.mjs` exit 0, 537/537 passing (530 existing plus 7 new, zero skips/failures). Initial full-suite run before the authorized old-test updates had 525/537 passing, 12 superseded layout/copy failures; final suite resolves all twelve without removing tests. Full suite also preserves portraits, portfolio destinations, member data, project provenance, footer, header and other routes.
- L7 Browser verification: `TEST_BASE_URL=http://localhost:3132 node scripts/check-team-browser.mjs` exit 0, `BROWSER_CHECK_PASS`. Edge at 390/768/1440 with normal and reduced motion: one h1, 10/10 main images loaded, zero horizontal overflow, working member anchors, visible keyboard focus (3px solid), all four profiles open and close via Escape/back with focus restored, valid internal destinations, Puentes contain, four uncropped real captures, 4 equal-height cards, 1 mobile/tablet column and 2 desktop columns. Current footer remains one footer with closing sphere and 17 links. Screenshots written (not read by worker) to `C:/Windows/Temp/team-browser-91S0yD/`: `390-full.png`, `768-full.png`, `1440-full.png`, and corresponding `390-profile.png`, `768-profile.png`, `1440-profile.png`. Parent visual review remains T2.
- L8 Isolation/cleanup: tracked changes limited to the equipo page and the six approved old team tests; new files limited to the four page-local team files, redesign test and browser script (plus this Log). `git diff --exit-code -- src/data src/lib public src/components/TeamGallery.tsx src/components/TeamGallery.module.css src/components/Navbar.tsx src/components/home src/app/globals.css` showed no changes. No shared component/data/asset changed; original untracked mockups preserved. `git diff --check` passed. Port 3132 listener PID 39548 terminated with `taskkill //PID 39548 //T //F` exit 0, then `netstat -ano | grep ':3132 .*LISTENING'` showed no listener. Preview 3117 was never stopped/restarted. No commits or push. No tool scratch/cache in the worktree. Retained external artifacts for parent cleanup: screenshot/browser-profile folder above and the earlier `/tmp/full.tap` test log.

- L8 Parent visually inspected desktop full-page and mobile full profile screenshots. Shared header/footer/navigation/catalog and original TeamGallery untouched. Local slice20b2ab0 (members/style/data adapter,386 lines) and0bf3e69 (page/composition/tests/browser checks). Native committed assessment medium, reviewDue false. No push; preview localhost3117/equipo. Initial RED exit code was not separately captured by worker, but 0/7 failing results observed; final suite537/537 exit0.

- L9 User followup (verbatim): "dejala como se ve en el mockup porfa y ademas en proyectos pon otros diferentes a los que estan en otras paginas porfa".
- L10 T3 S3/S6: inspected the actual supplied mockup; summaries now use large RD/JP/MA/JR medallions with the four green CSS forms, larger inherited Home sans text and a rounded pale surface. Real 384×384 portrait sources moved into full profile panels; original fit remains cover except Puentes contain. All original profile projects/data retained; no shared shell, data or assets edited.
- L11 Showcase audit: Home's fixed work spotlight is La Lupe; its hero/carousel also rotates the catalog, so absolute exclusivity from Home is impossible without changing shared behavior. /proyectos spotlights La Lupe and the explicitly conceptual inventory system before the full catalog; /nosotros capture slots reuse La Lupe/Bendita/Emisoras/Ocho80/Floraltech/UptownHair/Entre Lanas. /planes has no catalog project references. Cards now select Ronaldo: Radio Navidad + Luhos (employment); Puentes: Atherium 3D Game + Otaku Portal; María: Dimension Shift only; Ramírez: Christmas Radio Navidad only (same canonical Radio Navidad, honestly co-attributed with Ronaldo; no exclusive unfeatured option exists). Sources: `src/data/team.ts` member project records, `src/data/content.ts` canonical TEAM_PROJECTS authors, and unchanged `projectEvidenceLabel`. Composition: Radio Navidad, Atherium, Dimension Shift, Luhos, all existing real WebP captures with browser-verified intrinsic sizes. Personal vs employment labels preserved; no client attribution invented. Previously six distinct repeatedly spotlighted projects appeared in summaries/composition (La Lupe, Bendita, Floraltech, Ocho80, UptownHair, Emisoras); now zero there, while full profiles still retain originals.
- L12 T3 RED: `TEST_BASE_URL=http://localhost:3117 node --test --test-reporter=tap tests/team-redesign.test.mjs` exit 1, 5/7 pass, intended S3 initials-media and S6 Radio Navidad failures. GREEN on fresh 3133: same focused command with port 3133 exit 0, 7/7. `npx tsc --noEmit` and `npm run build` exit 0. `TEST_BASE_URL=http://localhost:3133 node --test --test-reporter=tap tests/*.test.mjs` exit 0, 537/537, zero skips. Preserved portrait/data/profile/portfolio tests; only superseded summary-photo/project expectations changed. Build warnings remain in untouched Home.module.css:51 (autoprefixer start/flex-start and webpack warning serialization); suite reports Node MODULE_TYPELESS_PACKAGE_JSON warnings.
- L13 Browser: `TEST_BASE_URL=http://localhost:3133 node scripts/check-team-browser.mjs` final exit 0, BROWSER_CHECK_PASS, 390/768/1440 × normal/reduced; no horizontal overflow, 2×2 desktop grid/equal heights, initials-only summary media, four real profile portraits loaded with original fit, profile keyboard/focus restoration, real captures contain/original ratios, footer/menu/links preserved. Initial browser run exit 1 incorrectly required hidden lazy portraits to load before profile opening; checker now checks visible summary images and each portrait after opening its profile. Full-page and full-profile screenshots (Puentes) written, not read, at `C:/Windows/Temp/team-browser-TPwhez/{390,768,1440}-{full,profile}.png`; parent visual review pending. Earlier external browser scratch: `C:/Windows/Temp/team-browser-NFFzpv` (failed run), `C:/Windows/Temp/team-browser-r7WhkV` (passing pre-intrinsic-size correction). Fresh preview 3133 PID 37032 retained for parent; parent preview 3117 untouched. No commit/push, no worktree scratch. `git diff --check` exit 0 (only LF/CRLF notices).
