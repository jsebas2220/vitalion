/**
 * Configuración de la tienda. Cambia aquí los valores de negocio.
 */
window.Vitalion = window.Vitalion || {};

(function (V) {
  "use strict";

  V.config = Object.freeze({
    FREE_SHIPPING_FROM: 150000,
    SHIPPING_COST: 12000,
    PAGE_SIZE: 8,
    DEFAULT_CATEGORY: "capsulas",

    // Cuenta regresiva de ejemplo: termina el 7 de diciembre a las 23:59
    PROMO_ENDS_AT: new Date(2026, 11, 7, 23, 59, 0),
    COUNTDOWN_REFRESH_MS: 30000,

    TOAST_DURATION_MS: 2200,
    SEARCH_RESULTS_LIMIT: 24,

    STORAGE_KEYS: Object.freeze({ cart: "vit-cart", favorites: "vit-favs", view: "vit-view", cartExtras: "vit-cart-extras" }),

    WHATSAPP_URL: V.site.links.whatsapp,
    INSTAGRAM_URL: V.site.links.instagram,
  });
})(window.Vitalion);
