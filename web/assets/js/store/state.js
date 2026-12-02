/**
 * Estado persistente: carrito (con notas y cupones) y favoritos.
 * Se recuerdan en este navegador.
 */
window.Vitalion = window.Vitalion || {};

(function (V) {
  "use strict";

  const { STORAGE_KEYS } = V.config;
  const exists = id => Boolean(V.products.findById(id));

  // Carrito: { [idProducto]: cantidad }
  const cart = V.storage.get(STORAGE_KEYS.cart, {});
  Object.keys(cart).forEach(id => {
    if (!exists(Number(id))) delete cart[id];
  });

  // Nota y cupón de cada producto del carrito: { [idProducto]: { note, coupon } }
  const cartExtras = V.storage.get(STORAGE_KEYS.cartExtras, {});
  Object.keys(cartExtras).forEach(id => {
    if (!cart[id]) delete cartExtras[id];
  });

  const favorites = new Set(V.storage.get(STORAGE_KEYS.favorites, []).filter(exists));

  V.state = {
    cart,
    cartExtras,
    favorites,
    saveCart: () => {
      V.storage.set(STORAGE_KEYS.cart, cart);
      V.storage.set(STORAGE_KEYS.cartExtras, cartExtras);
    },
    saveFavorites: () => V.storage.set(STORAGE_KEYS.favorites, [...favorites]),
  };
})(window.Vitalion);
