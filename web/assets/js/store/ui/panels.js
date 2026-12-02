/**
 * Paneles laterales (menú, carrito, favoritos) y capas (búsqueda, detalle).
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.ui = window.Vitalion.ui || {};

(function (V) {
  "use strict";

  const { byId } = V.utils;
  const OVERLAY_IDS = ["search", "modal"];

  const showScrim = () => { byId("scrim").hidden = false; };

  function closeAll(keepScrim = false) {
    document.querySelectorAll(".panel.open").forEach(panel => {
      panel.classList.remove("open");
      panel.setAttribute("aria-hidden", "true");
    });
    OVERLAY_IDS.forEach(id => { byId(id).hidden = true; });
    if (!keepScrim) byId("scrim").hidden = true;
  }

  /** Abre un panel lateral (<aside class="panel">) */
  function openPanel(id) {
    closeAll(true);
    const panel = byId(id);
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    showScrim();
  }

  /** Muestra una capa con atributo hidden (búsqueda o detalle) */
  function openOverlay(id) {
    closeAll(true);
    showScrim();
    byId(id).hidden = false;
  }

  const isPanelOpen = id => byId(id).classList.contains("open");

  function init() {
    byId("scrim").addEventListener("click", () => closeAll());
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeAll();
    });
  }

  V.ui.panels = { init, openPanel, openOverlay, closeAll, isPanelOpen };
})(window.Vitalion);
