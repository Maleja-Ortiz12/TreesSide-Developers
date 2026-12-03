import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
test('projects present a navigable spotlight without replacing the project catalog or filters', async () => {
  const response = await fetch(new URL('/proyectos', base), { signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes('aria-label="Proyecto en primer plano"'));
  for (const label of ['Proyecto anterior', 'Proyecto siguiente', 'Ver detalles del proyecto destacado']) assert.ok(html.includes(`aria-label="${label}"`), label);
  assert.ok(html.includes('data-project="equipo-ocho80"'));
  assert.ok(html.includes('aria-pressed="true"'));
});

test('spotlight handles navigation limits, filter changes and reduced motion', async () => {
  const component = await readFile('src/components/ProjectSpotlight.tsx', 'utf8');
  const page = await readFile('src/components/ProjectsSection.tsx', 'utf8');
  const css = await readFile('src/components/ProjectSpotlight.module.css', 'utf8');
  assert.ok(component.includes('% projects.length'));
  assert.ok(component.includes('onOpen(project)'));
  assert.ok(page.includes('<ProjectSpotlight key={`spotlight-${activeFilter}`} projects={filteredProjects}'));
  assert.ok(css.includes('@keyframes'));
  assert.ok(css.includes('prefers-reduced-motion: reduce'));
});

test('S3 indicators stay on one scrollable line without losing any project', async () => {
  const response = await fetch(new URL('/proyectos', base));
  assert.equal(response.status, 200);
  const html = await response.text();
  const dots = html.match(/<div[^>]*data-project-indicators=""[\s\S]*?<\/div>/)?.[0] ?? '';
  assert.equal((dots.match(/<button/g) ?? []).length, 23);
  assert.match(html, /data-project-position=""[^>]*>1\s*<!-- -->\s*\/\s*<!-- -->\s*23/);
  const css = await readFile('src/components/ProjectSpotlight.module.css', 'utf8');
  assert.match(css, /\.indicators\s*\{[^}]*flex-wrap:\s*nowrap/);
  assert.match(css, /\.indicators\s*\{[^}]*overflow-x:\s*auto/);
  assert.match(css, /\.indicators button\s*\{[^}]*flex-shrink:\s*0/);
});
