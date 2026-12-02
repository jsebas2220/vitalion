/**
 * Componente: barra flotante lateral con redes sociales y acceso a la tienda.
 * Se queda fija en pantalla mientras la persona se desplaza por la página.
 */
window.Vitalion = window.Vitalion || {};

(function (V) {
  "use strict";

  const { links } = V.site;
  const isStorePage = document.body.dataset.page === "store";
  const EXTERNAL = 'target="_blank" rel="noopener"';

  const SOCIAL_LINKS = [
    { id: "instagram", label: "Instagram", href: links.instagram, attrs: EXTERNAL },
    { id: "facebook", label: "Facebook", href: links.facebook, attrs: EXTERNAL },
    { id: "whatsapp", label: "WhatsApp", href: links.whatsapp, attrs: EXTERNAL },
  ];

  // En la tienda lleva al catálogo; en el resto del sitio abre la tienda
  const STORE_LINK = isStorePage
    ? { id: "store", label: "Ver catálogo", href: "#tienda", attrs: "" }
    : { id: "store", label: "Ir a la tienda", href: links.store, attrs: EXTERNAL };

  function socialItem({ id, label, href, attrs }) {
    return `<li><a class="social-link social-link--${id}" href="${href}" ${attrs} aria-label="${label}">${V.icons[id](20)}<span class="social-label">${label}</span></a></li>`;
  }

  const bar = document.createElement("nav");
  bar.className = "social-bar";
  bar.setAttribute("aria-label", "Redes sociales y tienda");
  bar.innerHTML =
    `<ul id="social-list">${SOCIAL_LINKS.map(socialItem).join("")}<li class="social-divider" aria-hidden="true"></li>${socialItem(STORE_LINK)}</ul>` +
    // Pestaña para desplegar la barra en celular (en escritorio no se muestra)
    `<button class="social-toggle" type="button" aria-controls="social-list" aria-expanded="false" aria-label="Mostrar redes sociales"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>`;
  document.body.appendChild(bar);

  const toggle = bar.querySelector(".social-toggle");

  function setOpen(isOpen) {
    bar.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Ocultar redes sociales" : "Mostrar redes sociales");
  }

  toggle.addEventListener("click", () => setOpen(!bar.classList.contains("is-open")));
  bar.addEventListener("click", event => {
    if (event.target.closest(".social-link")) setOpen(false);
  });
})(window.Vitalion);
