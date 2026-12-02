/**
 * "Compra por categoría": menú de categorías, filtros, orden,
 * grilla paginada y botón "Ver más".
 * Los controles de la barra (precio, orden, vista) viven en shop-controls.js.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { byId, pluralize } = V.utils;
  const { PAGE_SIZE, DEFAULT_CATEGORY } = V.config;
  const PRICE_STEP = 1000;

  const SORTERS = {
    featured: null, // orden del catálogo
    "price-asc": (a, b) => a.finalPrice - b.finalPrice,
    "price-desc": (a, b) => b.finalPrice - a.finalPrice,
    discount: (a, b) => b.discount - a.discount,
    name: (a, b) => a.name.localeCompare(b.name, "es"),
  };

  const state = {
    category: DEFAULT_CATEGORY,
    visibleCount: PAGE_SIZE,
    minPrice: 0,
    maxPrice: Infinity,
    onlyDeals: false,
    sort: "featured",
  };

  /** Precio más bajo y más alto de la categoría, redondeados a miles */
  function priceBounds(categoryId) {
    const prices = V.products.byCategory(categoryId).map(product => product.finalPrice);
    const lowest = Math.min(...prices);
    const highest = Math.max(...prices);
    return {
      min: Math.floor(lowest / PRICE_STEP) * PRICE_STEP,
      max: Math.ceil(highest / PRICE_STEP) * PRICE_STEP,
      allSamePrice: lowest === highest,
    };
  }

  function filteredProducts() {
    const products = V.products.byCategory(state.category).filter(product =>
      product.finalPrice >= state.minPrice &&
      product.finalPrice <= state.maxPrice &&
      (!state.onlyDeals || product.discount > 0));
    const sorter = SORTERS[state.sort];
    return sorter ? [...products].sort(sorter) : products;
  }

  function renderCategoryMenus() {
    byId("tabs").innerHTML = V.products.liveCategories
      .map(category => `<button class="tab" role="tab" id="tab-${category.id}" data-tab="${category.id}" aria-selected="false">${category.name}</button>`)
      .join("");
    byId("cat-menu").innerHTML = V.products.liveCategories
      .map(category => `<li><button class="cat-link" type="button" data-tab="${category.id}" aria-current="false">${category.name}<small>${V.products.byCategory(category.id).length}</small></button></li>`)
      .join("");
  }

  function markCurrentCategory() {
    document.querySelectorAll(".tab").forEach(tab => {
      tab.setAttribute("aria-selected", String(tab.dataset.tab === state.category));
    });
    document.querySelectorAll(".cat-link").forEach(link => {
      link.setAttribute("aria-current", String(link.dataset.tab === state.category));
    });
  }

  function render() {
    const categoryName = V.products.categoryName(state.category);
    const total = V.products.byCategory(state.category).length;
    const products = filteredProducts();
    const remaining = products.length - state.visibleCount;
    const moreButton = byId("more");

    markCurrentCategory();
    byId("shop-title").textContent = categoryName;
    byId("shop-count").textContent = products.length === total
      ? pluralize(total, "producto")
      : `${products.length} de ${pluralize(total, "producto")}`;
    byId("shop-grid").innerHTML = products.slice(0, state.visibleCount).map(V.components.productCard).join("");
    byId("shop-empty").hidden = products.length > 0;

    moreButton.hidden = remaining <= 0;
    moreButton.textContent = `Ver más ${categoryName.toLowerCase()} (${remaining})`;

    V.features.shopControls.showResultCount(products.length);
  }

  /** Quita los filtros y deja el rango de precio completo de la categoría */
  function resetFilters() {
    const bounds = priceBounds(state.category);
    Object.assign(state, { minPrice: bounds.min, maxPrice: bounds.max, onlyDeals: false, visibleCount: PAGE_SIZE });
    V.features.shopControls.sync({ bounds, ...state });
    render();
  }

  function selectCategory(categoryId, scrollIntoView = false) {
    state.category = categoryId;
    resetFilters();
    if (scrollIntoView) byId("tienda").scrollIntoView();
  }

  /** Cambia uno o más filtros (precio, solo ofertas, orden) y vuelve a la primera página */
  function update(changes) {
    Object.assign(state, changes, { visibleCount: PAGE_SIZE });
    render();
  }

  function showMore() {
    state.visibleCount += PAGE_SIZE;
    render();
  }

  function init() {
    renderCategoryMenus();
    document.querySelectorAll("#tabs, #cat-menu").forEach(menu => {
      menu.addEventListener("click", event => {
        const tab = event.target.closest("[data-tab]");
        if (tab) selectCategory(tab.dataset.tab);
      });
    });
    byId("more").addEventListener("click", showMore);
    V.features.shopControls.init();
    resetFilters();
  }

  V.features.shop = { init, render, selectCategory, update, resetFilters };
})(window.Vitalion);
