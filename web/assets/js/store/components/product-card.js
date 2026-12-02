/**
 * Componente: tarjeta de producto para las grillas de la tienda.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.components = window.Vitalion.components || {};

(function (V) {
  "use strict";

  const { formatPrice, tint } = V.utils;
  const HEART_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;

  /** Precio final y, si hay descuento, el precio anterior tachado */
  V.components.priceTag = function priceTag(product, { large = false, showBadge = false } = {}) {
    const percent = V.products.discountPercent(product);
    const nowClass = ["now", percent && "deal", large && "now--lg"].filter(Boolean).join(" ");
    const oldPrice = percent ? `<s>${formatPrice(product.price)}</s>` : "";
    const badge = percent && showBadge ? `<span class="pill pill--inline">-${percent}%</span>` : "";
    return `<span class="${nowClass}">${formatPrice(product.finalPrice)}</span>${oldPrice}${badge}`;
  };

  V.components.productCard = function productCard(product) {
    const percent = V.products.discountPercent(product);
    const isFavorite = V.state.favorites.has(product.id);
    const badge = percent ? `<span class="pill">-${percent}%</span>` : "";

    return `<article class="prod">
    <button class="pic" data-open="${product.id}" style="background:${tint(product.color)}" aria-label="Ver ${product.name}">${badge}${V.components.productPack(product, 180)}</button>
    <button class="fav" data-fav="${product.id}" aria-pressed="${isFavorite}" aria-label="Guardar ${product.name} en favoritos">${HEART_ICON}</button>
    <div class="body">
      <span class="type">${V.products.categoryName(product.categoryId)}</span>
      <h3><button data-open="${product.id}">${product.name}</button></h3>
      <p class="ben">${product.benefits[0]}</p>
      <ul class="ben-list">${product.benefits.map(benefit => `<li>${benefit}</li>`).join("")}</ul>
      <div class="prices">${V.components.priceTag(product)}</div>
      <button class="add" data-add="${product.id}">Agregar al carrito</button>
    </div>
  </article>`;
  };
})(window.Vitalion);
