import { useMemo as useMemoP, useState as useStateP, useEffect as useEffectP, useRef as useRefP } from 'react';
import { LOCATIONS } from './locations';


function StarRow({ rating }) {
  // Render 5 stars: full / half / empty based on rating value
  const stars = [];
  for (let i = 0; i < 5; i++) {
    const diff = rating - i;
    let fill;
    if (diff >= 1) fill = 1;
    else if (diff >= 0.5) fill = 0.5;
    else fill = 0;
    stars.push(
      <svg key={i} className="puntos-star" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id={`s-${i}-${rating}`}>
            <stop offset={`${fill * 100}%`} stopColor="#1F1F1F"/>
            <stop offset={`${fill * 100}%`} stopColor="rgba(31,31,31,0.18)"/>
          </linearGradient>
        </defs>
        <path
          fill={`url(#s-${i}-${rating})`}
          d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        />
      </svg>
    );
  }
  return <span className="puntos-stars">{stars}</span>;
}

// La foto de cada tienda se pide hasta que la tarjeta está por entrar a la pantalla
// (la primera sí se carga de inmediato). Antes se bajaban las ocho al abrir la página.
function CardPhoto({ loc, eager }) {
  const ref = useRefP(null);
  const [show, setShow] = useStateP(eager || !('IntersectionObserver' in window));
  useEffectP(() => {
    if (show || !ref.current) return undefined;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setShow(true); io.disconnect(); }
    }, { rootMargin: '400px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show]);
  const style = !loc.image
    ? { backgroundImage: "url('assets/brand/isotipo.webp')", backgroundSize: '22%', backgroundColor: '#EAF0DC' }
    : show ? { backgroundImage: `url('${loc.image}')` } : { backgroundColor: '#EAF0DC' };
  return <div ref={ref} className="puntos-card-img" style={style} role="img" aria-label={loc.name} />;
}

function LocationCard({ loc, index }) {
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.address + ', ' + loc.city)}`;
  return (
    <article className={`puntos-card ${loc.featured ? 'is-featured' : ''}`} data-index={index}>
      {loc.featured && <span className="puntos-badge">Catálogo completo</span>}
      <CardPhoto loc={loc} eager={index === 0} />
      <div className="puntos-card-body">
        <div className="puntos-card-cat">{loc.category}</div>
        <h2 className="puntos-card-name">{loc.name}</h2>
        {loc.rating ? (
          <div className="puntos-rating">
            <StarRow rating={loc.rating}/>
            <span className="puntos-rating-num">{loc.rating.toFixed(1)}</span>
            <span className="puntos-rating-count">· {loc.reviews} opiniones</span>
          </div>
        ) : null}
        <p className="puntos-card-blurb">{loc.blurb}</p>
        <div className="puntos-card-meta">
          <div className="puntos-meta-row">
            <span className="puntos-meta-label">Disponibilidad</span>
            <span className="puntos-meta-value">{loc.inventory}</span>
          </div>
          <div className="puntos-meta-row">
            <span className="puntos-meta-label">Dirección</span>
            <span className="puntos-meta-value">
              {loc.addressLine ? <em className="puntos-meta-em">{loc.addressLine} · </em> : null}
              {loc.address}
              <br/>
              {loc.city}
            </span>
          </div>
          {loc.phone ? (
            <div className="puntos-meta-row">
              <span className="puntos-meta-label">Teléfono</span>
              <a className="puntos-meta-value puntos-phone" href={`tel:+${loc.phoneIntl}`}>{loc.phone}</a>
            </div>
          ) : null}
        </div>
        <div className="puntos-actions">
          <a className="puntos-btn puntos-btn-primary" href={directions} target="_blank" rel="noopener noreferrer">
            Cómo llegar
          </a>
          <a className="puntos-btn puntos-btn-secondary" href={loc.maps} target="_blank" rel="noopener noreferrer">
            Ver en Google Maps
          </a>
        </div>
      </div>
    </article>
  );
}

export function PuntosVentaPage({ setRoute }) {
  const stats = useMemoP(() => ({
    locations: LOCATIONS.length,
    cities: new Set(LOCATIONS.map(l => l.city.split(',')[0].trim())).size,
  }), []);

  // Tracking del slide activo para los dots del carrusel mobile.
  // Usa IntersectionObserver sobre el grid container; el card que ocupa
  // más del 60% del viewport horizontal se considera activo.
  const gridRef = useRefP(null);
  const [activeIdx, setActiveIdx] = useStateP(0);

  useEffectP(() => {
    const grid = gridRef.current;
    if (!grid) return;
    // Solo activamos el observer en mobile (los dots solo se muestran <720px).
    // En desktop el grid es estático y no aplica.
    if (window.matchMedia('(min-width: 721px)').matches) return;

    const cards = grid.querySelectorAll('.puntos-card');
    if (!cards.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          const idx = parseInt(entry.target.dataset.index, 10);
          if (!isNaN(idx)) setActiveIdx(idx);
        }
      });
    }, {
      root: grid,
      threshold: [0.6]
    });

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="puntos-page">
      {/* Hero */}
      <section className="puntos-hero">
        <div className="container">
          <div className="puntos-hero-inner">
            <div className="puntos-eyebrow">
              <span className="puntos-eyebrow-dot"/>
              Puntos de venta
            </div>
            <h1 className="puntos-h1">
              Encuéntranos <em>cerca de ti.</em>
            </h1>
            <p className="puntos-lede">
              Nuestros productos están disponibles en espacios seleccionados — lugares donde la calidad,
              el cuidado y la atención al detalle ya son parte de la conversación.
            </p>
            <div className="puntos-hero-stats">
              <div className="puntos-stat">
                <div className="puntos-stat-num">{stats.locations}</div>
                <div className="puntos-stat-lbl">Puntos de venta</div>
              </div>
              <div className="puntos-stat">
                <div className="puntos-stat-num">{stats.cities}</div>
                <div className="puntos-stat-lbl">{stats.cities === 1 ? 'Ciudad' : 'Ciudades'}</div>
              </div>
              <div className="puntos-stat">
                <div className="puntos-stat-num">100%</div>
                <div className="puntos-stat-lbl">Productos naturales</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cards grid + dots */}
      <section className="puntos-grid-section">
        <div className="container">
          <div className="puntos-grid" ref={gridRef}>
            {LOCATIONS.map((loc, idx) => <LocationCard key={loc.id} loc={loc} index={idx}/>)}
          </div>
          <div className="puntos-dots" role="tablist" aria-label="Indicador de slide">
            {LOCATIONS.map((_, idx) => (
              <span
                key={idx}
                className={`puntos-dot ${idx === activeIdx ? 'active' : ''}`}
                role="tab"
                aria-selected={idx === activeIdx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Closing band */}
      <section className="puntos-closing-light">
        <div className="container">
          <div className="puntos-closing-light-inner">
            <p className="puntos-closing-light-text">
              Estamos presentes en espacios que comparten <em>nuestra forma de entender la calidad.</em>
            </p>
            <button className="puntos-closing-light-cta" onClick={() => setRoute('contact')}>
              ¿Quieres ser punto de venta? <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

