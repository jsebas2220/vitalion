/**
 * Recuadro de métodos de pago y envío en la barra lateral de la tienda.
 * Los métodos se configuran en shared/site-config.js (payments).
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { formatPrice } = V.utils;

  function paymentItem({ icon, name, detail }) {
    return `<li><span class="pay-icon" aria-hidden="true">${icon}</span><span><b>${name}</b><small>${detail}</small></span></li>`;
  }

  function init() {
    const box = document.getElementById("pay-box");
    if (!box) return;

    box.innerHTML = `
      <h3 class="filter-title">Métodos de pago</h3>
      <ul class="pay-list">${V.site.payments.map(paymentItem).join("")}</ul>
      <ul class="pay-perks">
        <li>🚚 Envío gratis desde ${formatPrice(V.config.FREE_SHIPPING_FROM)}</li>
        <li>📦 Entrega en 2 a 5 días hábiles</li>
        <li>🔒 Compra segura, sin crear cuenta</li>
      </ul>`;
  }

  V.features.paymentInfo = { init };
})(window.Vitalion);
