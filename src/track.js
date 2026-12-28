/* Medición de anuncios: píxel de Meta y píxel de TikTok.
   El código base de los dos está en index.html. Este archivo solo manda eventos:
   - Vista de página: cada cambio de página.
   - Contacto: clic en cualquier enlace a WhatsApp.
   - Pedido: pedido enviado desde el carrito (con monto) o desde la calculadora.

   Cada red usa sus propios nombres; la tabla de abajo los traduce. */

const TIKTOK_NAMES = {
  Contact: 'Contact',
  LeadCart: 'PlaceAnOrder',
  LeadCalculator: 'SubmitForm',
};

function send(metaEvent, tiktokEvent, params) {
  const p = params || {};
  try {
    if (typeof window.fbq === 'function') window.fbq('track', metaEvent, p);
  } catch {
    /* si un bloqueador quita el píxel, el sitio sigue igual */
  }
  try {
    if (window.ttq && typeof window.ttq.track === 'function') window.ttq.track(tiktokEvent, p);
  } catch {
    /* igual que arriba */
  }
}

export function trackPageView() {
  try { if (typeof window.fbq === 'function') window.fbq('track', 'PageView'); } catch { /* sin píxel */ }
  try { if (window.ttq && typeof window.ttq.page === 'function') window.ttq.page(); } catch { /* sin píxel */ }
}

export function trackContact(source) {
  send('Contact', TIKTOK_NAMES.Contact, { content_name: source || 'WhatsApp' });
}

export function trackCartOrder(total) {
  send('Lead', TIKTOK_NAMES.LeadCart, { content_name: 'Carrito', value: total, currency: 'MXN' });
}

export function trackCalculatorOrder() {
  send('Lead', TIKTOK_NAMES.LeadCalculator, { content_name: 'Calculadora BARF' });
}

// Un solo listener para todos los enlaces a WhatsApp del sitio.
export function initTracking() {
  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
    if (!a) return;
    let text = '';
    try { text = decodeURIComponent(a.href); } catch { text = a.href; }
    if (text.includes('Bolsas recomendadas')) trackCalculatorOrder();
    else trackContact('WhatsApp');
  }, true);
}
