import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
async function html(path) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200);
  return response.text();
}

test('team members preserve profile content behind accessible selection buttons', async () => {
  const page = await html('/equipo');
  const heading = page.match(/<h1\b[\s\S]*?<\/h1>/)?.[0];
  assert.ok(heading?.includes('Distintas mentes.'));
  assert.ok(!heading.includes('Tres miradas'));
  const section = page.match(/<section id="equipo"[\s\S]*?<\/section>/)?.[0] ?? '';
  const articles = [...section.matchAll(/<article\b[\s\S]*?<\/article>/g)].map(([article]) => article);
  assert.equal(articles.length, 4);
  const ids = [];
  for (const article of articles) {
    const button = article.match(/<button\b[^>]*aria-expanded="false"[^>]*>[\s\S]*?<\/button>/)?.[0];
    assert.ok(button, 'Each person has a selection button');
    const id = button.match(/aria-controls="([^"]+)"/)?.[1];
    assert.ok(id);
    ids.push(id);
    assert.ok(button.includes('Ver perfil'));
    assert.ok(article.indexOf('<img') < article.indexOf('id="team-profile-'), 'real portrait restored to summary');
    assert.match(article.slice(article.indexOf('id="team-profile-')), /<img\b/, 'real portrait also stays in full profile');
    const intro = article.slice(0, article.indexOf('<button'));
    assert.match(intro, /<h3\b/);
    assert.match(intro, /<p[^>]*>[\s\S]*?<\/p>/);
    assert.ok(article.includes('Áreas de aporte'));
    assert.ok(article.includes('Formación'));
    assert.ok(article.includes('Proyectos del portafolio'));
  }
  assert.equal(new Set(ids).size, 4);
});

test('members use a two-column grid, a full-width profile and light 3D shapes', async () => {
  const page = await html('/equipo');
  const urls = [...page.matchAll(/<link\b[^>]*href="([^"]+\.css(?:\?[^"]*)?)"[^>]*>/g)]
    .map(([, url]) => url.replaceAll('&amp;', '&'));
  assert.ok(urls.length > 0, 'Page exposes its stylesheets');
  const sheets = await Promise.all(urls.map(url => html(url)));
  const css = sheets.find(sheet => sheet.includes('TeamRedesign_memberGrid'));
  assert.ok(css, 'Member styles are served');
  assert.match(css, /repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /grid-column:\s*1\s*\/\s*-1/);
  assert.doesNotMatch(css, /[^{}]*TeamRedesign_[^{}]*\{[^}]*overflow-x:\s*auto/, 'member rules must not create a horizontal track; other bundled components may scroll');
  assert.match(css, /@media\s*\(max-width:\s*860px\)/);
  assert.match(css, /perspective\(300px\)/);
  assert.match(css, /data-shape=['"]?orbs/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
