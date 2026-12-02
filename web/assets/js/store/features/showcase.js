/**
 * Secciones de vitrina: envases del banner, categorías en círculo,
 * grilla de ofertas y publicaciones de Instagram.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { byId, tint } = V.utils;
  const { productPack, productCard } = V.components;

  // [nombre original, categoría, alto, izquierda, arriba, rotación]
  const HERO_PICKS = [
    ["Melena de Leon", "capsulas", 150, "8%", "6%", "-8deg"],
    ["Calostro Bovino", "polvos", 170, "60%", "2%", "6deg"],
    ["Multimaxx Mango", "liquidos", 220, "34%", "22%", "0deg"],
    ["Resveratrol", "capsulas", 130, "76%", "48%", "10deg"],
  ];

  // Publicaciones de ejemplo: [nombre original, texto]
  const INSTAGRAM_POSTS = [
    ["Multimaxx Fresa", "Refuerza tu rutina"],
    ["Melena de Leon", "Enfoque diario"],
    ["Lemme Sleep", "Descanso reparador"],
    ["Fle-za 1000", "Muévete libre"],
    ["Té Matcha", "Energía natural"],
    ["Calostro Bovino", "Defensas al día"],
  ];

  function renderHeroArt() {
    byId("hero-art").innerHTML = HERO_PICKS.map(([rawName, categoryId, height, left, top, rotation]) => {
      const product = V.products.findByRawName(rawName, categoryId);
      return `<div class="float" style="left:${left};top:${top};--rot:${rotation}">${productPack(product, height)}</div>`;
    }).join("");
  }

  function renderCategoryCircles() {
    byId("circles").innerHTML = V.products.liveCategories.map(category => {
      const products = V.products.byCategory(category.id);
      const sample = { ...products[0], color: category.color };
      return `<button class="circle" data-cat="${category.id}"><span class="ring" style="background:${tint(category.color, 12)}">${productPack(sample, 84)}</span>${category.name}<small>${products.length} productos</small></button>`;
    }).join("");
  }

  function renderOffers() {
    byId("offers-grid").innerHTML = V.products.offers().map(productCard).join("");
  }

  function renderInstagram() {
    byId("insta").innerHTML = INSTAGRAM_POSTS.map(([rawName, caption]) => {
      const product = V.products.findByRawName(rawName);
      return `<a href="${V.config.INSTAGRAM_URL}" target="_blank" rel="noopener" style="background:linear-gradient(160deg, ${tint(product.color, 35)}, ${product.color})">${productPack(product, 120)}<span>${caption}</span></a>`;
    }).join("");
  }

  V.features.showcase = {
    init() {
      renderHeroArt();
      renderCategoryCircles();
      renderOffers();
      renderInstagram();
    },
  };
})(window.Vitalion);
