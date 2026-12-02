/**
 * Favoritos: marcar/desmarcar productos y panel de favoritos.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { byId, formatPrice } = V.utils;
  const { favorites } = V.state;

  function render() {
    const products = [...favorites].map(V.products.findById).filter(Boolean);
    byId("fav-items").innerHTML = products.length
      ? products.map(product => V.components.lineItem(product, {
          detail: formatPrice(product.finalPrice),
          action: `<button class="add add--compact" data-add="${product.id}">Agregar</button>`,
        })).join("")
      : V.components.emptyState("Aún no tienes favoritos", "Toca el corazón de un producto para guardarlo aquí.");
  }

  function syncButtons(id) {
    document.querySelectorAll(`[data-fav="${id}"]`).forEach(button => {
      button.setAttribute("aria-pressed", String(favorites.has(id)));
    });
  }

  function toggle(id) {
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);

    V.state.saveFavorites();
    syncButtons(id);
    V.features.counters.update();
    if (V.ui.panels.isPanelOpen("favs")) render();
    V.ui.toast(favorites.has(id) ? "Guardado en favoritos" : "Quitado de favoritos");
  }

  function open() {
    render();
    V.ui.panels.openPanel("favs");
  }

  V.features.favorites = {
    init() {
      byId("open-favs").addEventListener("click", open);
      byId("bn-favs").addEventListener("click", open);
    },
    toggle,
  };
})(window.Vitalion);
