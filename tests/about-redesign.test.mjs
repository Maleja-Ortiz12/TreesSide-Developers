import test from 'node:test';
import assert from 'node:assert/strict';
const base=process.env.TEST_BASE_URL||'http://localhost:3000';
test('S1-S9 Nosotros redesign has ordered truthful content and accessible destinations',async()=>{
 const r=await fetch(base+'/nosotros');assert.equal(r.status,200);
 const html=(await r.text()).replace(/<script[\s\S]*?<\/script>/g,'').replace(/<!-- -->/g,'');
 const text=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
 const ordered=['Somos las raíces','Creamos soluciones digitales para negocios que quieren avanzar. Acordamos contigo objetivos, entregables y etapas','Tecnología creada en Colombia para negocios que quieren avanzar','Ayudamos a restaurantes, comercios y emprendimientos a presentar su oferta, recibir consultas, vender por internet y organizar su operación','Lo que nos mueve','Acercar la tecnología','Soluciones ajustadas a la etapa de cada negocio.','Simplificar el trabajo','Procesos claros y menos tareas repetitivas.','Innovar con propósito','Tecnología útil para necesidades reales.','Desde Colombia, con visión global','Misión','Crear software a medida, útil y accesible para ayudar a los negocios a atraer clientes, organizar su operación y automatizar tareas','Visión','Crecer como estudio de software colombiano y llevar nuestras soluciones a nuevos mercados','Así trabajamos contigo','Descubrimiento','Diseño','Desarrollo','Lanzamiento','El soporte y las mejoras posteriores se acuerdan según el proyecto','La confianza se construye con trabajo que puedes revisar','Cada proyecto identifica su autoría y la participación del equipo','Conozcamos el próximo paso de tu negocio','Cuéntanos qué necesitas y exploremos una solución'];
 let from=0;for(const copy of ordered){const at=text.indexOf(copy,from);assert.ok(at>=from,copy);from=at+copy.length;}
 for(const [label,href] of [['Conocer al equipo','/equipo'],['Ver nuestro trabajo','/proyectos'],['Proyectos revisables','/proyectos'],['La Lupe · Ver desarrollo','/casos/la-lupe'],['Conoce al equipo','/equipo'],['Explora los proyectos','/proyectos'],['Conoce a quienes construyen contigo','/equipo'],['Hablemos de tu proyecto','/contacto']]){
 assert.ok([...html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)].some(([a])=>a.includes('href="'+href+'"')&&a.replace(/<[^>]+>/g,' ').includes(label)),label);}
 assert.equal((html.match(/<h1\b/g)||[]).length,1);assert.equal((html.match(/<footer\b/g)||[]).length,1);
 for(const asset of ['/images/mockup/tree.webp','/images/projects/la-lupe.webp'])assert.ok(html.includes(asset));
 for(const id of ['nosotros-intro','sobre-nosotros','mision-vision','proceso'])assert.ok(html.includes('id="'+id+'"'));
 assert.match(text,/Los proyectos personales y los realizados como empleados de otras empresas no se presentan como contratos de TreesSet Developers/);
 assert.doesNotMatch(text,/clientes internacionales|presencia internacional|clientes satisfechos|garantizado|Nuestro propósito y lo que nos apasiona|Cómo queremos impulsar/);
 assert.ok(!html.includes('/images/team/'));assert.ok(!html.includes('data-about-purpose'));
});
