/**
 * Enlaces desde el sitio informativo: tienda.html#cat-capsulas abre esa categoría.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const CATEGORY_HASH = /^#cat-([a-z]+)$/;

  function route() {
    const match = location.hash.match(CATEGORY_HASH);
    if (match && V.products.isLiveCategory(match[1])) {
      V.features.shop.selectCategory(match[1], true);
    }
  }

  V.features.router = {
    init() {
      window.addEventListener("hashchange", route);
    },
    route,
  };
})(window.Vitalion);
