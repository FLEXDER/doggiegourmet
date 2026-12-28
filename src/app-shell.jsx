import { useState, useEffect, useMemo, useRef, Fragment } from 'react';
import { CartButton } from './cart-button';
import { CartDrawer } from './cart-drawer';
import { CartToast } from './cart-toast';
import { Icon } from './icon';
import { LOCATIONS } from './locations';
import { PRODUCTS } from './data';

// Pasos de "Cómo funciona" (Inicio).
const HOW_STEPS = [
  { title: 'Calcula su porción', text: 'Dinos su peso, edad y actividad. En un minuto sabes cuántos gramos necesita al día.' },
  { title: 'Escríbenos por WhatsApp', text: 'Te confirmamos cantidad, total y día de entrega.' },
  { title: 'Recíbela congelada', text: 'A domicilio o en un punto de venta. Directo a tu congelador.' },
];

// Ingredientes de la BARF Original (los mismos del tríptico y del carrusel "Esto es lo que lleva").
const INGREDIENTS = [
  { id: 'pollo', name: 'Pechuga de pollo', note: 'Proteínas' },
  { id: 'hueso', name: 'Hueso carnoso triturado', note: 'Calcio y fósforo' },
  { id: 'verduras', name: 'Verduras de temporada', note: 'Fibra y vitaminas' },
  { id: 'frutas', name: 'Frutas frescas', note: 'Vitaminas' },
  { id: 'arroz', name: 'Arroz integral', note: 'Energía y fibra' },
  { id: 'avena', name: 'Avena', note: 'Fibra' },
  { id: 'aceites', name: 'Aceites naturales', note: 'Grasas' },
];

function IngredientItem({ g }) {
  return (
    <li className="ingr-item">
      <img className="ingr-pic" src={`assets/home/ing-${g.id}.webp`} alt="" loading="lazy" decoding="async" />
      <div className="ingr-txt">
        <strong>{g.name}</strong>
        <span>{g.note}</span>
      </div>
    </li>
  );
}

// Huella del bloque de paletas: la almohadilla lleva la foto y cada dedo un sabor.
const PAW_FLAVORS = [
  { name: 'Plátano', cx: 15, cy: 44, rx: 11.5, ry: 14.5, rot: -24, bg: '#F9F3EB', fg: '#4A3B10' },
  { name: 'Zanahoria', cx: 36, cy: 22, rx: 12, ry: 16, rot: -8, bg: '#D9742A', fg: '#FFFFFF' },
  { name: 'Pollo', cx: 64, cy: 22, rx: 12, ry: 16, rot: 8, bg: '#4A3B10', fg: '#F9F3EB' },
  { name: 'Hígado', cx: 85, cy: 44, rx: 11.5, ry: 14.5, rot: 24, bg: '#5C7A2F', fg: '#FFFFFF' },
];

// Preguntas frecuentes (Inicio). Las respuestas salen de materiales ya aprobados por la marca.
const FAQS = [
  { q: '¿Qué es la dieta BARF?', a: 'Es alimentación cruda y biológicamente apropiada. La nuestra lleva carne, verduras y suplementos, y llega congelada.' },
  { q: '¿Cuánto le doy?', a: 'Depende de su peso, edad y nivel de actividad. Nuestra calculadora te da los gramos al día y cuántas bolsas necesita al mes.' },
  { q: '¿Cómo lo cambio de croquetas a BARF?', a: 'Poco a poco, en 8 días: 25% de BARF los días 1 y 2, 50% del día 3 al 5, 75% los días 6 y 7, y 100% a partir del día 8.' },
  { q: '¿Cómo se guarda?', a: 'Siempre en el congelador hasta usarla. Ya descongelada, dura máximo 3 días en el refrigerador.' },
  { q: '¿Y si es cachorro?', a: 'Primero platícalo con tu veterinario: está creciendo y sus necesidades son distintas. Con su visto bueno, te ayudamos a calcular la porción.' },
  { q: '¿A dónde entregan?', a: 'En la zona metropolitana de Guadalajara y en Puerto Vallarta. Mándanos tu colonia y te confirmamos.' },
  { q: '¿Tienen alimento para gatos?', a: 'Sí: BARF Gatos, en presentación de 250 g.' },
];

// Total de productos del catálogo: sale de data.js para que no se desactualice.
const PRODUCT_COUNT = Object.values(PRODUCTS).reduce((n, cat) => n + cat.items.length, 0);

// Carga el widget de Instagram (Behold) solo cuando su sección está por verse,
// para que no frene la carga inicial del sitio.
function InstagramFeed() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const load = () => {
      if (document.querySelector('script[data-behold]')) return;
      const sc = document.createElement('script');
      sc.type = 'module';
      sc.src = 'https://w.behold.so/widget.js';
      sc.dataset.behold = '1';
      document.head.appendChild(sc);
    };
    if (!('IntersectionObserver' in window)) { load(); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { load(); io.disconnect(); }
    }, { rootMargin: '600px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="ig-feed-wrap" ref={ref}>
      <behold-widget feed-id="eAdNh8K4mRWl3EgaXtWn"></behold-widget>
    </div>
  );
}

const NAV_ITEMS = [
{ id: 'home', label: 'Inicio' },
{ id: 'products', label: 'Productos' },
{ id: 'about', label: 'Nosotros' },
{ id: 'puntos', label: 'Puntos de venta' },
{ id: 'contact', label: 'Contacto' },
{ id: 'calculator', label: <>Calculadora <span translate="no">BARF</span></>, cta: true }];


export function Nav({ route, setRoute }) {
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // En el Inicio, el menú va transparente sobre la foto hasta que se baja casi una pantalla.
  const [overHero, setOverHero] = useState(route === 'home');
  useEffect(() => {
    if (route !== 'home') { setOverHero(false); return; }
    const check = () => setOverHero(window.scrollY < window.innerHeight - 96);
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, [route]);

  return (
    <>
      <header className={`nav ${route === 'home' ? 'nav--home' : ''} ${overHero && !open ? 'nav--over' : ''}`}>
        <div className="container nav-inner">
          <div className="nav-brand" onClick={() => {setRoute('home');setOpen(false);}}>
            <img src="assets/brand/isotipo.png" alt="Doggie Gourmet" />
            <div>
              <div className="nav-brand-text">Doggie Gourmet</div>
              <div className="nav-brand-sub">Alimento · Estilo de vida</div>
            </div>
          </div>
          <nav className={`nav-links ${open ? 'open' : ''}`}>
            {NAV_ITEMS.map((item) =>
            <button key={item.id}
            className={`nav-link ${item.cta ? 'nav-link-cta' : ''} ${route === item.id ? 'active' : ''}`}
            onClick={() => {setRoute(item.id);setOpen(false);}}>
                {item.label}
              </button>
            )}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CartButton onClick={() => setCartOpen(true)} />
            <button className="nav-mobile-toggle" onClick={() => setOpen(!open)} aria-label="Menú">
              <Icon name={open ? 'x' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </header>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <CartToast suppressed={cartOpen} />
    </>);

}

export const INSTAGRAM_URL = 'https://www.instagram.com/doggie_gourmet?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==';
export const EMAIL = 'doggiegourmetmx@gmail.com';
export const WHATSAPP_URL = 'https://wa.me/523318440265?text=' + encodeURIComponent('Hola, vi su página y quiero información sobre la BARF para mi mascota.');

// Botón flotante de WhatsApp: visible en todo el sitio menos en el reporte de inventario.
export function WhatsAppFab({ route }) {
  if (route === 'inventory') return null;
  return (
    <a className="wa-fab" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp">
      <Icon name="wa" size={26} />
      <span>WhatsApp</span>
    </a>
  );
}

export function Footer({ setRoute }) {
  return (
    <footer className="footer" style={{ backgroundColor: "rgb(92, 122, 47)" }}>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="assets/brand/logo.png" alt="Doggie Gourmet" />
            <p>Alimento crudo premium, paletas congeladas y perfumes para mascotas — formulado por nutriólogos veterinarios para perros y gatos que merecen lo mejor.</p>
          </div>
          <div>
            <h5>Tienda</h5>
            <button className="footer-link" onClick={() => setRoute('products', 'barf')}>Alimento <span translate="no">BARF</span></button>
            <button className="footer-link" onClick={() => setRoute('products', 'paletas')}>Paletas</button>
            <button className="footer-link" onClick={() => setRoute('products', 'perfumes')}>Perfumes</button>
            <button className="footer-link" onClick={() => setRoute('calculator')}>Calculadora <span translate="no">BARF</span></button>
          </div>
          <div>
            <h5>Negocios</h5>
            <button className="footer-link" onClick={() => setRoute('inventory')}>Reportar Inventario</button>
            <button className="footer-link" onClick={() => setRoute('contact')}>Ser Distribuidor</button>
            <button className="footer-link" onClick={() => setRoute('contact')}>Mayoreo</button>
          </div>
          <div>
            <h5>Conecta</h5>
            <button className="footer-link" onClick={() => setRoute('about')}>Nosotros</button>
            <button className="footer-link" onClick={() => setRoute('contact')}>Contacto</button>
            <a className="footer-link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Icon name="instagram" size={14} /> Instagram
            </a>
            <a className="footer-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Icon name="wa" size={14} /> WhatsApp 33 1844 0265
            </a>
            <a className="footer-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
        <div className="footer-bot">
          <span>© {new Date().getFullYear()} Doggie Gourmet · Hecho con cariño en México</span>
          <span className="mono">v 4.2 · <span translate="no">BARF</span> · PALETAS · PERFUME</span>
        </div>
      </div>
    </footer>);

}

/**
 * Hook + componente para carruseles con scroll-snap.
 * Acopla unos dots indicadores al elemento del carrusel y permite
 * scrollear a un slide específico. Solo se renderiza en mobile.
 *
 * Uso:
 *   const ref = useRef(null);
 *   <div ref={ref} className="cat-grid">...</div>
 *   <CarouselDots targetRef={ref} count={3} />
 */
function useIsMobile(breakpoint = 720) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' && window.innerWidth <= breakpoint
  );
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsMobile(window.innerWidth <= breakpoint);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);
  return isMobile;
}

function CarouselDots({ targetRef, count, autoplayMs = 0 }) {
  const isMobile = useIsMobile();
  const [active, setActive] = useState(0);
  const userInteractedRef = useRef(false);
  const interactionTimerRef = useRef(null);

  // Tracking del scroll para actualizar el dot activo
  useEffect(() => {
    if (!isMobile) return;
    const el = targetRef.current;
    if (!el) return;

    const onScroll = () => {
      // Marcar interacción del usuario para pausar autoplay temporal
      userInteractedRef.current = true;
      if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
      interactionTimerRef.current = setTimeout(() => {
        userInteractedRef.current = false;
      }, 2000);

      // Determinar slide activo basado en scroll
      const slideWidth = el.scrollWidth / count;
      const currentIdx = Math.round(el.scrollLeft / slideWidth);
      setActive(Math.min(Math.max(currentIdx, 0), count - 1));
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    };
  }, [isMobile, targetRef, count]);

  // Autoplay opcional
  useEffect(() => {
    if (!isMobile || !autoplayMs) return;
    const interval = setInterval(() => {
      if (userInteractedRef.current) return;
      const el = targetRef.current;
      if (!el) return;
      const next = (active + 1) % count;
      const slideWidth = el.scrollWidth / count;
      el.scrollTo({ left: next * slideWidth, behavior: 'smooth' });
    }, autoplayMs);
    return () => clearInterval(interval);
  }, [isMobile, autoplayMs, active, count, targetRef]);

  const goTo = (idx) => {
    const el = targetRef.current;
    if (!el) return;
    const slideWidth = el.scrollWidth / count;
    el.scrollTo({ left: idx * slideWidth, behavior: 'smooth' });
    userInteractedRef.current = true;
    if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    interactionTimerRef.current = setTimeout(() => {
      userInteractedRef.current = false;
    }, 4000);
  };

  if (!isMobile) return null;

  return (
    <div className="carousel-dots" role="tablist" aria-label="Navegación del carrusel">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          className={`carousel-dot ${i === active ? 'is-active' : ''}`}
          onClick={() => goTo(i)}
          role="tab"
          aria-selected={i === active}
          aria-label={`Ir al elemento ${i + 1}`}
        />
      ))}
    </div>
  );
}

export function HomePage({ setRoute }) {
  const catGridRef = useRef(null);
  const whyGridRef = useRef(null);

  // Ingredientes: líneas finas que unen cada ingrediente con el borde del plato.
  // Se calculan con las posiciones reales para que queden bien a cualquier ancho.
  const ingrRef = useRef(null);
  const [ingrLines, setIngrLines] = useState({ box: null, items: [] });
  useEffect(() => {
    const grid = ingrRef.current;
    if (!grid) return;
    const calc = () => {
      const plateEl = grid.querySelector('.ingr-plate');
      if (!plateEl || window.innerWidth <= 900) { setIngrLines({ box: null, items: [] }); return; }
      const g = grid.getBoundingClientRect();
      const p = plateEl.getBoundingClientRect();
      const cx = p.left + p.width / 2 - g.left;
      const cy = p.top + p.height / 2 - g.top;
      const r = (p.width / 2) * 0.97;
      const items = [...grid.querySelectorAll('.ingr-pic')].map((el) => {
        const b = el.getBoundingClientRect();
        const onLeft = b.left + b.width / 2 < p.left + p.width / 2;
        const x1 = (onLeft ? b.right + 12 : b.left - 12) - g.left;
        const y1 = b.top + b.height / 2 - g.top;
        const a = Math.atan2((y1 - cy) * 0.55, x1 - cx);
        const x2 = cx + Math.cos(a) * r;
        const y2 = cy + Math.sin(a) * r;
        const mx = (x1 + x2) / 2;
        const f = (n) => Math.round(n * 10) / 10;
        return { d: `M${f(x1)} ${f(y1)} C${f(mx)} ${f(y1)} ${f(mx)} ${f(y2)} ${f(x2)} ${f(y2)}`, x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2) };
      });
      setIngrLines({ box: { w: Math.round(g.width), h: Math.round(g.height) }, items });
    };
    calc();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(calc) : null;
    if (ro) ro.observe(grid);
    window.addEventListener('resize', calc);
    return () => { if (ro) ro.disconnect(); window.removeEventListener('resize', calc); };
  }, []);

  // Portada: mientras se hace scroll, la foto se aleja y se oscurece y el texto
  // se desvanece; el resto de la página sube encima como una hoja.
  const heroRef = useRef(null);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight || 1)));
      el.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <section className="hx" ref={heroRef}>
        <picture className="hx-bg">
          <source media="(max-width: 820px)" srcSet="assets/hero/hero-akira.webp" />
          <img src="assets/hero/hero-critico.webp" alt="Akira, un shiba inu, mira su plato de BARF Doggie Gourmet" fetchpriority="high" />
        </picture>
        <div className="hx-shade" />
        <div className="container hx-inner">
          <div className="hx-top">
            <div className="hx-eyebrow">Alimento <span translate="no">BARF</span> · Guadalajara y Puerto Vallarta</div>
            <h1 className="hx-title">El crítico más exigente <em>ya dio su veredicto.</em></h1>
          </div>
          <div className="hx-bot">
            <p className="hx-lead">
              Comida gourmet y natural para tu mascota. Dinos cuánto pesa y te decimos cuánta <span translate="no">BARF</span> necesita; te la llevamos congelada a tu casa.
            </p>
            <div className="hx-cta">
              <button className="btn btn-primary btn-lg" onClick={() => setRoute('calculator')}>
                Calcula su porción <Icon name="calc" />
              </button>
              <button className="btn btn-lg hx-btn-ghost" onClick={() => setRoute('products')}>
                Ver el catálogo <Icon name="arrow" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="home-sheet">

      <div className="strip">
        <div className="strip-inner">
          {Array.from({ length: 4 }).map((_, k) =>
          <div className="strip-set" key={k} aria-hidden={k > 0 ? 'true' : undefined}>
              <span className="strip-item">100% Natural</span>
              <span className="strip-dot" />
              <span className="strip-item">Alimento <em translate="no">BARF</em></span>
              <span className="strip-dot" />
              <span className="strip-item">Paletas Congeladas</span>
              <span className="strip-dot" />
              <span className="strip-item">Perfumes <em>Pet-safe</em></span>
              <span className="strip-dot" />
              <span className="strip-item">Hecho en México</span>
              <span className="strip-dot" />
            </div>
          )}
        </div>
      </div>

      <section className="section ingr-section">
        <div className="container">
          <div className="ingr-head">
            <div className="ingr-seal" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="60" fill="#EEB24B" />
                <g className="ingr-seal-spin">
                  <path id="dg-seal-arc" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" fill="none" />
                  <text><textPath href="#dg-seal-arc" startOffset="0" textLength="270" lengthAdjust="spacing">100% NATURAL · 100% NATURAL · 100% NATURAL ·</textPath></text>
                </g>
                <circle cx="60" cy="60" r="30" fill="none" stroke="#4A3B10" strokeWidth="1" strokeDasharray="1.5 3.5" strokeLinecap="round" />
                <g transform="translate(40 39) scale(.4)" fill="#4A3B10">
                  <path d="M50 42c15 0 31 12 33 28 2 14-8 24-20 24-6 0-8-2-13-2s-7 2-13 2c-12 0-22-10-20-24 2-16 18-28 33-28z" />
                  <ellipse cx="15" cy="44" rx="11.5" ry="14.5" transform="rotate(-24 15 44)" />
                  <ellipse cx="36" cy="22" rx="12" ry="16" transform="rotate(-8 36 22)" />
                  <ellipse cx="64" cy="22" rx="12" ry="16" transform="rotate(8 64 22)" />
                  <ellipse cx="85" cy="44" rx="11.5" ry="14.5" transform="rotate(24 85 44)" />
                </g>
              </svg>
            </div>
            <div className="ingr-burst" aria-hidden="true">
              <svg viewBox="0 0 100 100"><path d="M50.0 0.0 L59.7 7.6 L71.7 5.0 L77.1 16.0 L89.1 18.8 L89.2 31.1 L98.7 38.9 L93.5 50.0 L98.7 61.1 L89.2 68.9 L89.1 81.2 L77.1 84.0 L71.7 95.0 L59.7 92.4 L50.0 100.0 L40.3 92.4 L28.3 95.0 L22.9 84.0 L10.9 81.2 L10.8 68.9 L1.3 61.1 L6.5 50.0 L1.3 38.9 L10.8 31.1 L10.9 18.8 L22.9 16.0 L28.3 5.0 L40.3 7.6Z" /></svg>
              <span><b>0</b>conservadores</span>
            </div>
            <span className="sr-only">100% natural, sin conservadores.</span>
            <h2 className="ingr-word">ingredientes</h2>
            <p className="ingr-sub">Siete ingredientes. <em>Y ya.</em></p>
          </div>
          <div className="ingr-grid" ref={ingrRef}>
            {ingrLines.box ? (
              <svg className="ingr-lines" width={ingrLines.box.w} height={ingrLines.box.h} viewBox={`0 0 ${ingrLines.box.w} ${ingrLines.box.h}`} aria-hidden="true">
                {ingrLines.items.map((l, k) => (
                  <g key={k}>
                    <path d={l.d} />
                    <circle className="from" cx={l.x1} cy={l.y1} r="3" />
                    <circle className="to" cx={l.x2} cy={l.y2} r="5" />
                  </g>
                ))}
              </svg>
            ) : null}
            <ul className="ingr-col ingr-col-l">
              {INGREDIENTS.slice(0, 4).map((g) => <IngredientItem key={g.id} g={g} />)}
            </ul>
            <div className="ingr-plate">
              <img src="assets/home/plato.webp" alt="Plato de BARF Original Doggie Gourmet visto desde arriba" loading="lazy" decoding="async" />
            </div>
            <ul className="ingr-col ingr-col-r">
              {INGREDIENTS.slice(4).map((g) => <IngredientItem key={g.id} g={g} />)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="eat-band">
            <img src="assets/home/comiendo.webp" alt="Akira comiendo su plato de BARF" loading="lazy" decoding="async" />
            <div className="eat-band-text">
              <h2>Plato limpio, <em>todos los días.</em></h2>
              <p>Descongela solo lo que vas a usar, sirve y listo.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="paw-band">
            <div className="paw-band-text">
              <div className="eyebrow" style={{ color: 'var(--brown)' }}>Paletas congeladas</div>
              <h2>Y de postre, <em>paleta.</em></h2>
              <p>De plátano, zanahoria, pollo e hígado. Para los días de calor o para consentirlo porque sí.</p>
              <button className="btn btn-dark btn-lg" onClick={() => setRoute('products', 'paletas')}>
                Ver las paletas <Icon name="arrow" />
              </button>
            </div>
            <div className="paw-art">
              <svg viewBox="-4 -2 108 102" role="img" aria-label="Akira mordiendo una paleta, dentro de una huella con los cuatro sabores">
                <defs>
                  <clipPath id="dg-paw-pad">
                    <path d="M50 42c15 0 31 12 33 28 2 14-8 24-20 24-6 0-8-2-13-2s-7 2-13 2c-12 0-22-10-20-24 2-16 18-28 33-28z" />
                  </clipPath>
                </defs>
                {PAW_FLAVORS.map((f) => (
                  <g key={f.name} transform={`rotate(${f.rot} ${f.cx} ${f.cy})`}>
                    <ellipse cx={f.cx} cy={f.cy} rx={f.rx} ry={f.ry} fill={f.bg} />
                    <text x={f.cx} y={f.cy + 1.3} textAnchor="middle" fill={f.fg}>{f.name}</text>
                  </g>
                ))}
                <image href="assets/home/paleta.webp" x="9" y="4" width="82" height="123" preserveAspectRatio="none" clipPath="url(#dg-paw-pad)" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Tres Líneas · Un Estándar</div>
              <h2 className="h-section" style={{ marginTop: 12 }}>Cada comida, premio y ritual <em>cubierto</em>.</h2>
            </div>
            <button className="section-head-link" onClick={() => setRoute('products')}>
              Ver catálogo completo <Icon name="arrow" size={14} />
            </button>
          </div>

          <div className="cat-grid" ref={catGridRef}>
            <CategoryCard num="01" title="BARF" count={PRODUCTS.barf.items.length} img="assets/products/barf-original-500.webp" onClick={() => setRoute('products', 'barf')} />
            <CategoryCard num="02" title="Paletas" count={PRODUCTS.paletas.items.length} img="assets/products/paleta-platano.webp" onClick={() => setRoute('products', 'paletas')} />
            <CategoryCard num="03" title="Perfumes" count={PRODUCTS.perfumes.items.length} img="assets/products/perfume-woof-girl.webp" onClick={() => setRoute('products', 'perfumes')} />
          </div>
          <CarouselDots targetRef={catGridRef} count={3} autoplayMs={5000} />
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">¿Por qué Doggie Gourmet?</div>
              <h2 className="h-section" style={{ marginTop: 12 }}>La diferencia se nota <em>en el plato</em>.</h2>
            </div>
          </div>
          <div className="why-grid" ref={whyGridRef}>
            <div className="why-cell"><div className="ico"><Icon name="leaf" /></div><h4>Ingredientes íntegros</h4><p>Carnes y verduras de origen único. Sin rellenos, subproductos ni conservadores artificiales.</p></div>
            <div className="why-cell"><div className="ico"><Icon name="shield" /></div><h4>Formulado por veterinarios</h4><p>Cada receta aprobada por nutriólogos veterinarios certificados para alimentación diaria.</p></div>
            <div className="why-cell"><div className="ico"><Icon name="snow" /></div><h4>Cadena fría</h4><p>Congelado al instante y enviado a −18 °C para que llegue tal como lo preparamos.</p></div>
            <div className="why-cell"><div className="ico"><Icon name="sparkle" /></div><h4>Lifestyle Premium</h4><p>Desde la cocina hasta el cuidado personal, con el detalle que marca la diferencia.</p></div>
          </div>
          <CarouselDots targetRef={whyGridRef} count={4} autoplayMs={5000} />
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="banner-inv" style={{ backgroundColor: "rgb(92, 122, 47)" }}>
            <div>
              <div className="eyebrow" style={{ color: 'var(--green-soft)' }}>¿No sabes cuánto darle?</div>
              <h2 style={{ marginTop: 14 }}>Calcula su porción <em>en 1 minuto</em>.</h2>
              <p>Dinos peso, edad y nivel de actividad. Te decimos cuántas bolsas necesita por quincena, por mes y cuál presentación le queda mejor.</p>
              <button className="btn btn-primary btn-lg" onClick={() => setRoute('calculator')}>
                Abrir Calculadora <span translate="no">BARF</span> <Icon name="arrow" />
              </button>
            </div>
            <div className="banner-mock">
              <div className="banner-mock-head">▮ Ejemplo · Perro de 15 kg</div>
              <div className="banner-mock-row"><span>Gramos por día</span><span>450 g</span></div>
              <div className="banner-mock-row"><span>Producto sugerido</span><span>Original 500g</span></div>
              <div className="banner-mock-row"><span>Bolsas / quincena</span><span>14</span></div>
              <div className="banner-mock-row"><span>Bolsas / mes</span><span>27</span></div>
              <div className="banner-mock-row"><span>Entrega a domicilio</span><span>GRATIS</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container faq-wrap">
          <div>
            <div className="eyebrow">Preguntas frecuentes</div>
            <h2 className="h-section" style={{ marginTop: 12 }}>Lo que todos <em>nos preguntan</em>.</h2>
            <p className="lead" style={{ marginTop: 16 }}>¿Tienes otra duda? Escríbenos y te contestamos.</p>
            <a className="btn btn-outline" style={{ marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 8 }} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="wa" size={16} /> Preguntar por WhatsApp
            </a>
          </div>
          <div className="faq-list">
            {FAQS.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}<span className="faq-plus" aria-hidden="true" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="pv-band">
            <div>
              <div className="eyebrow">También en tienda</div>
              <h2 className="h-section" style={{ marginTop: 12 }}>Encuéntranos en <em>{LOCATIONS.length} puntos de venta</em>.</h2>
              <ul className="pv-chips">
                {LOCATIONS.map((l) => <li key={l.id}>{l.name.replace('Hospital Veterinario ', '').replace(' Nieve de Garrafa', '')}</li>)}
              </ul>
            </div>
            <button className="btn btn-primary btn-lg" onClick={() => setRoute('puntos')}>
              Ver puntos de venta <Icon name="pin" />
            </button>
          </div>
        </div>
      </section>

      {/* ============== Instagram feed ============== */}
      <section className="section" style={{ paddingTop: 72, paddingBottom: 96 }}>
        <div className="container">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: 40
          }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-dot" style={{ background: 'var(--green)' }}></span>
              Instagram
            </div>
            <h2 style={{ marginTop: 0, marginBottom: 14 }}>
              Síguenos en <em>@doggie_gourmet</em>
            </h2>
            <p className="lead" style={{ maxWidth: 560, color: 'var(--brown-soft)', marginBottom: 24 }}>
              Consejos, recetas y momentos con nuestros clientes de cuatro patas.
              Sé el primero en enterarte de novedades y promociones.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
            >
              Ver perfil en Instagram <Icon name="arrow" size={16} />
            </a>
          </div>

          {/* Widget de Behold (feed de Instagram) */}
          <InstagramFeed />
        </div>
      </section>

      <section className="section how-section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Cómo funciona</div>
              <h2 className="h-section" style={{ marginTop: 12 }}>De tu mensaje <em>a su plato</em>.</h2>
            </div>
          </div>
          <ol className="how-grid">
            {HOW_STEPS.map((st, i) => (
              <li className="how-step" key={st.title}>
                <span className="how-num" aria-hidden="true">{i + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
          <div className="how-cta">
            <button className="btn btn-primary btn-lg" onClick={() => setRoute('calculator')}>
              Calcula su porción <Icon name="calc" />
            </button>
            <a className="btn btn-ghost btn-lg" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Escríbenos por WhatsApp <Icon name="wa" />
            </a>
          </div>
        </div>
      </section>
      </div>
    </>);
}

function CategoryCard({ num, title, count, img, onClick }) {
  return (
    <div className="cat-card" onClick={onClick}>
      <img src={img} alt={title} loading="lazy" decoding="async" />
      <div className="cat-card-overlay">
        <div className="cat-card-num">{num} / 03</div>
        <div className="cat-card-bottom">
          <div className="cat-card-title">{title}</div>
          <div className="cat-card-meta">
            <div className="cat-card-count">{count} productos</div>
            <div className="cat-card-arrow"><Icon name="arrow" size={16} /></div>
          </div>
        </div>
      </div>
    </div>);

}

