import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Boxes, CreditCard, ShoppingCart, Smartphone, Package, Users, Layers } from 'lucide-react';
import type { ServiceCategory } from '@/data/serviceCategories/types';
import { enquiryHref, whatsAppMessageUrl } from '@/lib/enquiry';
import styles from './EcommerceLayout.module.css';

const journey = [
  ['Descubrir', 'Tus productos, bien presentados y fáciles de explorar.'],
  ['Elegir y comprar', 'Selecciona variantes, agrega al carrito y completa tu pedido.'],
  ['Gestionar', 'Revisa y administra tus pedidos de forma práctica.'],
];
const steps = [
  ['Descubrimos', 'Conocemos tu negocio, tus productos y la forma en que quieres vender.'],
  ['Definimos', 'Establecemos el alcance, las funcionalidades y los detalles de tu tienda.'],
  ['Diseñamos y desarrollamos', 'Creamos una tienda a la medida de tus necesidades.'],
  ['Lanzamos', 'Ponemos en marcha la tienda y acompañamos la entrega según el alcance definido.'],
];
function Illustration({ admin = false, priority = false }: { admin?: boolean; priority?: boolean }) {
  return <figure className={styles.visual}>
    <Image src={`/images/services/ecommerce-${admin ? 'admin' : 'store'}.webp`} alt={admin ? 'Ejemplo de panel para productos, pedidos e inventario' : 'Ejemplo de tienda Nórdica en computador y celular'} width={1536} height={1024} priority={priority} sizes="(max-width: 800px) 100vw, 55vw" />
    <figcaption>Ejemplo ilustrativo</figcaption>
  </figure>;
}

export function EcommerceLayout({ category }: { category: ServiceCategory }) {
  const contact = enquiryHref({ servicio: category.slug });
  const faq = category.faq;
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq?.items.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };
  return <div className={styles.root}>
    <header className={`${styles.dark} ${styles.hero}`}>
      <div className={styles.inner}>
        <nav aria-label="Ruta de navegación" className={styles.crumbs}><Link href="/">Inicio</Link><span>/</span><Link href="/servicios">Servicios</Link><span>/</span><span aria-current="page">E-commerce</span></nav>
        <div className={styles.split}>
          <div><p className={styles.kicker}>TIENDAS VIRTUALES</p><h1>Dale a tus productos <span>una tienda a su altura.</span></h1>
            <p className={styles.lead}>Una experiencia de compra clara para tus clientes y herramientas para gestionar tu catálogo y pedidos.</p>
            <div className={styles.actions}><Link className={styles.primary} href={contact}>Cotizar mi tienda virtual <ArrowRight size={18} aria-hidden="true" /></Link><a className={styles.secondary} href="#funcionalidades">Explorar funcionalidades</a></div>
            <ul className={styles.chips}>{[[Smartphone, 'Compra desde el celular'], [Layers, 'Catálogo administrable'], [ShoppingCart, 'Pedidos organizados']].map(([Icon, label]) => { const Glyph = Icon as typeof Smartphone; return <li key={String(label)}><Glyph size={22} aria-hidden="true" />{String(label)}</li>; })}</ul>
          </div><Illustration priority />
        </div>
      </div>
    </header>
    <section className={styles.cream} aria-labelledby="journey-title"><div className={styles.inner}>
      <h2 id="journey-title">Una experiencia completa, desde el producto hasta el pedido.</h2>
      <ol className={styles.three}>{journey.map(([title, text], i) => <li className={styles.card} key={title}><h3><span className={styles.number}>0{i + 1}</span>{title}</h3><p>{text}</p><Illustration admin={i === 2} /></li>)}</ol>
    </div></section>
    <section className={styles.dark} aria-labelledby="operation-title"><div className={`${styles.inner} ${styles.operation}`}>
      <div><h2 id="operation-title">Tu tienda por fuera. Tu operación por dentro.</h2><p>Un panel administrativo para gestionar tu catálogo, tus pedidos y tus existencias.</p><p className={styles.note}>Las capacidades se definen de acuerdo con el alcance de tu proyecto.</p></div>
      <Illustration admin />
      <ul className={styles.adminItems}>{['Actualiza tus productos', 'Revisa tus pedidos', 'Organiza tus existencias'].map((title, i) => <li key={title}><Boxes aria-hidden="true" /><div><h3>{title}</h3><p>{['Organiza fotos, precios y opciones de tus productos.', 'Consulta los pedidos recibidos y su estado.', 'Gestiona la disponibilidad según el alcance acordado.'][i]}</p></div></li>)}</ul>
    </div></section>
    <section id="funcionalidades" className={styles.cream} aria-labelledby="features-title"><div className={styles.inner}>
      <h2 id="features-title">Construimos lo que necesita tu forma de vender.</h2>
      <ul className={styles.features}>{category.scopeFeatures?.items.map((text, i) => { const Icon = [Layers, Package, ShoppingCart, CreditCard, Package, Boxes, Users][i] ?? Boxes; const [title, ...body] = text.split(':'); return <li className={styles.card} key={text}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{body.join(':').trim()}</p></div></li>; })}</ul>
      <p className={styles.center}>Las funcionalidades, integraciones y costos externos se definen en la propuesta.</p>
    </div></section>
    <section data-plans-link="" className={styles.mint} aria-labelledby="options-title"><div className={`${styles.inner} ${styles.options}`}><h2 id="options-title">¿Catálogo o tienda con pagos?</h2><p>Mostrar productos y recibir consultas</p><p>Vender con carrito y pago online</p><Link className={styles.primary} href="/planes">Ver planes y alcances <ArrowRight size={18} aria-hidden="true" /></Link></div></section>
    <section className={styles.dark} aria-labelledby="process-title"><div className={styles.inner}><h2 id="process-title">Así construimos tu tienda.</h2><ol className={styles.four}>{steps.map(([title, text], i) => <li key={title}><span className={styles.number}>0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></div></section>
    {faq && <section className={styles.cream} aria-labelledby="faq-title"><div className={`${styles.inner} ${styles.faq}`}><h2 id="faq-title">Resolvamos tus dudas antes de empezar.</h2><div>{faq.items.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /></div></section>}
    <section className={styles.dark} aria-labelledby="quote-title"><div className={`${styles.inner} ${styles.closing}`}><h2 id="quote-title">Construyamos la tienda que necesita tu marca.</h2><p>Cuéntanos qué vendes, cuántos productos tienes y dónde quieres vender.</p><div className={styles.actions}><Link className={styles.primary} href={contact}>Quiero cotizar mi tienda <ArrowRight size={18} aria-hidden="true" /></Link><a className={styles.secondary} href={whatsAppMessageUrl(category.cta.whatsapp ?? 'Hola, quiero cotizar una tienda virtual.')}>WhatsApp</a></div></div></section>
  </div>;
}
