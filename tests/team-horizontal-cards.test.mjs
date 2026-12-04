import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
async function html(path) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, path);
  return response.text();
}
// odd/tasks/team-redesign.md: the tree-positioned cards became page-local TeamRedesign member cards.
async function memberCss() {
  const page = await html('/equipo');
  const urls = [...page.matchAll(/<link\b[^>]*href="([^"]+\.css(?:\?[^"]*)?)"[^>]*>/g)].map(([, url]) => url.replaceAll('&amp;', '&'));
  const css = (await Promise.all(urls.map(url => html(url)))).find(sheet => sheet.includes('TeamRedesign_memberGrid'));
  assert.ok(css);
  return css.replace(/\s+/g, ' ');
}

test('team cards center large initials with real portraits in full profiles and use one 3D shape per member', async () => {
  const css = await memberCss();
  assert.match(css, /\.TeamRedesign_initialsFallback__[\w-]+ ?\{[^}]*display: ?grid;[^}]*place-items: ?center/);
  assert.ok(css.includes('TeamRedesign_portraitStage'));
  const page = await html('/equipo');
  const shapes = [...page.matchAll(/data-shape="([a-z]+)"/g)].map(([, shape]) => shape);
  assert.equal(shapes.length, 4);
  assert.equal(new Set(shapes).size, 4);
});

test('team cards use a two-column grid and then one column on phones', async () => {
  const css = await memberCss();
  assert.match(css, /\.TeamRedesign_memberGrid__[\w-]+ ?\{[^}]*grid-template-columns: ?repeat\(2, ?minmax\(0, ?1fr\)\)/);
  assert.match(css, /@media ?\(max-width: ?860px\) ?\{[^@]*\.TeamRedesign_memberGrid__[\w-]+ ?\{[^}]*grid-template-columns: ?minmax\(0, ?1fr\)/);
});
