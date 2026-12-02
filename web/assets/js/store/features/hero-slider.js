/**
 * Banner rotativo de la tienda: promo de la semana, productos destacados
 * y anuncio de envío gratis. Avanza solo, se pausa al pasar el mouse
 * y se puede deslizar con el dedo en celular.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { byId, formatPrice } = V.utils;
  const AUTOPLAY_MS = 6000;
  const SWIPE_THRESHOLD_PX = 50;
  const PACK_HEIGHT = 300;

  let slider, track, slides, dots;
  let current = 0;
  let timer = null;

  const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slot = (slide, name) => slide.querySelector(`[data-slot="${name}"]`);

  /* ---------- Diapositivas de producto ---------- */

  function priceMarkup(product) {
    const percent = V.products.discountPercent(product);
    if (!percent) return `<span class="slide-now">${formatPrice(product.finalPrice)}</span>`;
    return `<span class="slide-now">${formatPrice(product.finalPrice)}</span><span class="slide-old">${formatPrice(product.price)}</span><span class="slide-off">-${percent}%</span>`;
  }

  function fillProductSlide(slide) {
    const product = V.products.findByRawName(slide.dataset.product, slide.dataset.category);
    if (!product) {
      slide.remove(); // producto oculto o retirado del catálogo
      return;
    }
    const percent = V.products.discountPercent(product);
    slide.style.setProperty("--accent", product.color);
    slot(slide, "pack").innerHTML =
      V.components.productPack(product, PACK_HEIGHT) + (percent ? `<span class="slide-tag">-${percent}%</span>` : "");
    slot(slide, "price").innerHTML = priceMarkup(product);
    // Los botones usan la delegación global de clics (data-add / data-open)
    slot(slide, "add").dataset.add = product.id;
    slot(slide, "open").dataset.open = product.id;
  }

  /* ---------- Navegación ---------- */

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    slides.forEach((slide, i) => {
      const isActive = i === current;
      slide.inert = !isActive;
      slide.setAttribute("aria-hidden", String(!isActive));
    });
    dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === current)));
  }

  const next = () => goTo(current + 1);

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function start() {
    if (prefersReducedMotion()) return;
    stop();
    timer = setInterval(next, AUTOPLAY_MS);
  }

  /** Movimiento hecho por la persona: reinicia el conteo del autoplay */
  function userGoTo(index) {
    goTo(index);
    start();
  }

  /* ---------- Controles ---------- */

  function renderDots() {
    const container = byId("slider-dots");
    container.innerHTML = slides
      .map((slide, i) => `<button class="slider-dot" type="button" data-index="${i}" aria-label="Ir a la diapositiva ${i + 1}"></button>`)
      .join("");
    dots = [...container.querySelectorAll(".slider-dot")];
  }

  function bindControls() {
    slider.addEventListener("click", event => {
      const arrow = event.target.closest("[data-step]");
      const dot = event.target.closest("[data-index]");
      if (arrow) userGoTo(current + Number(arrow.dataset.step));
      else if (dot) userGoTo(Number(dot.dataset.index));
    });

    // Pausa mientras la persona interactúa con el banner
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    slider.addEventListener("focusin", stop);
    slider.addEventListener("focusout", event => {
      if (!slider.contains(event.relatedTarget)) start();
    });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

    // Deslizar con el dedo
    let touchStartX = null;
    track.addEventListener("touchstart", event => { touchStartX = event.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", event => {
      if (touchStartX === null) return;
      const distance = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(distance) >= SWIPE_THRESHOLD_PX) userGoTo(current + (distance < 0 ? 1 : -1));
    });
  }

  V.features.heroSlider = {
    init() {
      slider = byId("hero-slider");
      if (!slider) return;
      track = byId("hero-track");

      slider.querySelectorAll(".hero--product").forEach(fillProductSlide);
      slides = [...track.querySelectorAll(".slide")];

      renderDots();
      bindControls();
      goTo(0);
      start();
    },
  };
})(window.Vitalion);
