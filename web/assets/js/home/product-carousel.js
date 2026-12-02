/**
 * Franja de productos del inicio: se desplaza sola de forma continua
 * mostrando productos mezclados de todas las categorías.
 * Usa el mismo catálogo y los mismos envases ilustrados de la tienda.
 */
(function (V) {
  "use strict";

  const PER_CATEGORY = 2;
  const PACK_HEIGHT = 150;
  const { formatPrice, tint } = V.utils;

  /** Mezcla aleatoria (Fisher-Yates) sin modificar el arreglo original */
  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickMixedProducts() {
    const picks = V.products.liveCategories.flatMap(category =>
      shuffle(V.products.byCategory(category.id)).slice(0, PER_CATEGORY));
    return shuffle(picks);
  }

  function priceMarkup(product) {
    const percent = V.products.discountPercent(product);
    const oldPrice = percent ? `<s>${formatPrice(product.price)}</s>` : "";
    return `<span class="strip-price${percent ? " is-deal" : ""}">${formatPrice(product.finalPrice)}${oldPrice}</span>`;
  }

  /** @param {boolean} isClone copia usada solo para que el bucle no se corte */
  function card(product, isClone) {
    const percent = V.products.discountPercent(product);
    const cloneAttrs = isClone ? ' aria-hidden="true"' : "";
    const linkAttrs = isClone ? ' tabindex="-1"' : "";
    return `<li class="strip-item"${cloneAttrs}>
      <a class="strip-card" href="tienda.html#cat-${product.categoryId}" target="_blank" rel="noopener"${linkAttrs}>
        <span class="strip-pic" style="background:${tint(product.color, 14)}">${percent ? `<span class="strip-badge">-${percent}%</span>` : ""}${V.components.productPack(product, PACK_HEIGHT)}</span>
        <span class="strip-type">${V.products.categoryName(product.categoryId)}</span>
        <b class="strip-name">${product.name}</b>
        ${priceMarkup(product)}
      </a>
    </li>`;
  }

  const track = document.getElementById("product-strip");
  if (!track) return;

  const products = pickMixedProducts();
  track.innerHTML =
    products.map(product => card(product, false)).join("") +
    products.map(product => card(product, true)).join("");
})(window.Vitalion);
