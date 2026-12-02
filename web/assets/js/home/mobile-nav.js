/**
 * Menú desplegable en celular (botón hamburguesa).
 */
(function () {
  "use strict";

  const burger = document.getElementById("burger");
  const mobileNav = document.getElementById("mobile-nav");
  if (!burger || !mobileNav) return;

  function setOpen(isOpen) {
    mobileNav.hidden = !isOpen;
    burger.setAttribute("aria-expanded", String(isOpen));
  }

  burger.addEventListener("click", () => setOpen(mobileNav.hidden));

  // Al tocar un enlace del menú, se cierra
  mobileNav.addEventListener("click", event => {
    if (event.target.closest("a")) setOpen(false);
  });
})();
