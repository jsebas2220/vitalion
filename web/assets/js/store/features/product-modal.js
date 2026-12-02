/**
 * Ventana de detalle de producto con selector de cantidad.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { byId, tint } = V.utils;

  let productId = null;
  let quantity = 1;

  function setQuantity(value) {
    quantity = Math.max(1, value);
    byId("m-qty").textContent = quantity;
  }

  function open(id) {
    const product = V.products.findById(id);
    productId = id;

    V.ui.panels.openOverlay("modal");
    byId("m-pic").innerHTML = V.components.productPack(product, 260);
    byId("m-pic").style.background = tint(product.color, 12);
    byId("m-type").textContent = V.products.categoryName(product.categoryId);
    byId("m-name").textContent = product.name;
    byId("m-prices").innerHTML = V.components.priceTag(product, { large: true, showBadge: true });
    byId("m-bens").innerHTML = product.benefits.map(benefit => `<li>${benefit}</li>`).join("");

    const pageUrl = V.products.pageUrl(product);
    const detailLink = byId("m-detail");
    detailLink.hidden = !pageUrl;
    if (pageUrl) detailLink.href = pageUrl;
    setQuantity(1);
  }

  function init() {
    byId("m-minus").addEventListener("click", () => setQuantity(quantity - 1));
    byId("m-plus").addEventListener("click", () => setQuantity(quantity + 1));
    byId("m-add").addEventListener("click", () => {
      V.features.cart.add(productId, quantity);
      V.ui.panels.closeAll();
    });
    // Clic fuera de la tarjeta cierra el detalle
    byId("modal").addEventListener("click", event => {
      if (event.target.id === "modal") V.ui.panels.closeAll();
    });
  }

  V.features.productModal = { init, open };
})(window.Vitalion);
