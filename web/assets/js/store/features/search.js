/**
 * Buscador de productos (sin tildes, por nombre, beneficio o categoría).
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { byId, normalizeText, formatPrice } = V.utils;
  const { searchResult, emptyState } = V.components;

  const resultDetail = product => `${V.products.categoryName(product.categoryId)} · ${formatPrice(product.finalPrice)}`;

  function findProducts(query) {
    if (!query) return V.products.offers();
    return V.products.all
      .filter(product => product.searchText.includes(query))
      .slice(0, V.config.SEARCH_RESULTS_LIMIT);
  }

  function render() {
    const typed = byId("q").value.trim();
    const query = normalizeText(typed);
    const products = findProducts(query);

    const heading = query ? "" : `<p class="results-label">Ofertas de la semana</p>`;
    const body = products.length
      ? products.map(product => searchResult(product, resultDetail(product))).join("")
      : emptyState(`No encontramos “${typed}”`, "Prueba con otra palabra o escríbenos por WhatsApp.", "empty--full");

    byId("results").innerHTML = heading + body;
  }

  function open() {
    V.ui.panels.openOverlay("search");
    byId("q").focus();
    render();
  }

  V.features.search = {
    init() {
      byId("open-search").addEventListener("click", open);
      byId("bn-search").addEventListener("click", open);
      byId("q").addEventListener("input", render);
    },
  };
})(window.Vitalion);
