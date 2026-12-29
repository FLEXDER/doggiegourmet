import React, { useState as useState2, useMemo as useMemo2 } from 'react';
import { CATEGORY_ORDER, PRODUCTS } from './data';
import { Icon } from './icon';
import { addToCart, cartStore } from './cart-store';

/* Helper: envuelve cualquier ocurrencia de "BARF" en un texto con
   <span translate="no"> para evitar que Chrome lo traduzca a "Vómito". */
function protectBarf(text) {
  if (!text || typeof text !== 'string' || text.indexOf('BARF') === -1) return text;
  const parts = text.split(/(BARF)/g);
  return parts.map((part, i) =>
    part === 'BARF' ? <span key={i} translate="no">BARF</span> : part
  );
}

export function ProductsPage({ setRoute }) {
  const [active, setActive] = useState2('all');
  const cats = CATEGORY_ORDER;

  const labels = { barf: 'BARF', paletas: 'Paletas', snacks: 'Snacks', perfumes: 'Perfumes' };

  React.useEffect(() => {
    const pending = window.__pendingCat;
    if (pending && cats.includes(pending)) {
      setActive(pending);
      window.__pendingCat = null;
      // scroll after layout
      setTimeout(() => {
        const el = document.getElementById(`cat-${pending}`);
        if (el) {
          const navOffset = 88;
          const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 120);
    }
  }, []);

  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="page-head-grid">
            <div>
              <div className="eyebrow">Catálogo · {cats.reduce((n, id) => n + PRODUCTS[id].items.filter((i) => !i.soon).length, 0)} SKUs</div>
              <h1 className="h-display" style={{ fontSize: 'clamp(36px, 5vw, 64px)', marginTop: 12 }}>
                Productos gourmet <em>buenos chicos</em>.
              </h1>
            </div>
            <p className="lead">Tenemos diferentes productos pensados y diseñados en los diferentes tipos de mascota y necesidades de cada una de ellas. Desde su comida, su snack y hasta el perfume para antes de que llegue visita.

            </p>
          </div>
          <div className="cat-tabs">
            <button className={`cat-tab ${active === 'all' ? 'active' : ''}`} onClick={() => setActive('all')}>
              Todo <span className="cat-tab-count">{cats.reduce((n, id) => n + PRODUCTS[id].items.filter((i) => !i.soon).length, 0)}</span>
            </button>
            {cats.map((id) =>
            <button key={id} className={`cat-tab ${active === id ? 'active' : ''}`} onClick={() => setActive(id)}>
                <span translate="no">{labels[id]}</span> <span className="cat-tab-count">{PRODUCTS[id].items.filter((i) => !i.soon).length}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        {cats.filter((id) => active === 'all' || active === id).map((id, idx) => {
          const cat = PRODUCTS[id];
          return (
            <section key={id} id={`cat-${id}`} className="cat-section" style={{ scrollMarginTop: 88 }}>
              <div className="cat-section-head">
                <div>
                  <div className="num">0{idx + 1} · <span translate="no">{labels[id].toUpperCase()}</span></div>
                  <h2>{
                    id === 'barf' ? <>Alimento <em translate="no">BARF</em></> :
                    id === 'paletas' ? <>Paletas <em>Congeladas</em></> :
                    id === 'snacks' ? <>Snacks <em>Congelados</em></> :
                    <>Perfumes <em>para Mascotas</em></>
                  }</h2>
                </div>
                <p>{cat.title}.<br />{cat.desc}</p>
              </div>
              <div className="product-grid">
                {cat.items.map((p) => <ProductCard key={p.id} p={p} category={id} />)}
              </div>
            </section>);

        })}
      </div>

      <section className="section">
        <div className="container">
          <div className="calc-band">
            <div className="calc-band-text">
              <div className="eyebrow">¿No sabes cuánto pedir?</div>
              <h2 className="h-band">Calcula su porción <em>en 1 minuto.</em></h2>
              <p>Dinos su peso, edad y nivel de actividad. Te decimos cuántos gramos necesita al día y cuántas bolsas pedir.</p>
              <button className="btn btn-lg calc-band-btn" onClick={() => setRoute('calculator')}>
                Abrir calculadora <span translate="no">BARF</span> <Icon name="arrow" />
              </button>
            </div>
            <div className="calc-band-fig" aria-label="Ejemplo: un perro adulto de 15 kg come 450 gramos al día">
              <div className="calc-band-tag">Ejemplo · perro adulto de 15 kg</div>
              <div className="calc-band-num">450<small>g</small></div>
              <div className="calc-band-cap">al día</div>
            </div>
          </div>
        </div>
      </section>
    </>);

}

function ProductCard({ p, category }) {
  const imgClass = category === 'perfumes' ? 'product-img tall' : (category === 'paletas' || category === 'snacks') ? 'product-img paleta' : 'product-img';
  const tagClass = p.soon ? 'product-tag soon' : category === 'barf' ? 'product-tag green' : 'product-tag';

  // Cantidad actual en el carrito (se mantiene sincronizada vía evento global 'cart-changed')
  const [cartQty, setCartQty] = React.useState(0);
  React.useEffect(() => {
    const update = () => {
      const items = cartStore ? cartStore.getItems() : [];
      const found = items.find((it) => it.id === p.id);
      setCartQty(found ? found.quantity : 0);
    };
    update();
    window.addEventListener('cart-changed', update);
    return () => window.removeEventListener('cart-changed', update);
  }, [p.id]);

  const handleAdd = (e) => {
    e.stopPropagation();
    if (addToCart) addToCart(p);
  };
  const handleInc = (e) => {
    e.stopPropagation();
    if (cartStore) cartStore.increment(p.id);
  };
  const handleDec = (e) => {
    e.stopPropagation();
    if (cartStore) cartStore.decrement(p.id);
  };

  return (
    <article className={`product-card${p.soon ? ' product-card--soon' : ''}`}>
      <div className={imgClass}>
        <span className={tagClass}>{p.tag}</span>
        <img src={p.img} alt={`${p.name} · ${p.size}`} loading="lazy" decoding="async" />
      </div>
      <div className="product-body">
        <div className="product-name">{p.name}</div>
        <p className="product-desc">{protectBarf(p.desc)}</p>
        <div className="product-foot">
          <span className="product-size">{p.size}</span>
          {p.price &&
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: 22,
              fontWeight: 600,
              color: 'var(--green-dark)',
              letterSpacing: '-0.02em'
            }}>
              ${p.price} <span style={{ fontSize: 11, color: 'var(--brown-soft)', fontWeight: 500 }}>MXN</span>
            </span>
          }
        </div>
        {p.soon ?
          <a className="product-soon" target="_blank" rel="noopener noreferrer"
            href={`https://wa.me/523318440265?text=${encodeURIComponent(`Hola, quiero que me avisen cuando salga el BARF de ${p.name}.`)}`}>
            <Icon name="wa" size={14} /> <span>Avísame<span className="product-add-long"> cuando salga</span></span>
          </a> :
        cartQty === 0 ?
          <button className="product-add"
            onClick={handleAdd}
            style={{
              marginTop: 14,
              width: '100%',
              background: 'var(--green)',
              color: 'white',
              border: 'none',
              padding: '11px 18px',
              borderRadius: 100,
              fontFamily: 'inherit',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              transition: 'all 0.15s ease',
              letterSpacing: '0.01em'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--green-dark)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--green)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
            <Icon name="cart" size={14} /> <span>Agregar<span className="product-add-long"> al carrito</span></span>
          </button> :

          <div style={{
            marginTop: 14,
            width: '100%',
            background: 'var(--green)',
            color: 'white',
            borderRadius: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '4px',
            transition: 'all 0.15s ease'
          }}>
            <button
              onClick={handleDec}
              aria-label="Quitar uno"
              style={{
                background: 'rgba(255,255,255,0.18)',
                border: 'none',
                width: 36,
                height: 36,
                borderRadius: 100,
                color: 'white',
                fontSize: 18,
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; }}>
              −
            </button>
            <div style={{
              flex: 1,
              textAlign: 'center',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.02em'
            }}>
              {cartQty} en el carrito
            </div>
            <button
              onClick={handleInc}
              aria-label="Agregar uno"
              style={{
                background: 'rgba(255,255,255,0.18)',
                border: 'none',
                width: 36,
                height: 36,
                borderRadius: 100,
                color: 'white',
                fontSize: 18,
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; }}>
              +
            </button>
          </div>
        }
      </div>
    </article>);

}

export function AboutPage({ setRoute }) {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="page-head-grid">
            <div>
              <div className="eyebrow">Nosotros</div>
              <h1 className="h-display" style={{ fontSize: 'clamp(36px, 5vw, 64px)', marginTop: 12 }}>
                Comida real <em>para quienes más quieres</em>.
              </h1>
            </div>
            <p className="lead">Doggie Gourmet nació en una pequeña cocina en Guadalajara en 2022. Todo empezó con una decisión: alimentar mejor a quienes más queremos.

            </p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="about-hero">
          <div>
            <div className="eyebrow">Nuestra promesa</div>
            <h2 className="h-section" style={{ marginTop: 12 }}>Comida <em>que reconoces</em>. Cariño <em>que merecen</em>.</h2>
            <p className="lead" style={{ marginTop: 20 }}>Cada receta se diseña junto a nutriólogos veterinarios, se prepara en lotes pequeños y se congela el mismo día. Sin conservadores. Solo ingredientes reales en las proporciones correctas.

            </p>
            <p className="lead" style={{ marginTop: 14 }}>
              La llevamos a domicilio y también la encuentras en veterinarias y puntos de venta seleccionados, porque queremos que la comida sea recomendada, no solo comprada.
            </p>
          </div>
          <div
            className="about-img-block about-img-photo"
            role="img"
            aria-label="Akira comiendo su plato de BARF Doggie Gourmet"
            style={{
              backgroundImage: "url('assets/home/comiendo.webp')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundColor: 'transparent'
            }}>
          </div>
        </div>
      </div>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Valores</div>
              <h2 className="h-section" style={{ marginTop: 12 }}>Tres cosas, <em>no negociables</em>.</h2>
            </div>
          </div>
          <div className="about-values">
            <div className="about-value">
              <div className="num">01</div>
              <h3>Ingredientes <em>reales, siempre</em></h3>
              <p>Si el ingrediente no nos lo comeríamos nosotros, no entra. Carnes de origen único. Verduras reales. Cero subproductos.</p>
            </div>
            <div className="about-value">
              <div className="num">02</div>
              <h3>Lento, <em>a mano</em></h3>
              <p>Lotes pequeños, todos los días. Congelamos en horas para que abras lo mismo que preparamos.</p>
            </div>
            <div className="about-value">
              <div className="num">03</div>
              <h3>Honesto, <em>sin excepciones</em>.</h3>
              <p>Si un lote sale corto, te avisamos. Si una receta cambia, te decimos. La salud de tu mascota se toma en serio.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Proceso</div>
              <h2 className="h-section" style={{ marginTop: 12 }}>De la <em>cocina</em> al plato.</h2>
            </div>
          </div>
          <div className="about-process">
            <div className="process-step">
              <div className="step">01</div>
              <h3 className="process-h">Origen</h3>
              <p>Carnes y verduras locales, entregadas a diario por proveedores que conocemos por nombre.</p>
            </div>
            <div className="process-step">
              <div className="step">02</div>
              <h3 className="process-h">Formulación</h3>
              <p>Recetas balanceadas por nutriólogos veterinarios según etapa de vida y tamaño.</p>
            </div>
            <div className="process-step">
              <div className="step">03</div>
              <h3 className="process-h">Porcionado</h3>
              <p>Porcionado a mano la misma mañana en empaques resellables grado alimenticio.</p>
            </div>
            <div className="process-step">
              <div className="step">04</div>
              <h3 className="process-h">Congelado y envío</h3>
              <p>Congelado al instante y entregado en hieleras especializadas, en tu casa o en nuestros puntos de venta.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="banner-inv" style={{ backgroundColor: "rgb(92, 122, 47)" }}>
            <div>
              <div className="eyebrow" style={{ color: 'var(--green-soft)' }}>Vende nuestra línea</div>
              <h2 style={{ marginTop: 14 }}>Sé un <em>punto de venta</em>.</h2>
              <p>Trabajamos con veterinarias, pet shops y distribuidores que se preocupan por lo que recomiendan. Cuéntanos sobre tu negocio y te respondemos en 48 horas.</p>
              <button className="btn btn-primary btn-lg" onClick={() => setRoute('contact')}>
                Contáctanos <Icon name="arrow" />
              </button>
            </div>
            <div className="banner-mock">
              <div className="banner-mock-head"><Icon name="store" size={16} /> Programa de distribuidores</div>
              <div className="banner-mock-row"><span>Margen mayorista</span><span>hasta 38%</span></div>
              <div className="banner-mock-row"><span>Pedido mínimo</span><span>20 unidades</span></div>
              <div className="banner-mock-row"><span>Frecuencia de resurtido</span><span>semanal</span></div>
              <div className="banner-mock-row"><span>Kit de marketing</span><span>incluido</span></div>
              <div className="banner-mock-row"><span>Respuesta a tu solicitud</span><span>48 h</span></div>
            </div>
          </div>
        </div>
      </section>
    </>);

}



// Aviso de privacidad. Borrador: debe revisarlo un abogado antes de darlo por definitivo.
const PRIVACY = [
  { t: 'Quién es responsable de tus datos', d: ['Doggie Gourmet, con domicilio en Guadalajara, Jalisco, México, es responsable del uso y la protección de los datos personales que nos compartes en este sitio.'] },
  { t: 'Qué datos recabamos', d: [
    'Los que tú nos das: nombre, correo, teléfono, nombre de tu negocio y el mensaje que escribes en el formulario de contacto.',
    'Los de tu pedido: productos, cantidades y total, cuando usas el carrito.',
    'Los de tu mascota: especie, peso, raza, edad y nivel de actividad, cuando usas la calculadora. El nombre y la foto son opcionales y solo se usan para armar tu PDF.',
    'No pedimos datos bancarios ni datos personales sensibles en este sitio.' ] },
  { t: 'Para qué los usamos', d: [
    'Responder tus mensajes, confirmar y entregar tus pedidos, y darte la recomendación de porción.',
    'De forma secundaria, medir cómo se usa el sitio y mostrarte publicidad de Doggie Gourmet. Si no quieres que usemos tus datos para esto, escríbenos al correo de abajo.' ] },
  { t: 'Cookies y tecnologías de medición', d: [
    'El sitio usa el píxel de Meta y el píxel de TikTok para medir visitas y acciones como abrir WhatsApp o iniciar un pedido. Tu carrito se guarda en tu propio navegador.',
    'Puedes desactivar las cookies desde la configuración de tu navegador y ajustar la publicidad personalizada en tus cuentas de Meta y TikTok.' ] },
  { t: 'Con quién los compartimos', d: ['Con los proveedores que nos ayudan a operar el sitio y la comunicación (alojamiento y base de datos, correo, WhatsApp, Meta y TikTok). No vendemos tus datos.'] },
  { t: 'Tus derechos', d: ['Puedes pedir acceso a tus datos, corregirlos, cancelarlos u oponerte a su uso (derechos ARCO), y revocar tu consentimiento. Escríbenos a doggiegourmetmx@gmail.com con tu nombre y tu solicitud; te respondemos en un máximo de 20 días hábiles.'] },
  { t: 'Cambios a este aviso', d: ['Si este aviso cambia, publicaremos la versión nueva en esta misma página.'] },
];

export function PrivacyPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="eyebrow">Legal</div>
          <h1 className="h-display" style={{ marginTop: 12 }}>Aviso de <em>privacidad</em>.</h1>
          <p className="lead" style={{ marginTop: 16 }}>Última actualización: 28 de diciembre de 2026.</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <ol className="why2-list legal-list">
            {PRIVACY.map((s, k) => (
              <li key={s.t}>
                <span className="why2-num">{String(k + 1).padStart(2, '0')}</span>
                <div>
                  <h2>{s.t}</h2>
                  {s.d.map((t) => <p key={t}>{t}</p>)}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
