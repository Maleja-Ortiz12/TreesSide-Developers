# Blog / guías (SEO paso 4)

New `/blog` section with an index and the first three Spanish articles answering what TreesSet clients search for.
Articles are reviewed by the user before publishing; no push until the user asks.

## Specs

- S1 Section: "Sí, crear la sección y 2–3 artículos" — "Armo la sección con el mismo estilo del sitio y redacto los primeros artículos para que los revises antes de publicar". `/blog` index + `/blog/<slug>` detail pages, same dark/emerald visual identity (SitePage, default Footer, kicker, glass-card), statically generated; unknown slug → 404 via `notFound()` (dynamicParams left at default, see `tests/case-routes-cloudflare.test.mjs`).
- S2 SEO per page: unique title ending in `| TreesSet Developers`, unique description ≤160 chars, canonical and og:url `https://treesset.com/blog[/<slug>]`, one h1, no noindex, included in sitemap.xml; detail pages publish `BlogPosting` JSON-LD (headline, description, datePublished, author/publisher TreesSet Developers, mainEntityOfPage) and og:type `article`.
- S3 Links: blog link in both footers (`Footer.tsx` navItems, `HomeClosing.tsx` footerLinks); each article links to its related service pages, `/contacto` CTA and WhatsApp CTA through existing enquiry helpers.
- S4 Article "Cuánto cuesta una página web" — "Qué factores cambian el precio de una web o tienda en línea en Colombia (sin inventar precios tuyos)". Links `/servicios/sitios-web`, `/servicios/ecommerce`, `/planes`.
- S5 Article "Sistema de reservas y citas" — "Cómo un negocio (peluquería, consultorio, restaurante) deja de agendar a mano por WhatsApp". Links `/servicios/reservas-y-citas`.
- S6 Article "Menú digital para restaurantes" — "Ventajas de un menú y presentación web, con La Lupe como ejemplo real". Links `/servicios/restaurantes`, `/casos/la-lupe`; La Lupe claims limited to what was actually delivered (presentation, menu, featured dishes, WhatsApp).
- S7 Truthfulness (site-wide rule): natural Spanish addressing "tú", no invented prices, clients, testimonials, figures, timelines, guarantees or capabilities; no keyword stuffing; illustrative content labelled as such.
- S8 Out of scope: new case studies ("Todavía no"); `/equipo` stays as is ("Dejarla como está").

## Tasks

- T1 S1-S3 blog infrastructure (data types/registry, index, detail page, CSS, sitemap, footers, JSON-LD, tests) — worker (context backstop) — commit: 5802d87 (types in 015cb80)
- T2 S4,S7 article cuánto cuesta una página web — writer A — commit: 015cb80
- T3 S5,S7 article sistema de reservas y citas — writer B — commit: 015cb80
- T4 S6,S7 article menú digital para restaurantes — writer C — commit: 015cb80
- T5 S1-S8 integrate: build, full suite, metadata audit, responsive screenshots, commits; push only on user request — inline — commit: docs commit; push pending user review

## Log

- L1 User: "sigamos con el siguiente paso para mejorar el SEO". Answers: Blog "Sí, crear la sección y 2–3 artículos"; Temas "Cuánto cuesta una página web, Sistema de reservas y citas, Menú digital para restaurantes"; Casos "Todavía no"; /equipo "Dejarla como está".
- L2 Branch `feat/blog-guides` from main 4cd96b2. Explorer map: model on `src/app/casos/*`, `pageMetadata` in `src/lib/metadata.ts`, sitemap `src/app/sitemap.ts` ROUTES, JSON-LD pattern `ServiceExtras.tsx:70-89`, prose styles `politica-de-datos/page.module.css`; route tests auto-cover sitemap URLs (`page-metadata.test.mjs`, `production-domain.test.mjs`).
- L3 Writers A/B/C: each RED (module missing) then GREEN (4/5/5 tests), tsc pass; every TreesSet/La Lupe claim cited to src/data/serviceCategories/*, cases.ts, plans.ts; no prices/figures; La Lupe limited to presentation/menu/featured dishes/catering WhatsApp with explicit "no incluye pedidos, pagos, POS, cocina" note.
- L4 T1 worker: blog.test.mjs RED 1/7 then GREEN; tsc+build pass; full suite 513/513 on :3122. pageMetadata gained optional `article` arg (output unchanged without it). Parent visual check :3123 — /blog 1440, post 390 top, post 1440 La Lupe section: one h1, no horizontal overflow, footer shows Blog link. Sidebar rail has no Blog link (spec only asked footers). Slices: 015cb80 (articles, 734 lines), 5802d87 (infra, 364 lines). Not pushed.
