import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
async function html(path) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200);
  return response.text();
}

for (const path of ['/nosotros', '/equipo']) {
  test(`${path} uses neutral Latin American Spanish`, async () => {
    const page = await html(path);
    assert.match(page, /<html[^>]*lang="es-419"/);
    assert.doesNotMatch(page, /Conocé|conocé|Abrí|Elegí|explorá|podés/);
    assert.ok(page.includes('Conoce'));
    if (path === '/equipo') {
      assert.ok(page.includes('Conoce a las personas que conectan'));
      assert.ok(page.includes('Explora su formación'));
      assert.ok(page.includes('Ver perfil'));
    }
  });
}

test('selected member cards span the grid without a sliding track', async () => {
  const page = await html('/equipo');
  const urls = [...page.matchAll(/<link\b[^>]*href="([^"]+\.css(?:\?[^"]*)?)"[^>]*>/g)]
    .map(([, url]) => url.replaceAll('&amp;', '&'));
  const css = (await Promise.all(urls.map(url => html(url))))
    .find(sheet => sheet.includes('TeamRedesign_memberGrid'));
  assert.ok(css);
  assert.match(css, /data-selected=['"]?true['"]?\][^{]*\{[^}]*grid-column:\s*1\s*\/\s*-1/);
  assert.ok(!css.includes('--panel-width'));
  assert.doesNotMatch(css, /[^{}]*TeamRedesign_[^{}]*\{[^}]*overflow-x:\s*auto/, 'member rules must not create a horizontal track; other bundled components may scroll');
  assert.match(css, /@media\s*\(max-width:\s*860px\)/);
  assert.ok(page.includes('data-team-members=""'));
});
