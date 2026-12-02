/**
 * Componente: imagen del producto.
 * Usa la foto real si está registrada en data/product-images.js;
 * si no, dibuja un envase ilustrado (SVG) según la forma de la categoría.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.components = window.Vitalion.components || {};

(function (V) {
  "use strict";

  const LEAF_COLOR = "#1d5e2d";
  const CAP_COLOR = "#1b1b1b";
  const MAX_LABEL_LENGTH = 14;

  function shortLabel(name) {
    return name.length > MAX_LABEL_LENGTH ? name.split(" ").slice(0, 2).join(" ") : name;
  }

  function shineGradient(gradientId) {
    return `<defs><linearGradient id="${gradientId}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".22" stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  }

  const leaf = y => `<path d="M45 ${y}c-4 4-4 10 0 14 4-4 4-10 0-14z" fill="${LEAF_COLOR}"/>`;

  const label = (y, text, fontSize, color) =>
    `<text x="45" y="${y}" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="800" font-size="${fontSize}" fill="${color}">${text.toUpperCase()}</text>`;

  // Cada forma recibe: color, id del brillo, texto y tamaño de letra
  const SHAPES = {
    jar: ({ color, shine, text, fontSize }) =>
      `<rect x="14" y="40" width="62" height="16" rx="4" fill="${CAP_COLOR}"/><rect x="8" y="54" width="74" height="120" rx="12" fill="${color}"/><rect x="12" y="82" width="66" height="64" rx="5" fill="#fff"/>${leaf(88)}${label(122, text, fontSize, color)}<rect x="8" y="54" width="74" height="120" rx="12" fill="url(#${shine})"/>`,

    pill: ({ color, shine, text, fontSize }) =>
      `<rect x="22" y="40" width="46" height="26" rx="5" fill="#f1f1ef"/><rect x="18" y="62" width="54" height="112" rx="10" fill="${color}"/><rect x="21" y="88" width="48" height="62" rx="4" fill="#fff"/>${leaf(93)}${label(126, text, fontSize, color)}<rect x="18" y="62" width="54" height="112" rx="10" fill="url(#${shine})"/>`,

    tube: ({ color, shine, text, fontSize }) =>
      `<rect x="34" y="150" width="22" height="26" rx="3" fill="${CAP_COLOR}"/><path d="M14 20h62l-8 132H22z" fill="${color}"/><rect x="24" y="64" width="42" height="60" rx="4" fill="#fff"/>${leaf(68)}${label(104, text, Math.min(fontSize, 8), color)}<path d="M14 20h62l-8 132H22z" fill="url(#${shine})"/>`,

    box: ({ color, text, fontSize }) =>
      `<path d="M10 52l35-14 35 14v122H10z" fill="${color}"/><path d="M45 38v136" stroke="#000" stroke-opacity=".12" stroke-width="2"/><rect x="16" y="84" width="58" height="60" rx="4" fill="#fff"/>${leaf(90)}${label(124, text, fontSize, color)}`,

    tall: ({ color, shine, text, fontSize }) =>
      `<rect x="28" y="4" width="34" height="24" rx="4" fill="${CAP_COLOR}"/><path d="M30 28h30v14c0 6 22 12 22 30v116a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V72c0-18 22-24 22-30z" fill="${color}"/><rect x="12" y="84" width="66" height="84" rx="5" fill="#fff"/>${leaf(96)}${label(132, text, fontSize, color)}<path d="M30 28h30v14c0 6 22 12 22 30v116a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V72c0-18 22-24 22-30z" fill="url(#${shine})"/>`,
  };

  /** Ruta de la foto real del producto, o null si aún no tiene (ver data/product-images.js) */
  function photoPath(product) {
    const images = V.data && V.data.PRODUCT_IMAGES;
    const file = images && images[product.categoryId] && images[product.categoryId][product.rawName];
    return file ? `${V.data.PRODUCT_IMAGES_DIR}/${product.categoryId}/${file}` : null;
  }

  /**
   * Devuelve la foto real si existe; si no, el envase ilustrado.
   * @param {{id:number, rawName:string, name:string, categoryId:string, color:string, shape:string}} product
   * @param {number} height Alto del SVG en píxeles
   */
  V.components.productPack = function productPack(product, height = 190) {
    const text = shortLabel(product.name);
    const shine = `g${product.id}_${height}`;
    const drawShape = SHAPES[product.shape] || SHAPES.tall;
    const body = drawShape({
      color: product.color,
      shine,
      text,
      fontSize: text.length > 11 ? 8.5 : 10.5,
    });

    const drawing = `<svg viewBox="0 0 90 200" height="${height}" role="img" aria-label="${product.name}">${shineGradient(shine)}${body}</svg>`;
    const photo = photoPath(product);
    if (!photo) return drawing;

    // Foto real; si no carga, se muestra el envase ilustrado que va oculto al lado
    return `<span class="pack-photo" style="height:${height}px"><img src="${photo}" alt="${product.name}" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('is-missing')">${drawing}</span>`;
  };
})(window.Vitalion);
