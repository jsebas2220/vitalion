/**
 * Controles de la tienda: rango de precio, "solo descuentos", ordenar,
 * forma de ver los productos (lista, 2, 3 o 4 columnas) y panel de filtros en celular.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { byId, formatPrice, pluralize } = V.utils;
  const VIEW_KEY = V.config.STORAGE_KEYS.view;
  const DEFAULT_VIEW = "4";

  // Cuántas columnas caben según el ancho de pantalla
  const TABLET = window.matchMedia("(max-width:980px)");
  const MOBILE = window.matchMedia("(max-width:700px)");

  const VIEWS = [
    { id: "list", label: "Lista", icon: '<path d="M3 5h3v3H3zM9 6.5h12M3 10.5h3v3H3zM9 12h12M3 16h3v3H3zM9 17.5h12"/>' },
    { id: "2", label: "2 columnas", icon: '<rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="4" width="8" height="16" rx="1.5"/>' },
    { id: "3", label: "3 columnas", icon: '<rect x="2.5" y="4" width="5" height="16" rx="1.2"/><rect x="9.5" y="4" width="5" height="16" rx="1.2"/><rect x="16.5" y="4" width="5" height="16" rx="1.2"/>' },
    { id: "4", label: "4 columnas", icon: '<rect x="2" y="4" width="3.6" height="16" rx="1"/><rect x="7.4" y="4" width="3.6" height="16" rx="1"/><rect x="12.9" y="4" width="3.6" height="16" rx="1"/><rect x="18.4" y="4" width="3.6" height="16" rx="1"/>' },
  ];

  let chosenView = V.storage.get(VIEW_KEY, DEFAULT_VIEW);

  /* ---------- Vista ---------- */

  const maxColumns = () => (MOBILE.matches ? 2 : TABLET.matches ? 3 : 4);

  /** La vista elegida, limitada a las columnas que caben en la pantalla */
  function effectiveView() {
    if (chosenView === "list") return "list";
    return String(Math.min(Number(chosenView) || 4, maxColumns()));
  }

  function renderViewToggle() {
    byId("view-toggle").innerHTML = VIEWS.map(view =>
      `<button class="view-btn" type="button" data-view="${view.id}" aria-pressed="false" aria-label="${view.label}" title="${view.label}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">${view.icon}</svg></button>`
    ).join("");
  }

  function applyView() {
    const view = effectiveView();
    byId("shop-grid").dataset.view = view;
    document.querySelectorAll(".view-btn").forEach(button => {
      const columns = Number(button.dataset.view);
      button.hidden = columns > maxColumns();
      button.setAttribute("aria-pressed", String(button.dataset.view === view));
    });
  }

  function chooseView(view) {
    chosenView = view;
    V.storage.set(VIEW_KEY, view);
    applyView();
  }

  /* ---------- Precio ---------- */

  const minInput = () => byId("price-min");
  const maxInput = () => byId("price-max");

  function paintPriceRange() {
    const low = Number(minInput().value);
    const high = Number(maxInput().value);
    const floor = Number(minInput().min);
    const span = Number(minInput().max) - floor || 1;
    const fill = byId("range-fill");
    fill.style.left = `${((low - floor) / span) * 100}%`;
    fill.style.right = `${100 - ((high - floor) / span) * 100}%`;
    byId("price-min-label").textContent = formatPrice(low);
    byId("price-max-label").textContent = formatPrice(high);
  }

  /** Evita que las dos perillas se crucen y aplica el filtro */
  function onPriceInput(event) {
    const min = minInput();
    const max = maxInput();
    if (Number(min.value) > Number(max.value)) {
      if (event.target === min) min.value = max.value;
      else max.value = min.value;
    }
    paintPriceRange();
    V.features.shop.update({ minPrice: Number(min.value), maxPrice: Number(max.value) });
  }

  /* ---------- API usada por shop.js ---------- */

  /** Pone los controles en el estado actual de la tienda */
  function sync({ bounds, minPrice, maxPrice, onlyDeals, sort }) {
    [minInput(), maxInput()].forEach(input => {
      input.min = bounds.min;
      input.max = bounds.max;
    });
    minInput().value = minPrice;
    maxInput().value = maxPrice;
    // Si todos los productos cuestan lo mismo, el filtro de precio no sirve
    byId("price-group").hidden = bounds.allSamePrice;
    byId("only-deals").checked = onlyDeals;
    byId("sort").value = sort;
    paintPriceRange();
  }

  function showResultCount(count) {
    byId("filters-apply").textContent = count ? `Ver ${pluralize(count, "producto")}` : "Sin resultados";
  }

  /* ---------- Panel de filtros (celular) ---------- */

  /** En escritorio los filtros son una barra lateral fija, no un panel */
  function onLayoutChange() {
    const filters = byId("filters");
    if (!TABLET.matches) {
      if (filters.classList.contains("open")) V.ui.panels.closeAll();
      filters.removeAttribute("aria-hidden");
    } else if (!filters.classList.contains("open")) {
      filters.setAttribute("aria-hidden", "true");
    }
    applyView();
  }

  function init() {
    renderViewToggle();
    applyView();

    byId("view-toggle").addEventListener("click", event => {
      const button = event.target.closest("[data-view]");
      if (button) chooseView(button.dataset.view);
    });
    minInput().addEventListener("input", onPriceInput);
    maxInput().addEventListener("input", onPriceInput);
    byId("only-deals").addEventListener("change", event => V.features.shop.update({ onlyDeals: event.target.checked }));
    byId("sort").addEventListener("change", event => V.features.shop.update({ sort: event.target.value }));
    document.querySelectorAll("[data-reset-filters]").forEach(button =>
      button.addEventListener("click", () => V.features.shop.resetFilters()));

    byId("filters-open").addEventListener("click", () => V.ui.panels.openPanel("filters"));
    // En celular, elegir categoría desde el panel lo cierra para ver los productos
    byId("cat-menu").addEventListener("click", event => {
      if (TABLET.matches && event.target.closest("[data-tab]")) V.ui.panels.closeAll();
    });

    TABLET.addEventListener("change", onLayoutChange);
    MOBILE.addEventListener("change", applyView);
    onLayoutChange();
  }

  V.features.shopControls = { init, sync, showResultCount };
})(window.Vitalion);
