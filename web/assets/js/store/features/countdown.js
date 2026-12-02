/**
 * Cuenta regresiva de la promoción (días, horas, minutos).
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { byId } = V.utils;
  const MS_PER_MINUTE = 6e4;
  const MS_PER_HOUR = 36e5;
  const MS_PER_DAY = 864e5;
  const twoDigits = value => String(value).padStart(2, "0");

  function tick() {
    const remaining = Math.max(0, V.config.PROMO_ENDS_AT - new Date());
    byId("cd-d").textContent = Math.floor(remaining / MS_PER_DAY);
    byId("cd-h").textContent = twoDigits(Math.floor(remaining / MS_PER_HOUR) % 24);
    byId("cd-m").textContent = twoDigits(Math.floor(remaining / MS_PER_MINUTE) % 60);
  }

  V.features.countdown = {
    init() {
      tick();
      setInterval(tick, V.config.COUNTDOWN_REFRESH_MS);
    },
  };
})(window.Vitalion);
