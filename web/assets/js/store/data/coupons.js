/**
 * Cupones de descuento que se pueden aplicar a cada producto del carrito.
 * Para crear uno nuevo, agrega una línea:  "CODIGO": { percent: 10 },
 * El código se escribe en MAYÚSCULAS; la persona puede escribirlo como quiera.
 * PENDIENTE: estos son códigos de ejemplo para el prototipo.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.data = window.Vitalion.data || {};

(function (data) {
  "use strict";

  data.COUPONS = {
    BIENVENIDA10: { percent: 10 },
    VITALION5: { percent: 5 },
  };
})(window.Vitalion.data);
