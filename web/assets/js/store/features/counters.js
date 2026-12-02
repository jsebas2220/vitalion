/**
 * Contadores de carrito y favoritos en el header y la barra inferior.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const setText = (selector, value) => {
    document.querySelectorAll(selector).forEach(element => { element.textContent = value; });
  };

  V.features.counters = {
    update() {
      const cartUnits = Object.values(V.state.cart).reduce((sum, quantity) => sum + quantity, 0);
      setText("[data-cart-count]", cartUnits);
      setText("[data-fav-count]", V.state.favorites.size);
      V.features.tabBadge.update(cartUnits);
    },
  };
})(window.Vitalion);
