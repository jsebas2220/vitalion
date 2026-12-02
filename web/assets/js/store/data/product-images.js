/**
 * Fotos reales de los productos.
 *
 * Cómo agregar una foto:
 *   1. Guarda la imagen en  assets/img/productos/<categoría>/
 *      (ej: assets/img/productos/capsulas/melena-de-leon.png)
 *   2. Anótala aquí, en su categoría:  "Nombre del catálogo": "archivo.png"
 *      El nombre debe ser el mismo que aparece en catalog.js.
 *
 * Los productos que no estén en esta lista siguen mostrando el envase ilustrado.
 * Si el archivo no existe o el nombre está mal escrito, también se usa el ilustrado.
 * Recomendado: PNG o WebP con fondo transparente, cuadrada, de unos 800 x 800 px.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.data = window.Vitalion.data || {};

(function (data) {
  "use strict";

  data.PRODUCT_IMAGES_DIR = "assets/img/productos";

  data.PRODUCT_IMAGES = {
    capsulas: {
      "Remolacha": "remolacha.png",
      "Bisglicinato de Mag": "bisglicinato-de-magnesio.jpg",
    },
    liquidos: {},
    polvos: {},
    gomas: {},
    softgel: {},
    te: {},
    jaleas: {},
    cremas: {},
  };
})(window.Vitalion.data);
