/**
 * Punto de entrada de carrito.html: la página completa del carrito.
 * Usa el mismo módulo del carrito lateral de la tienda.
 */
(function (V) {
  "use strict";

  V.features.cart.init();
  V.features.cart.render();

  // Si el carrito cambia en otra pestaña (por ejemplo, la tienda), se actualiza aquí
  window.addEventListener("storage", event => {
    if (event.key === V.config.STORAGE_KEYS.cart) location.reload();
  });
})(window.Vitalion);
