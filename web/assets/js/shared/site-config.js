/**
 * Datos de contacto y redes sociales compartidos por todo el sitio.
 * Cambia aquí un enlace y se actualiza en el inicio y en la tienda.
 */
window.Vitalion = window.Vitalion || {};

(function (V) {
  "use strict";

  V.site = Object.freeze({
    whatsappNumber: "573052550269",
    links: Object.freeze({
      whatsapp: "https://wa.link/if5ewz",
      instagram: "https://www.instagram.com/vitalion5/",
      // PENDIENTE: reemplazar por la página de Facebook de Vitalion
      facebook: "https://www.facebook.com/",
      store: "tienda.html",
    }),

    // Métodos de pago que se muestran en la tienda.
    // Para agregar otro, quita las // de la línea (o copia una) y ajusta el texto.
    payments: Object.freeze([
      { icon: "💵", name: "Pago contra entrega", detail: "Pagas en efectivo cuando recibes tu pedido" },
      // { icon: "📱", name: "Nequi", detail: "Transfiere desde tu app" },
      // { icon: "📱", name: "Daviplata", detail: "Transfiere desde tu app" },
      // { icon: "🏦", name: "Transferencia Bancolombia", detail: "Te enviamos los datos por WhatsApp" },
      // { icon: "💳", name: "Tarjeta débito o crédito", detail: "Pago en línea seguro" },
    ]),
  });
})(window.Vitalion);
