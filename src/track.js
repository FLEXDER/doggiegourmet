/* Medición de anuncios (píxel de Meta; aquí mismo se sumará el de TikTok).
   El código base del píxel está en index.html. Este archivo solo manda eventos:
   - PageView: cada cambio de página.
   - Contact: clic en cualquier enlace a WhatsApp.
   - Lead: pedido enviado desde el carrito o desde la calculadora. */

export function track(event, params) {
  try {
    if (typeof window.fbq === 'function') window.fbq('track', event, params || {});
  } catch {
    /* si un bloqueador de anuncios quita el píxel, el sitio sigue igual */
  }
}

export function trackPageView() {
  track('PageView');
}

// Un solo listener para todos los enlaces a WhatsApp del sitio.
export function initTracking() {
  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
    if (!a) return;
    let text = '';
    try { text = decodeURIComponent(a.href); } catch { text = a.href; }
    if (text.includes('Bolsas recomendadas')) track('Lead', { content_name: 'Calculadora BARF' });
    else track('Contact', { content_name: 'WhatsApp' });
  }, true);
}
