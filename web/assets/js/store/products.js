/**
 * Construye la lista de productos de la tienda a partir del catálogo
 * y ofrece funciones de consulta.
 */
window.Vitalion = window.Vitalion || {};

(function (V) {
  "use strict";

  const { normalizeText, hashString } = V.utils;
  const data = V.data;
  const PENDING_TEXT = "Descripción pendiente del proveedor";

  const findCategoryBySource = sourceType => data.CATEGORIES.find(category => category.src === sourceType);

  const roundToFifty = amount => Math.round(amount / 50) * 50;

  function cleanBenefits(rawName, benefits) {
    if (data.PENDING_DESCRIPTIONS.has(rawName)) return [PENDING_TEXT];
    return benefits.map(benefit => (data.BENEFIT_FIXES[benefit] || benefit).replace(/\.+$/, ""));
  }

  function pickColor(rawName, name) {
    return data.PRODUCT_COLORS[rawName] || data.COLOR_PALETTE[hashString(name) % data.COLOR_PALETTE.length];
  }

  function buildProduct([sourceType, , rawName, rawBenefits], index) {
    const category = findCategoryBySource(sourceType);
    const name = data.NAME_FIXES[rawName] || rawName;
    const benefits = cleanBenefits(rawName, rawBenefits);
    const weeklyOffer = data.WEEKLY_OFFERS.find(([categoryId, offerName]) => categoryId === category.id && offerName === rawName);
    const price = data.REGULAR_PRICES[rawName] || category.price;
    const discount = weeklyOffer ? weeklyOffer[2] : (data.EXTRA_DISCOUNTS[rawName] || 0);

    return {
      id: index + 1,
      rawName,
      name,
      categoryId: category.id,
      benefits,
      price,
      discount,
      finalPrice: discount ? roundToFifty(price * (1 - discount)) : price,
      isOffer: Boolean(weeklyOffer),
      color: pickColor(rawName, name),
      shape: category.shape,
      searchText: normalizeText(`${name} ${benefits.join(" ")} ${category.name}`),
    };
  }

  // En Gomas hay dos "Vinagre de Manzana": la oferta aplica solo al primero
  function removeDuplicateOffer(products) {
    products
      .filter(product => product.categoryId === "gomas" && product.rawName === "Vinagre de Manzana")
      .slice(1)
      .forEach(product => {
        product.isOffer = false;
        product.discount = 0;
        product.finalPrice = product.price;
      });
  }

  const all = data.RAW_PRODUCTS.filter(([, , rawName]) => !data.HIDDEN_PRODUCTS.has(rawName)).map(buildProduct);
  removeDuplicateOffer(all);

  const liveCategories = data.CATEGORIES.filter(category => all.some(product => product.categoryId === category.id));

  V.products = {
    all,
    liveCategories,

    findById: id => all.find(product => product.id === id),

    findByRawName: (rawName, categoryId) =>
      all.find(product => product.rawName === rawName && (!categoryId || product.categoryId === categoryId)),

    byCategory: categoryId => all.filter(product => product.categoryId === categoryId),

    offers: () => all.filter(product => product.isOffer),

    categoryName: categoryId => data.CATEGORIES.find(category => category.id === categoryId).name,

    isLiveCategory: categoryId => liveCategories.some(category => category.id === categoryId),

    discountPercent: product => Math.round(product.discount * 100),

    /** Página de venta propia del producto, o null (ver data/product-pages.js) */
    pageUrl: product => {
      const pages = data.PRODUCT_PAGES && data.PRODUCT_PAGES[product.categoryId];
      return (pages && pages[product.rawName]) || null;
    },
  };
})(window.Vitalion);
