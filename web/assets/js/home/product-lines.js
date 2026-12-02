/**
 * Líneas de producto del inicio, con enlace a su categoría en la tienda.
 */
(function () {
  "use strict";

  const PRODUCT_LINES = [
    { id: "capsulas", name: "Cápsulas", count: "40 productos", description: "Magnesio, melena de león, colágeno, omega 3 y más, fáciles de llevar.", icon: '<rect x="6" y="15" width="28" height="11" rx="5.5" transform="rotate(-35 20 20)"/><path d="M17 14l6 11"/>' },
    { id: "polvos", name: "Polvos", count: "25 productos", description: "Colágeno, calostro, creatina y mezclas para preparar en agua o batidos.", icon: '<path d="M10 14h20l-2 20H12z"/><rect x="9" y="9" width="22" height="5" rx="2"/>' },
    { id: "liquidos", name: "Líquidos", count: "19 productos", description: "Multivitamínicos, colágeno líquido y fórmulas de rápida absorción.", icon: '<path d="M16 6h8v6c0 2 6 4 6 9v13H10V21c0-5 6-7 6-9z"/><path d="M10 24h20"/>' },
    { id: "softgel", name: "Softgel", count: "16 productos", description: "Cápsulas blandas de magnesio, vitamina D3+K2, resveratrol y más.", icon: '<ellipse cx="20" cy="20" rx="13" ry="8" transform="rotate(-30 20 20)"/><path d="M14 17c2-2 5-3 8-3"/>' },
    { id: "gomas", name: "Gomas", count: "10 productos", description: "Gomitas de vinagre de manzana, probióticos, sueño y creatina.", icon: '<path d="M13 30c-4 0-5-5-3-9 1-3 0-6 3-8s5 1 7 1 4-3 7-1 2 5 3 8c2 4 1 9-3 9z"/>' },
    { id: "cremas", name: "Cremas", count: "7 productos", description: "Cuidado de la piel, la barba y alivio muscular de uso externo.", icon: '<path d="M14 6h12l-1 4H15z"/><path d="M15 10h10l3 24H12z"/><path d="M14 20h12"/>' },
    { id: "te", name: "Té", count: "2 productos", description: "Té matcha y té chino para acompañar tu energía diaria.", icon: '<path d="M8 16h20v8a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z"/><path d="M28 18h3a3 3 0 0 1 0 6h-3"/>' },
    { id: "jaleas", name: "Jaleas", count: "1 producto", description: "Jalea de shilajit para tu vitalidad, en una cucharada.", icon: '<rect x="9" y="14" width="22" height="20" rx="4"/><rect x="11" y="8" width="18" height="6" rx="2"/>' },
  ];

  function productLineCard(line) {
    return `<a class="line" href="tienda.html#cat-${line.id}" target="_blank" rel="noopener"><span class="ic"><svg width="30" height="30" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${line.icon}</svg></span><h3>${line.name}</h3><p>${line.description}</p><span class="go">${line.count} →</span></a>`;
  }

  const container = document.getElementById("lines");
  if (container) container.innerHTML = PRODUCT_LINES.map(productLineCard).join("");
})();
