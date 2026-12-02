/**
 * Componentes de listas: fila de carrito/favoritos, resultado de búsqueda y estado vacío.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.components = window.Vitalion.components || {};

(function (V) {
  "use strict";

  const { tint } = V.utils;

  const thumb = (product, height) =>
    `<span class="thumb" style="background:${tint(product.color, 12)}">${V.components.productPack(product, height)}</span>`;

  /**
   * Fila con miniatura, nombre, detalle y una acción a la derecha.
   * `info` va debajo del detalle; `extra` ocupa todo el ancho debajo de la fila.
   */
  V.components.lineItem = function lineItem(product, { detail, action, info = "", extra = "" }) {
    return `
    <div class="line-item">${thumb(product, 50)}
      <div class="line-text"><b>${product.name}</b><small>${detail}</small>${info}</div>
      ${action}${extra}</div>`;
  };

  V.components.searchResult = function searchResult(product, detail) {
    return `<button class="result" data-open="${product.id}">${thumb(product, 44)}<span><b>${product.name}</b><small>${detail}</small></span></button>`;
  };

  V.components.emptyState = function emptyState(title, message, extraClass = "") {
    return `<div class="empty${extraClass ? " " + extraClass : ""}"><b>${title}</b>${message}</div>`;
  };
})(window.Vitalion);
