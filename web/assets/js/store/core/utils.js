/**
 * Utilidades generales: DOM, formato, texto y colores.
 * Se carga primero: crea el espacio de nombres global "Vitalion".
 */
window.Vitalion = window.Vitalion || {};

(function (V) {
  "use strict";

  const COMBINING_MARKS = /[̀-ͯ]/g;

  V.utils = {
    /** Atajo para document.getElementById */
    byId: id => document.getElementById(id),

    /** 45900 -> "$45.900" */
    formatPrice: amount => "$" + amount.toLocaleString("es-CO"),

    /** Minúsculas y sin tildes, para búsquedas */
    normalizeText: text => text.toLowerCase().normalize("NFD").replace(COMBINING_MARKS, ""),

    /** Hash numérico estable de un texto (para asignar colores) */
    hashString: text => [...text].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7),

    /** Versión clara de un color mezclándolo con blanco */
    tint: (color, percent = 10) => `color-mix(in srgb, ${color} ${percent}%, #ffffff)`,

    /** Escapa texto escrito por la persona antes de ponerlo en el HTML */
    escapeHtml: text => String(text).replace(/[&<>"']/g, char =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]),

    /** "1 producto" / "3 productos" */
    pluralize: (count, singular, plural = singular + "s") => `${count} ${count === 1 ? singular : plural}`,
  };
})(window.Vitalion);
