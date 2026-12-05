'use client';
import { useState, type ReactNode } from 'react';
import styles from '@/app/blog/blog.module.css';
const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
type Item = { slug: string; text: string; categories: string[]; card: ReactNode };
export function BlogExplorer({ items, featured }: { items: Item[]; featured: ReactNode }) {
 const [query, setQuery] = useState('');
 const [category, setCategory] = useState('Todos');
 const categories = ['Todos', ...new Set(items.flatMap(i => i.categories))];
 const matches = items.filter(i => (category === 'Todos' || i.categories.includes(category)) && normalize(i.text).includes(normalize(query.trim())));
 const reset = () => { setQuery(''); setCategory('Todos'); };
 const shortcut = (category: string) => { setQuery(''); setCategory(category); document.getElementById('blog-resultados')?.scrollIntoView({ block: 'start', behavior: 'instant' }); };
 return <>
  <form role="search" className={styles.search} onSubmit={e => { e.preventDefault(); document.getElementById('blog-resultados')?.scrollIntoView({ block: 'start', behavior: 'instant' }); }}>
   <label htmlFor="blog-search">Busca una guía para tu negocio</label>
   <div><input id="blog-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="¿Qué quieres mejorar en tu negocio?" /><button type="submit">Buscar</button></div>
  </form>
  <div className={styles.filters} role="group" aria-label="Categorías">{categories.map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}<button type="button" onClick={reset}>Limpiar filtros</button></div>
  {featured}
  <section id="blog-resultados" className={styles.results} aria-labelledby="blog-results-title">
   <h2 id="blog-results-title">Encuentra respuestas para tu próximo paso</h2>
   <p role="status" aria-live="polite" aria-atomic="true">{matches.length} {matches.length === 1 ? 'guía disponible' : 'guías disponibles'}</p>
   <div className={styles.grid} data-blog-grid="">{matches.map(i => <div key={i.slug} data-blog-card={i.slug}>{i.card}</div>)}</div>
   {!matches.length && <div className={styles.empty}><h3>No encontramos guías con esos filtros</h3><p>Prueba otra palabra o vuelve a explorar todas las guías.</p><button type="button" onClick={reset}>Ver todas las guías</button></div>}
  </section>
  <section className={styles.needs}><h2>¿Por dónde quieres empezar?</h2><div>{[['Quiero vender online','Comercio electrónico'],['Quiero mejorar mi web','Páginas web'],['Quiero organizar mi operación','Guías prácticas']].map(([label,c]) => <button type="button" key={label} onClick={() => shortcut(c)}>{label}<span aria-hidden="true"> ↗</span></button>)}</div></section>
 </>;
}
