/**
 * Mensajes breves en la parte inferior de la pantalla.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.ui = window.Vitalion.ui || {};

(function (V) {
  "use strict";

  let hideTimer;

  V.ui.toast = function toast(message) {
    const element = V.utils.byId("toast");
    element.textContent = message;
    element.hidden = false;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { element.hidden = true; }, V.config.TOAST_DURATION_MS);
  };
})(window.Vitalion);
