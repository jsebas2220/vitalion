/**
 * Categorías de la tienda y colores de los envases.
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.data = window.Vitalion.data || {};

(function (data) {
  "use strict";

  data.CATEGORIES = [
    {id:"capsulas", name:"Cápsulas", src:"Cápsulas", price:39900, shape:"pill", color:"#1d5e2d"},
    {id:"liquidos", name:"Líquidos", src:"Líquidos", price:54900, shape:"tall", color:"#e07a1f"},
    {id:"polvos", name:"Polvos", src:"Polvos", price:49900, shape:"jar", color:"#2f5fa8"},
    {id:"gomas", name:"Gomas", src:"Gummies", price:44900, shape:"pill", color:"#b3264a"},
    {id:"softgel", name:"Softgel", src:"Softgel", price:42900, shape:"pill", color:"#a16207"},
    {id:"te", name:"Té", src:"Té", price:32900, shape:"box", color:"#0f766e"},
    {id:"jaleas", name:"Jaleas", src:"Jaleas", price:59900, shape:"jar", color:"#5b2d86"},
    {id:"cremas", name:"Cremas", src:"Cremas", price:39900, shape:"tube", color:"#be185d"},
  ];

  // Colores de respaldo para envases sin color asignado
  data.COLOR_PALETTE = ["#1e6b4a","#2f5fa8","#b3264a","#e07a1f","#5b2d86","#1d2f7a","#c2410c","#0f766e","#7c3f8c","#a16207","#be185d","#15803d","#334155","#9a3412","#0e7490"];

  // Colores fijos por producto (nombre original del catálogo)
  data.PRODUCT_COLORS = {"Multimaxx Mango":"#e07a1f","Multimaxx Fresa":"#b3264a","Multimaxx Coco":"#3d6fb6","Fle-za 1000":"#1d2f7a","Fbmax":"#222222","Cranberry":"#7a1f2b","Melena de Leon":"#2d2a6e","Resveratrol":"#7c1d6f","Calostro Bovino":"#c2410c","Collagen Peptides Deluxe":"#0f766e","Citrato de Magnesio":"#1d4ed8"};

})(window.Vitalion.data);
