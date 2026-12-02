/**
 * Contador del carrito en la pestaña del navegador:
 * dibuja un globo rojo con la cantidad sobre el favicon (0 si está vacío)
 * y la pone en el título cuando hay productos.
 * El ícono se arma como SVG en el propio código para que funcione también
 * al abrir la página directamente desde el computador (file://).
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const MAX_SHOWN = 9;
  const BADGE_COLOR = "#d4442a";

  // Mismo dibujo que assets/img/favicon.svg
  const FAVICON_SHAPES =
    '<circle cx="32" cy="32" r="32" fill="#1d5e2d"/>' +
    '<path d="M10 16h16v3h-2.6l9.6 24.5L41.8 19H38.6v-3H51v3h-2.6L35.6 51h-3.4L18 19h-8z" fill="#ffffff"/>' +
    '<path d="M50 6c-6 0-9.5 4-9.5 9.5 5.5 0 9.5-3.5 9.5-9.5z" fill="#b9e3b9"/>' +
    '<path d="M41.5 14.5 47 9" stroke="#1d5e2d" stroke-width="1.2" stroke-linecap="round"/>';

  const iconLinks = [...document.querySelectorAll('link[rel="icon"]')];
  const originalTitle = document.title;

  function badgeIcon(count) {
    const label = count > MAX_SHOWN ? `${MAX_SHOWN}+` : String(count);
    const fontSize = label.length > 1 ? 19 : 26;
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${FAVICON_SHAPES}` +
      `<circle cx="45" cy="19" r="18" fill="${BADGE_COLOR}" stroke="#ffffff" stroke-width="3"/>` +
      `<text x="45" y="19" dy=".36em" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${fontSize}" fill="#ffffff">${label}</text></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  /**
   * El globo siempre se ve: en 0 indica que el carrito está vacío.
   * @param {number} count unidades en el carrito
   */
  function update(count) {
    const href = badgeIcon(count);
    iconLinks.forEach(link => {
      link.setAttribute("href", href);
      link.setAttribute("type", "image/svg+xml");
    });
    document.title = count > 0 ? `(${count}) ${originalTitle}` : originalTitle;
  }

  V.features.tabBadge = { update };
})(window.Vitalion);
