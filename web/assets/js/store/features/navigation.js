/**
 * Menú de categorías del header, menú lateral, categorías del footer
 * y botones de menú/inicio.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { byId } = V.utils;
  const categories = () => V.products.liveCategories;
  const countIn = categoryId => V.products.byCategory(categoryId).length;

  const categoryLink = category => `<li><a href="#tienda" data-cat="${category.id}">${category.name}</a></li>`;

  function renderHeaderCategories() {
    byId("cats-nav").innerHTML =
      categories().map(categoryLink).join("") +
      `<li><a href="#ofertas" class="deal">Ofertas</a></li>`;
  }

  function renderSideMenu() {
    const offersItem = `<li><a href="#ofertas" data-close>Ofertas de la semana <small>${V.products.offers().length}</small></a></li>`;
    const categoryItems = categories()
      .map(category => `<li><button data-cat="${category.id}">${category.name} <small>${countIn(category.id)}</small></button></li>`)
      .join("");
    const infoItems =
      `<li><a href="index.html">Conoce Vitalion</a></li>` +
      `<li><a href="legal.html#envios">Envíos, cambios y devoluciones</a></li>` +
      `<li><a href="${V.config.WHATSAPP_URL}" target="_blank" rel="noopener">Contáctanos por WhatsApp</a></li>`;

    byId("menu-list").innerHTML = offersItem + categoryItems + infoItems;
  }

  function renderFooterCategories() {
    byId("foot-cats").innerHTML = categories().map(categoryLink).join("");
  }

  function bindButtons() {
    const openMenu = () => V.ui.panels.openPanel("menu");
    byId("open-menu").addEventListener("click", openMenu);
    byId("bn-menu").addEventListener("click", openMenu);
    byId("bn-home").addEventListener("click", () => {
      V.ui.panels.closeAll();
      window.scrollTo({ top: 0 });
    });
  }

  V.features.navigation = {
    init() {
      renderHeaderCategories();
      renderSideMenu();
      renderFooterCategories();
      bindButtons();
    },
  };
})(window.Vitalion);
