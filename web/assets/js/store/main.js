/**
 * Punto de entrada de la tienda: conecta los clics globales e inicia cada sección.
 * Debe cargarse al final, después de todos los demás scripts de la tienda.
 */
(function (V) {
  "use strict";

  const ACTION_SELECTOR = "[data-add],[data-fav],[data-open],[data-cat],[data-close]";

  // Un solo listener para los botones que se generan dinámicamente
  function handleGlobalClick(event) {
    const target = event.target.closest(ACTION_SELECTOR);
    if (!target) return;
    const { dataset } = target;

    if (dataset.add) {
      V.features.cart.add(Number(dataset.add));
    } else if (dataset.fav) {
      V.features.favorites.toggle(Number(dataset.fav));
    } else if (dataset.open) {
      V.features.productModal.open(Number(dataset.open));
    } else if (dataset.cat) {
      event.preventDefault();
      V.ui.panels.closeAll();
      V.features.shop.selectCategory(dataset.cat, true);
    } else if (target.hasAttribute("data-close")) {
      V.ui.panels.closeAll();
    }
  }

  document.addEventListener("click", handleGlobalClick);

  V.ui.panels.init();
  V.features.navigation.init();
  V.features.showcase.init();
  V.features.heroSlider.init();
  V.features.countdown.init();
  V.features.shop.init();
  V.features.paymentInfo.init();
  V.features.search.init();
  V.features.productModal.init();
  V.features.favorites.init();
  V.features.cart.init();
  V.features.router.init();

  V.features.shop.render();
  V.features.cart.render();
  V.features.router.route();
})(window.Vitalion);
