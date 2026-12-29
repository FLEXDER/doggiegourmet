import { Suspense, lazy, useState as uS, useEffect as uE, useRef as uR } from 'react';
import { initTracking, trackPageView } from './track';
import { Footer, HomePage, Nav, WhatsAppFab } from './app-shell';

// Cada página se descarga hasta que se visita: quien entra al Inicio ya no
// baja el código del inventario, la calculadora ni el formulario de contacto.
// Con cada publicación cambian los nombres de los archivos de cada página. Si alguien
// tiene el sitio abierto desde antes y entra a otra página, ese archivo viejo ya no
// existe y la página se quedaba en blanco. Aquí se reintenta y, si sigue faltando,
// se recarga el sitio una sola vez para traer la versión nueva.
const RELOAD_KEY = 'dg-recarga-por-version';
function lazyPage(load) {
  return lazy(() => load()
    .then((m) => { try { sessionStorage.removeItem(RELOAD_KEY); } catch { /* sin almacenamiento */ } return m; })
    .catch((err) => {
      let already = false;
      try { already = sessionStorage.getItem(RELOAD_KEY) === '1'; sessionStorage.setItem(RELOAD_KEY, '1'); } catch { /* sin almacenamiento */ }
      if (!already) { window.location.reload(); return new Promise(() => {}); }
      throw err;
    }));
}

const ProductsPage = lazyPage(() => import('./pages-content').then((m) => ({ default: m.ProductsPage })));
const AboutPage = lazyPage(() => import('./pages-content').then((m) => ({ default: m.AboutPage })));
const PrivacyPage = lazyPage(() => import('./pages-content').then((m) => ({ default: m.PrivacyPage })));
const CalculatorPage = lazyPage(() => import('./page-calculator').then((m) => ({ default: m.CalculatorPage })));
const ContactPage = lazyPage(() => import('./page-contact').then((m) => ({ default: m.ContactPage })));
const InventoryPage = lazyPage(() => import('./pages-inv').then((m) => ({ default: m.InventoryPage })));
const PuntosVentaPage = lazyPage(() => import('./page-puntos').then((m) => ({ default: m.PuntosVentaPage })));

// Título de la pestaña por página (también es lo que se ve al compartir o guardar el enlace).
const TITLES = {
  home: 'Doggie Gourmet — Alimento BARF, paletas y perfumes para tu mascota',
  products: 'Productos — Doggie Gourmet',
  about: 'Nosotros — Doggie Gourmet',
  puntos: 'Puntos de venta — Doggie Gourmet',
  calculator: 'Calculadora BARF — Doggie Gourmet',
  contact: 'Contacto — Doggie Gourmet',
  inventory: 'Reporte de inventario — Doggie Gourmet',
  privacy: 'Aviso de privacidad — Doggie Gourmet',
};

export function App() {
  const [route, setRouteRaw] = uS(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || 'home';
  });

  const setRoute = (r, opt) => {
    if (opt) window.__pendingCat = opt;
    setRouteRaw(r);
    window.location.hash = r;
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  };

  uE(() => {
    const onHash = () => setRouteRaw(window.location.hash.replace('#', '') || 'home');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // La primera vista la cuenta el píxel desde index.html; aquí van los cambios de página.
  const firstView = uR(true);
  uE(() => {
    document.title = TITLES[route] || TITLES.home;
    if (firstView.current) { firstView.current = false; return; }
    trackPageView();
  }, [route]);

  uE(() => { initTracking(); }, []);

  let Page;
  if (route === 'products') Page = <ProductsPage setRoute={setRoute}/>;
  else if (route === 'about') Page = <AboutPage setRoute={setRoute}/>;
  else if (route === 'inventory') Page = <InventoryPage setRoute={setRoute}/>;
  else if (route === 'contact') Page = <ContactPage setRoute={setRoute}/>;
  else if (route === 'calculator') Page = <CalculatorPage setRoute={setRoute}/>;
  else if (route === 'puntos') Page = <PuntosVentaPage setRoute={setRoute}/>;
  else if (route === 'privacy') Page = <PrivacyPage/>;
  else Page = <HomePage setRoute={setRoute}/>;

  return (
    <div className="app">
      <Nav route={route} setRoute={setRoute}/>
      <main style={{flex: 1, minHeight: '60vh'}}>
        <Suspense fallback={<div style={{ minHeight: '100vh' }} aria-busy="true" />}>{Page}</Suspense>
      </main>
      <Footer setRoute={setRoute}/>
      <WhatsAppFab route={route}/>
    </div>
  );
}
