import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('S1-S6 contact redesign has scoped art, optional native chips, continuous bands and compact closing', async () => {
  const source = await readFile('src/components/ContactSection.tsx', 'utf8');
  for (const copy of ['Tu próximo proyecto empieza con una', 'Cuéntanos qué necesita tu negocio. Te ayudamos a definir el siguiente paso.', 'Cuéntanos tu idea', 'Revisamos tu necesidad y aclaramos contigo el alcance.', '¿Qué quieres lograr?', 'Crear mi web', 'Vender online', 'Organizar mi negocio', 'Automatizar tareas', 'Necesito orientación', 'Quitar selección', 'Enviar mi consulta', '¿Qué haces y qué te gustaría mejorar?']) assert.ok(source.includes(copy), copy);
  assert.match(source, /<fieldset/); assert.match(source, /<legend/); assert.match(source, /type="radio"/);
  assert.match(source, /ENQUIRY_NEEDS\.map/);
  const page = await readFile('src/app/contacto/page.tsx', 'utf8');
  assert.match(page, /showClosing=\{false\}/);
  assert.match(page, /ContactFaq/); assert.match(page, /ContactWork/);
  const css = await readFile('src/components/contact/Contact.module.css', 'utf8');
  assert.match(css, /prefers-reduced-motion/); assert.match(css, /focus-visible/);
});
