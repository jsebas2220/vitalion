/**
 * Precios de referencia y promociones de ejemplo.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.data = window.Vitalion.data || {};

(function (data) {
  "use strict";

  // Precio regular por producto (si no está, se usa el de su categoría)
  data.REGULAR_PRICES = {"Bisglicinato de Mag":35900,"Melena de Leon":42900,"Resveratrol":34900,"Collagen Peptides Deluxe":44900,"Calostro Bovino":46900,"Bayas de Goji FullCql":49000,"Citrato de Magnesio":43900};

  // Ofertas de la semana: [categoría, nombre original, descuento]
  data.WEEKLY_OFFERS = [["capsulas","Melena de Leon",.5],["capsulas","Resveratrol",.5],["polvos","Calostro Bovino",.5],["polvos","Collagen Peptides Deluxe",.5],["capsulas","Bisglicinato de Mag",.5],["polvos","Bayas de Goji FullCql",.5],["liquidos","Multimaxx Mango",.3],["gomas","Vinagre de Manzana",.3]];

  // Descuentos adicionales fuera de la sección de ofertas
  data.EXTRA_DISCOUNTS = {"Multimaxx Fresa":.2,"Fle-za 1000":.2,"Lemme Sleep":.2,"Té Matcha":.25,"Shilajit":.2};

})(window.Vitalion.data);
