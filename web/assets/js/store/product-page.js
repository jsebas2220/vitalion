/**
 * Punto de entrada de las páginas de venta de un producto (producto-*.html).
 * El <body> indica el producto con data-product (nombre del catálogo) y data-category.
 * Rellena nombre, foto, precio y beneficios desde el catálogo y maneja la compra.
 */
(function (V) {
  "use strict";

  const { formatPrice, tint } = V.utils;
  const { product: rawName, category } = document.body.dataset;
  const product = V.products.findByRawName(rawName, category);
  if (!product) return;

  const PHOTO_HEIGHT = 420;
  let quantity = 1;

  const slots = name => document.querySelectorAll(`[data-slot="${name}"]`);
  const fill = (name, html) => slots(name).forEach(element => { element.innerHTML = html; });

  function renderProduct() {
    const percent = V.products.discountPercent(product);
    const badge = percent ? `<span class="pdp-badge">-${percent}%</span>` : "";

    fill("name", product.name);
    fill("photo", badge + V.components.productPack(product, PHOTO_HEIGHT));
    fill("thumb", V.components.productPack(product, 44));
    fill("price", V.components.priceTag(product, { large: true, showBadge: true }));
    fill("price-short", formatPrice(product.finalPrice));
    fill("benefits", product.benefits.map(benefit => `<li>${benefit}</li>`).join(""));
    slots("photo").forEach(element => { element.style.background = tint(product.color, 12); });
  }

  function setQuantity(value) {
    quantity = Math.max(1, value);
    fill("qty", String(quantity));
  }

  function addToCart() {
    const { cart } = V.state;
    cart[product.id] = (cart[product.id] || 0) + quantity;
    V.state.saveCart();
    V.features.counters.update();
    V.ui.toast(`${product.name} agregado al carrito`);
  }

  document.addEventListener("click", event => {
    const qtyButton = event.target.closest("[data-qty]");
    if (qtyButton) return setQuantity(quantity + Number(qtyButton.dataset.qty));

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    addToCart();
    if (actionButton.dataset.action === "buy") location.href = "carrito.html";
  });

  // La barra fija aparece cuando el botón principal de compra ya no se ve
  function watchStickyBar() {
    const sticky = document.getElementById("pdp-sticky");
    const mainButton = document.querySelector(".pdp-buy");
    if (!sticky || !mainButton || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(([entry]) => {
      const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      sticky.classList.toggle("is-visible", show);
      sticky.setAttribute("aria-hidden", String(!show));
      sticky.querySelector("button").tabIndex = show ? 0 : -1;
    }).observe(mainButton);
  }

  document.title = `${product.name} · Vitalion`;
  renderProduct();
  setQuantity(1);
  V.features.counters.update();
  watchStickyBar();
})(window.Vitalion);
