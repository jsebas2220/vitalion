/**
 * Acceso seguro a localStorage (si el navegador lo bloquea, no rompe la página).
 */
window.Vitalion = window.Vitalion || {};

(function (V) {
  "use strict";

  V.storage = {
    get(key, fallback) {
      try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
      } catch (error) {
        return fallback;
      }
    },

    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        // Sin almacenamiento disponible: el estado vive solo en esta visita.
      }
    },
  };
})(window.Vitalion);
