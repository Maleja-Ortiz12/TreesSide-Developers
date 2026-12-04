import test from 'node:test';
import assert from 'node:assert/strict';

// odd/tasks/team-redesign.md S1-S9: /equipo redesign from `mokup del equipo actualizado.png`.
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
async function get(path) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, path);
  return response;
}
const page = async path => (await get(path)).text();
const text = html => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const mainOf = html => html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? '';
const sectionOf = (html, id) => html.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?<\\/section>`))?.[0] ?? '';
const linkTo = (html, label) => [...html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)].map(([a]) => a).find(a => text(a) === label);

const MEMBERS = [
  {
    name: 'Ronaldo Delgado Correa', initials: 'RD', photo: '/images/team/ronaldo-delgado.webp', role: 'Full Stack · Mobile · IA aplicada',
    contribution: 'Desarrollo de interfaces web y aplicaciones móviles conectadas a APIs REST.',
    skills: ['React', 'Next.js', 'NestJS', '.NET / C#', 'PostgreSQL', 'Flutter', 'Azure'],
    projects: [['Radio Navidad', 'Proyecto personal del equipo', '/proyectos#equipo-radio-navidad'], ['Luhos', 'Experiencia laboral', '/proyectos#equipo-luhos']],
    portfolio: 'https://ronaldo-delgado.vercel.app/', fullProfile: ['Universidad de Cundinamarca', 'Azure OpenAI', 'Luhos Experiencia laboral', 'Libres en Cristo Jesús'],
  },
  {
    name: 'Jorge Luis Puentes Brochero', initials: 'JP', photo: '/images/team/jorge-puentes.webp', contain: true, role: 'Desarrollo de software · Datos · Automatización',
    contribution: 'Desarrollo de aplicaciones web con React, PHP y Laravel, y servicios con C# y .NET.',
    skills: ['C# / .NET', 'PHP', 'Laravel', 'React', 'Node.js', 'SQL / MySQL', 'Flutter', 'Python', 'n8n'],
    projects: [['Atherium 3D Game', 'Proyecto personal del equipo', '/proyectos#equipo-atherium-3d-game'], ['Otaku Portal', 'Proyecto personal del equipo', '/proyectos#equipo-otaku-portal']],
    portfolio: 'https://portafolio-xi-liart-92.vercel.app/', fullProfile: ['Extensión Chía', 'n8n', 'Dashboard BI · Superstore', 'https://jorgepb.itch.io/atherium'],
  },
  {
    name: 'María Alejandra Ortiz Páez', initials: 'MA', photo: '/images/team/maria-alejandra-ortiz.webp', role: 'Desarrolladora de Software',
    contribution: 'Desarrollo de gran parte del sitio web de TreesSet Developers.',
    skills: ['React', 'NestJS', 'Laravel', 'Flutter', 'Unity / C#', 'PostgreSQL'],
    projects: [['Dimension Shift', 'Proyecto personal del equipo', '/proyectos#equipo-dimension-shift']],
    portfolio: 'https://portafolio-bay-tau.vercel.app/', fullProfile: ['SENA', 'ciberseguridad', 'La Lupe', 'https://lalupe.co/'],
  },
  {
    name: 'Jorge Luis Ramírez Trochez', initials: 'JR', photo: '/images/team/jorge-ramirez.webp', role: 'Automation Engineer · Python · IA',
    contribution: 'Robots de software con UiPath, ReFramework y Orchestrator, integrados con C#, Python y APIs REST.',
    skills: ['UiPath', 'Python', 'Bizagi', 'SAP', 'SQL', 'OpenAI', 'Power BI', 'Next.js', 'Azure'],
    projects: [['Christmas Radio Navidad', 'Proyecto personal del equipo', '/proyectos#equipo-radio-navidad']],
    portfolio: 'https://www.jorgeramirez.site/', fullProfile: ['Bogotá', 'Bizagi', 'SEO técnico, AEO y GEO'],
  },
];

test('S2-S7 /equipo shows the mockup sections with the exact requested copy, in order', async () => {
  const html = await page('/equipo');
  assert.match(html, /<title>Nuestro equipo/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal(text(html.match(/<h1\b[\s\S]*?<\/h1>/)[0]), 'Distintas mentes. Un mismo propósito');
  const copy = text(mainOf(html));
  const ordered = [
    'Distintas mentes. Un mismo propósito', 'Conoce a las personas que conectan desarrollo, datos y automatización', 'Conocer al equipo', 'Ver proyectos',
    'Personas detrás de cada solución', ...MEMBERS.map(member => member.name),
    'Capacidades que se complementan', 'Web y aplicaciones', 'Datos e integraciones', 'Automatización e IA',
    'Conoce la experiencia detrás del equipo', 'Explora su formación, tecnologías y participación en proyectos', 'Explorar perfiles', 'Ver proyectos',
    'Tu próxima idea la construimos contigo', 'Hablemos de tu proyecto',
  ];
  let cursor = -1;
  for (const value of ordered) {
    const index = copy.indexOf(value, cursor + 1);
    assert.ok(index > cursor, `"${value}" appears after the previous section copy`);
    cursor = index;
  }
  const headings = [...mainOf(html).matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(([, h]) => text(h));
  for (const title of ['Personas detrás de cada solución', 'Capacidades que se complementan', 'Conoce la experiencia detrás del equipo', 'Tu próxima idea la construimos contigo']) {
    assert.ok(headings.includes(title), title);
  }
});

test('S2 hero reuses the technological tree with decorative initials and in-page/route actions', async () => {
  const html = await page('/equipo');
  const hero = sectionOf(html, 'equipo-portada');
  assert.ok(hero, 'hero section');
  const tree = hero.match(/<img[^>]*src="\/images\/mockup\/tree\.webp"[^>]*>/)?.[0];
  assert.ok(tree, 'existing tree artwork');
  assert.match(tree, /alt=""/);
  const chips = hero.match(/<[a-z]+[^>]*data-team-initials[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/ul>|<[a-z]+[^>]*aria-hidden="true"[^>]*data-team-initials[^>]*>[\s\S]*?<\/ul>/)?.[0];
  assert.ok(chips, 'initials chips are decorative');
  assert.deepEqual(text(chips).split(' '), MEMBERS.map(member => member.initials));
  assert.match(linkTo(hero, 'Conocer al equipo') ?? '', /href="#equipo"/);
  assert.match(linkTo(hero, 'Ver proyectos') ?? '', /href="\/proyectos"/);
  assert.ok(!hero.includes('team-tree.webp'), 'old tree with card cut-outs is not used');
});

test('S3-S4 four member cards summarise real data and keep the complete profile', async () => {
  const html = await page('/equipo');
  const section = sectionOf(html, 'equipo');
  assert.ok(section, 'members section is the in-page anchor target');
  assert.equal(text(section.match(/<h2\b[\s\S]*?<\/h2>/)?.[0] ?? ''), 'Personas detrás de cada solución');
  const cards = [...section.matchAll(/<article\b[\s\S]*?<\/article>/g)].map(([card]) => card);
  assert.equal(cards.length, 4);
  const controls = new Set();
  cards.forEach((card, index) => {
    const member = MEMBERS[index];
    const summaryMedia = card.match(/<div[^>]*data-summary-media[^>]*>[\s\S]*?<\/div>/)?.[0] ?? '';
    assert.ok(summaryMedia, 'restored portrait summary media');
    assert.match(summaryMedia, new RegExp(`<img[^>]*src="${member.photo}"`), 'summary keeps the real portrait');
    assert.match(summaryMedia, new RegExp(`object-fit:${member.contain ? 'contain' : 'cover'}`));
    assert.ok(text(summaryMedia).includes(member.initials));
    const photo = card.match(/<img\b[^>]*>/)?.[0] ?? '';
    assert.ok(photo.includes(`src="${member.photo}"`), member.name);
    assert.ok(photo.includes(`alt="${member.name}"`), member.name);
    if (member.contain) assert.match(photo, /object-fit:contain/);
    assert.equal(text(card.match(/<h3\b[\s\S]*?<\/h3>/)?.[0] ?? ''), member.name);
    const summary = card.slice(0, card.indexOf('id="team-profile-'));
    assert.ok(text(summary).includes(member.role), `${member.name} specialty`);
    assert.ok(text(summary).includes(member.contribution), `${member.name} contribution`);
    const capabilities = [...(summary.match(/<ul[^>]*data-member-capabilities[^>]*>[\s\S]*?<\/ul>/)?.[0] ?? '').matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, li]) => text(li));
    assert.ok(capabilities.length >= 1 && capabilities.length <= 3, `${member.name} capabilities`);
    for (const capability of capabilities) assert.ok(member.skills.includes(capability), capability);
    const projects = [...(summary.match(/<ul[^>]*data-member-projects[^>]*>[\s\S]*?<\/ul>/)?.[0] ?? '').matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, li]) => li);
    assert.equal(projects.length, member.projects.length);
    projects.forEach((project, position) => {
      const [name, label, href] = member.projects[position];
      assert.equal(text(project), `${name} ${label}`);
      assert.ok(project.includes(`href="${href}"`), href);
    });
    const button = summary.match(/<button\b[^>]*>[\s\S]*?<\/button>/)?.[0] ?? '';
    assert.equal(text(button), 'Ver perfil');
    assert.match(button, /aria-expanded="false"/);
    assert.match(button, new RegExp(`aria-label="Ver perfil de ${member.name}"`));
    const id = button.match(/aria-controls="([^"]+)"/)?.[1];
    assert.equal(id, `team-profile-${index + 1}`);
    controls.add(id);
    const portfolio = linkTo(summary, 'Portafolio') ?? '';
    assert.ok(portfolio.includes(`href="${member.portfolio}" target="_blank" rel="noopener noreferrer"`), `${member.name} portfolio`);
    const profile = card.match(new RegExp(`<div[^>]*id="${id}"[^>]*>[\\s\\S]*$`))?.[0] ?? '';
    assert.match(profile.match(/<div\b[^>]*>/)[0], /hidden=""/);
    assert.match(profile, new RegExp(`<img[^>]*src="${member.photo}"`), 'full profile retains its portrait');
    const details = text(profile);
    for (const heading of ['Biografía', 'Tecnologías', 'Áreas de aporte', 'Formación', 'Proyectos del portafolio', 'Enlaces externos']) assert.ok(details.includes(heading), `${member.name} ${heading}`);
    for (const value of [...member.skills, ...member.fullProfile]) assert.ok(profile.includes(value) || details.includes(value), `${member.name} ${value}`);
  });
  assert.equal(controls.size, 4);
});

test('S5 capabilities are three dark blocks with descriptions from published experience', async () => {
  const html = await page('/equipo');
  const section = sectionOf(html, 'equipo-capacidades');
  assert.ok(section);
  const blocks = [...section.matchAll(/<article\b[\s\S]*?<\/article>/g)].map(([block]) => block);
  assert.deepEqual(blocks.map(block => text(block.match(/<h3\b[\s\S]*?<\/h3>/)[0])), ['Web y aplicaciones', 'Datos e integraciones', 'Automatización e IA']);
  for (const [index, block] of blocks.entries()) {
    assert.match(block, new RegExp(`data-capability-illustration="${['window', 'database', 'cubes'][index]}"`));
    assert.ok(block.indexOf('<svg') < block.indexOf('<h3'), 'illustration precedes the description');
    assert.match(block, /<svg[^>]*aria-hidden="true"/);
    assert.ok(text(block.match(/<p\b[\s\S]*?<\/p>/)[0]).length > 60);
  }
  const copy = text(section);
  for (const evidence of ['Flutter', 'Unity', 'PostgreSQL', 'Power BI', 'n8n', 'UiPath', 'OpenAI']) assert.ok(copy.includes(evidence), evidence);
});

test('S6 experience shows existing real captures with provenance, never concept artwork', async () => {
  const html = await page('/equipo');
  const section = sectionOf(html, 'equipo-experiencia');
  assert.ok(section);
  const figures = [...section.matchAll(/<figure\b[\s\S]*?<\/figure>/g)].map(([figure]) => figure);
  assert.ok(figures.length >= 3 && figures.length <= 4);
  const expected = [
    ['Radio Navidad', '/images/projects/radio-navidad.webp', 'Proyecto personal del equipo'],
    ['Atherium 3D Game', '/images/projects/atherium.webp', 'Proyecto personal del equipo'],
    ['Dimension Shift', '/images/projects/dimension-shift.webp', 'Proyecto personal del equipo'],
    ['Luhos', '/images/projects/luhos.webp', 'Experiencia laboral'],
  ];
  assert.equal(figures.length, expected.length);
  for (const [index, [name, src, label]] of expected.entries()) {
    const figure = figures[index];
    assert.match(figure, new RegExp(`<img[^>]*src="${src}"`), name);
    assert.match(figure.match(/<img\b[^>]*>/)[0], /alt="[^"]{12,}"/);
    assert.equal(text(figure.match(/<figcaption\b[\s\S]*?<\/figcaption>/)[0]), `${name} ${label}`);
    const image = await get(src);
    assert.match(image.headers.get('content-type') || '', /image\/webp/);
  }
  for (const label of ['Proyecto personal del equipo', 'Experiencia laboral']) assert.ok(text(section).includes(label), label);
  assert.ok(text(section).includes('Los proyectos personales y la experiencia laboral de cada integrante no se presentan como proyectos de TreesSet Developers.'));
  assert.match(linkTo(section, 'Explorar perfiles') ?? '', /href="#equipo"/);
  assert.match(linkTo(section, 'Ver proyectos') ?? '', /href="\/proyectos"/);
  assert.ok(!html.includes('-concept.webp'), 'no conceptual artwork on /equipo');
  assert.ok(!text(section).includes('Interfaces ilustrativas'));
});

test('S7 closing connects to contact and the compact footer retains navigation and contact' , async () => {
  const html = await page('/equipo');
  const closing = sectionOf(html, 'equipo-cierre');
  assert.ok(closing);
  assert.equal(text(closing.match(/<h2\b[\s\S]*?<\/h2>/)[0]), 'Tu próxima idea la construimos contigo');
  assert.match(linkTo(closing, 'Hablemos de tu proyecto') ?? '', /href="\/contacto"/);
  const footers = [...html.matchAll(/<footer\b[\s\S]*?<\/footer>/g)].map(([footer]) => footer);
  assert.equal(footers.length, 1);
  const footer = footers[0];
  for (const value of ['Lo que sigue,', 'data-talk-sphere', '/images/mockup/closing-roots.webp']) assert.ok(!footer.includes(value), value);
  for (const value of ['Política de datos', 'mailto:treessetcorp@gmail.com', 'Código que construye futuro']) assert.ok(footer.includes(value), value);
  for (const href of ['/', '/servicios', '/planes', '/proyectos', '/casos', '/blog', '/nosotros', '/equipo', '/contacto']) assert.ok(footer.includes(`href="${href}"`), href);
});

test('S8 page styles are isolated, keep Home fonts and respect reduced motion and focus', async () => {
  const html = await page('/equipo');
  const urls = [...html.matchAll(/<link\b[^>]*href="([^"]+\.css(?:\?[^"]*)?)"[^>]*>/g)].map(([, url]) => url.replaceAll('&amp;', '&'));
  const css = (await Promise.all(urls.map(page))).find(sheet => sheet.includes('TeamRedesign_'))?.replace(/\s+/g, ' ');
  assert.ok(css, 'page-local TeamRedesign styles are served');
  const own = css.match(/[^{}]*TeamRedesign_[^{}]*\{[^}]*\}/g).join('\n');
  assert.doesNotMatch(own, /font-family:[^;}]*(?<!sans-)serif/i, 'no serif typography');
  assert.doesNotMatch(own, /gold|#d4af37|#ffd700|#c9a227/i, 'no gold accents');
  assert.match(css, /prefers-reduced-motion: ?reduce/);
  assert.match(css, /TeamRedesign_[\w-]+:focus-visible/);
  assert.match(css, /mask-image: ?radial-gradient/);
  assert.match(css, /grid-template-columns: ?repeat\(2, ?minmax\(0, ?1fr\)\)/);
  assert.ok(!html.includes('data-team-stage'), 'previous tree-with-cards stage is replaced');
});
