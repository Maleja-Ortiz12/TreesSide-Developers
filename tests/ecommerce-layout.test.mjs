import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('ecommerce uses the Home Outfit font', () => {
 const css = readFileSync('src/components/services/layouts/EcommerceLayout.module.css', 'utf8');
 assert.match(css, /font-family:var\(--font-outfit\)/);
 assert.doesNotMatch(css, /--font-geist-sans/);
});

test('ecommerce scopes reduced-motion scrolling to its document', () => {
 const css = readFileSync('src/components/services/layouts/EcommerceLayout.module.css', 'utf8');
 assert.match(css, /@media\(prefers-reduced-motion:reduce\)\{\s*:global\(html\):has\(\.root\)\{scroll-behavior:auto\}/);
});
test('ecommerce clears the fixed navbar for its breadcrumb and feature anchor', () => {
 const css = readFileSync('src/components/services/layouts/EcommerceLayout.module.css', 'utf8');
 assert.match(css, /\.hero\{padding-top:76px\}/);
 assert.match(css, /\.root section\[id\]\{scroll-margin-top:94px\}/);
});

test('ecommerce has an isolated layout, scoped footer and preserved FAQ data', () => {
 const source = readFileSync('src/components/services/layouts/EcommerceLayout.tsx', 'utf8');
 assert.match(source, /Dale a tus productos/);
 assert.match(source, /category\.faq/);
 assert.match(source, /FAQPage/);
 assert.match(source, /Ejemplo ilustrativo/);
 assert.match(source, /enquiryHref/);
 assert.match(readFileSync('src/components/services/layouts/index.ts','utf8'), /ecommerce: EcommerceLayout/);
 // Exactly ecommerce, sistemas, datos, restaurantes, social, reservas, soporte, infraestructura and logistica paint their own closing; all other layouts keep the shared one.
 const page = readFileSync('src/app/servicios/[categoria]/page.tsx','utf8');
 assert.match(page, /const FULL_BLEED_SLUGS = new Set\(\['ecommerce', 'sistemas-de-gestion', 'datos-y-analitica', 'restaurantes', 'redes-sociales', 'reservas-y-citas', 'soporte-tecnico', 'infraestructura', 'logistica', 'streaming', 'videojuegos', 'agropecuario', 'marketplaces', 'sitios-web'\]\);/);
 assert.match(page, /const fullBleed = FULL_BLEED_SLUGS\.has\(category\.slug\);/);
 assert.match(page, /showClosing=\{!fullBleed\}/);
});
