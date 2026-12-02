/**
 * Carrito: agregar y eliminar productos, cambiar cantidades, nota y cupón
 * por producto, totales y envío gratis.
 * Funciona en el panel lateral de la tienda y en la página carrito.html
 * (ambas usan los mismos id: cart-items, sub, total, checkout...).
 */
window.Vitalion = window.Vitalion || {};
window.Vitalion.features = window.Vitalion.features || {};

(function (V) {
  "use strict";

  const { byId, formatPrice, escapeHtml } = V.utils;
  const { FREE_SHIPPING_FROM, SHIPPING_COST } = V.config;
  const { cart, cartExtras } = V.state;
  const NOTE_MAX_LENGTH = 200;

  // Editores abiertos ("note-5", "coupon-5") y mensajes de cupón por producto
  const openEditors = new Set();
  const couponMessages = {};

  const productIds = () => Object.keys(cart).map(Number);
  const extrasOf = id => cartExtras[id] || {};
  const roundToFifty = amount => Math.round(amount / 50) * 50;

  /* ---------- Cálculos ---------- */

  const lineSubtotal = id => cart[id] * V.products.findById(id).finalPrice;

  function couponPercent(id) {
    const coupon = V.data.COUPONS[extrasOf(id).coupon];
    return coupon ? coupon.percent : 0;
  }

  const lineDiscount = id => roundToFifty((lineSubtotal(id) * couponPercent(id)) / 100);

  const sumOf = (ids, amountOf) => ids.reduce((sum, id) => sum + amountOf(id), 0);

  const shippingFor = amount => (!amount || amount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST);

  function shippingMessage(amount) {
    if (!amount) return `Envío gratis en compras desde ${formatPrice(FREE_SHIPPING_FROM)}`;
    if (amount >= FREE_SHIPPING_FROM) return "¡Tu envío es gratis!";
    return `Te faltan ${formatPrice(FREE_SHIPPING_FROM - amount)} para el envío gratis`;
  }

  /* ---------- Vista de cada producto ---------- */

  function toolButton(id, tool, icon, tip, hasValue) {
    const isOpen = openEditors.has(`${tool}-${id}`);
    return `<button class="tool-btn${hasValue ? " has-value" : ""}" type="button" data-tool="${tool}" data-id="${id}" data-tip="${tip}" aria-label="${tip}" aria-expanded="${isOpen}" aria-controls="${tool}-${id}">${icon}</button>`;
  }

  function itemActions(id, name) {
    const { note, coupon } = extrasOf(id);
    return `<div class="cart-actions">
      <div class="cart-actions-row">
        <div class="qty"><button data-id="${id}" data-q="-1" aria-label="Quitar uno">−</button><span>${cart[id]}</span><button data-id="${id}" data-q="1" aria-label="Agregar uno">+</button></div>
        <button class="remove" type="button" data-remove="${id}" aria-label="Eliminar ${name} del carrito" data-tip="Eliminar del carrito">${V.icons.trash(18)}</button>
      </div>
      <div class="cart-actions-row cart-tools">
        ${toolButton(id, "note", V.icons.note(17), note ? "Ver o editar tu nota" : "Agregar una nota a este producto", Boolean(note))}
        ${toolButton(id, "coupon", V.icons.coupon(17), coupon ? "Ver tu cupón de descuento" : "Aplicar un cupón de descuento", Boolean(coupon))}
      </div>
    </div>`;
  }

  /** Nota y cupón guardados, visibles aunque el editor esté cerrado */
  function itemInfo(id) {
    const { note, coupon } = extrasOf(id);
    const parts = [];
    if (coupon) parts.push(`<small class="line-coupon">🏷️ ${coupon}: −${formatPrice(lineDiscount(id))}</small>`);
    if (note && !openEditors.has(`note-${id}`)) parts.push(`<small class="line-note">📝 ${escapeHtml(note)}</small>`);
    return parts.join("");
  }

  function noteEditor(id) {
    return `<div class="line-editor" id="note-${id}">
      <label class="editor-label" for="note-input-${id}">Nota para este producto</label>
      <textarea id="note-input-${id}" data-note="${id}" rows="2" maxlength="${NOTE_MAX_LENGTH}" placeholder="Ej: sabor preferido, entregar en portería…">${escapeHtml(extrasOf(id).note || "")}</textarea>
      <small class="editor-hint">Se guarda sola mientras escribes.</small>
    </div>`;
  }

  function couponEditor(id) {
    const { coupon } = extrasOf(id);
    if (coupon) {
      return `<div class="line-editor" id="coupon-${id}">
        <p class="coupon-ok">✓ Cupón <b>${coupon}</b> aplicado: ${couponPercent(id)} % de descuento <button type="button" class="link-btn" data-coupon-remove="${id}">Quitar</button></p>
      </div>`;
    }
    const message = couponMessages[id];
    return `<div class="line-editor" id="coupon-${id}">
      <form class="coupon-form" data-coupon-form="${id}">
        <input name="code" id="coupon-input-${id}" placeholder="Código del cupón" aria-label="Código del cupón" autocomplete="off" autocapitalize="characters">
        <button type="submit">Aplicar</button>
      </form>
      ${message ? `<p class="coupon-error" role="alert">${message}</p>` : ""}
    </div>`;
  }

  function itemEditors(id) {
    return (openEditors.has(`note-${id}`) ? noteEditor(id) : "") +
      (openEditors.has(`coupon-${id}`) ? couponEditor(id) : "");
  }

  const isCartPage = document.body.dataset.page === "cart";

  /** Carrito vacío: solo el ícono, el mensaje y el botón para volver a la tienda */
  function emptyCart() {
    const backButton = isCartPage
      ? `<a class="checkout cart-empty-btn" href="tienda.html">Volver a la tienda</a>`
      : `<button class="checkout cart-empty-btn" type="button" data-close>Volver a la tienda</button>`;
    return `<div class="cart-empty">
      <span class="cart-empty-icon" aria-hidden="true"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h13l-1.5 9h-10z"/><path d="M6 7 5 4H2"/><circle cx="9" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/><path d="m10.5 9.5 4 4M14.5 9.5l-4 4"/></svg></span>
      <p>Tu carrito está vacío</p>
      ${backButton}
    </div>`;
  }

  function renderItems(ids) {
    // Totales, botones y resumen solo se muestran si hay productos
    document.querySelectorAll("[data-cart-full]").forEach(element => { element.hidden = !ids.length; });
    byId("cart-items").innerHTML = ids.length
      ? ids.map(id => {
          const product = V.products.findById(id);
          return V.components.lineItem(product, {
            detail: `${formatPrice(product.finalPrice)} c/u`,
            info: itemInfo(id),
            action: itemActions(id, product.name),
            extra: itemEditors(id),
          });
        }).join("")
      : emptyCart();
  }

  function renderTotals(ids) {
    const subtotal = sumOf(ids, lineSubtotal);
    const discount = sumOf(ids, lineDiscount);
    const afterDiscount = subtotal - discount;
    const shipping = shippingFor(afterDiscount);

    byId("sub").textContent = formatPrice(subtotal);
    byId("discount-row").hidden = !discount;
    byId("discount").textContent = `−${formatPrice(discount)}`;
    byId("ship").textContent = !subtotal ? "—" : shipping ? formatPrice(shipping) : "Gratis";
    byId("total").textContent = formatPrice(afterDiscount + shipping);
    byId("ship-bar").style.width = Math.min(100, (afterDiscount / FREE_SHIPPING_FROM) * 100) + "%";
    byId("ship-msg").textContent = shippingMessage(afterDiscount);
    byId("checkout").disabled = !subtotal;
  }

  function render() {
    const ids = productIds();
    renderItems(ids);
    renderTotals(ids);
    V.features.counters.update();
  }

  function save() {
    V.state.saveCart();
    render();
  }

  /* ---------- Acciones ---------- */

  function add(id, quantity = 1) {
    cart[id] = (cart[id] || 0) + quantity;
    save();
    V.ui.toast(`${V.products.findById(id).name} agregado al carrito`);
  }

  function forget(id) {
    delete cart[id];
    delete cartExtras[id];
    delete couponMessages[id];
    openEditors.delete(`note-${id}`);
    openEditors.delete(`coupon-${id}`);
  }

  function remove(id) {
    const { name } = V.products.findById(id);
    forget(id);
    save();
    V.ui.toast(`${name} eliminado del carrito`);
  }

  function changeQuantity(id, delta) {
    cart[id] += delta;
    if (cart[id] <= 0) forget(id);
    save();
  }

  function setExtra(id, key, value) {
    cartExtras[id] = { ...extrasOf(id), [key]: value };
    if (!value) delete cartExtras[id][key];
    if (!Object.keys(cartExtras[id]).length) delete cartExtras[id];
  }

  function toggleEditor(id, tool) {
    const key = `${tool}-${id}`;
    if (openEditors.has(key)) openEditors.delete(key);
    else openEditors.add(key);
    render();
    if (openEditors.has(key)) byId(`${tool}-input-${id}`)?.focus();
  }

  function applyCoupon(id, rawCode) {
    const code = rawCode.trim().toUpperCase();
    if (!code) return;
    if (!V.data.COUPONS[code]) {
      couponMessages[id] = "Ese cupón no existe o ya venció. Revisa el código.";
      render();
      const input = byId(`coupon-input-${id}`);
      input.value = rawCode;
      input.focus();
      return;
    }
    delete couponMessages[id];
    setExtra(id, "coupon", code);
    save();
    V.ui.toast(`Cupón ${code} aplicado`);
  }

  function removeCoupon(id) {
    setExtra(id, "coupon", null);
    save();
    byId(`coupon-input-${id}`)?.focus();
  }

  /** La nota se guarda al escribir, sin volver a dibujar (no se pierde el cursor) */
  function saveNote(textarea) {
    const id = Number(textarea.dataset.note);
    setExtra(id, "note", textarea.value.trim() ? textarea.value : null);
    V.state.saveCart();
    const button = document.querySelector(`[data-tool="note"][data-id="${id}"]`);
    if (button) button.classList.toggle("has-value", Boolean(textarea.value.trim()));
  }

  function onItemsClick(event) {
    const target = event.target.closest("[data-remove],[data-q],[data-tool],[data-coupon-remove]");
    if (!target) return;
    const { dataset } = target;
    if (dataset.remove) remove(Number(dataset.remove));
    else if (dataset.q) changeQuantity(Number(dataset.id), Number(dataset.q));
    else if (dataset.tool) toggleEditor(Number(dataset.id), dataset.tool);
    else if (dataset.couponRemove) removeCoupon(Number(dataset.couponRemove));
  }

  function init() {
    const open = () => V.ui.panels.openPanel("cart");
    byId("open-cart")?.addEventListener("click", open);
    byId("bn-cart")?.addEventListener("click", open);

    const items = byId("cart-items");
    items.addEventListener("click", onItemsClick);
    items.addEventListener("input", event => {
      if (event.target.matches("[data-note]")) saveNote(event.target);
    });
    items.addEventListener("submit", event => {
      const form = event.target.closest("[data-coupon-form]");
      if (!form) return;
      event.preventDefault();
      applyCoupon(Number(form.dataset.couponForm), form.elements.code.value);
    });

    byId("checkout").addEventListener("click", () => {
      V.ui.toast("Prototipo: aquí se abre el formulario de contra entrega");
    });
  }

  V.features.cart = { init, render, add };
})(window.Vitalion);
