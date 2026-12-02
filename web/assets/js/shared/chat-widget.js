/**
 * Componente: chat directo con el cliente.
 * Responde al instante las dudas frecuentes y pasa la conversación a un asesor
 * por WhatsApp con los mensajes del cliente ya escritos.
 * La conversación se conserva al pasar del inicio a la tienda (misma pestaña).
 */
window.Vitalion = window.Vitalion || {};

(function (V) {
  "use strict";

  const STORAGE_KEY = "vit-chat";
  const SEEN_KEY = "vit-chat-seen";
  const TYPING_DELAY_MS = 700;

  const GREETING = "¡Hola! 👋 Somos el equipo Vitalion. ¿En qué te podemos ayudar hoy?";
  const HANDOFF = "¡Gracias por escribirnos! Para darte una respuesta personal, continúa con un asesor por WhatsApp: tu mensaje ya va escrito.";
  const DEFAULT_WHATSAPP_TEXT = "Hola Vitalion 👋 Quiero más información.";

  // El orden importa: se usa el primer tema cuyas palabras clave aparezcan
  const TOPICS = [
    {
      label: "Estado de mi pedido",
      keywords: ["pedido", "guia", "rastre", "orden", "no ha llegado", "cuando llega"],
      answer: "Escríbenos por WhatsApp tu nombre y ciudad, y te enviamos el número de guía para que sigas tu pedido.",
    },
    {
      label: "Envíos y pagos",
      keywords: ["envio", "enviar", "pago", "pagar", "contra entrega", "costo", "domicilio", "tarjeta", "efectivo", "demora", "tarda"],
      answer: "Enviamos a toda Colombia en 2 a 5 días hábiles. Pagas en efectivo cuando recibes el pedido y el envío es gratis en compras desde $150.000.",
    },
    {
      label: "Cambios y devoluciones",
      keywords: ["devol", "cambio", "cambiar", "retracto", "garantia", "reembolso", "danado", "vencido"],
      answer: "Tienes 5 días hábiles después de la entrega para retractarte, si el producto está sellado. Si llegó dañado o vencido, lo cambiamos sin costo. Los detalles están en nuestras políticas.",
    },
    {
      label: "Quiero asesoría",
      keywords: ["asesor", "recomiend", "producto", "suplement", "dormir", "sueno", "defensa", "piel", "cabello", "energia", "colageno", "magnesio", "peso", "precio"],
      answer: "¡Con gusto! Cuéntanos qué buscas (por ejemplo: dormir mejor, defensas, piel o energía) y un asesor te recomienda la mejor opción por WhatsApp.",
    },
  ];

  const session = {
    get(key, fallback) {
      try { return JSON.parse(sessionStorage.getItem(key)) ?? fallback; } catch (error) { return fallback; }
    },
    set(key, value) {
      try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* sin almacenamiento */ }
    },
  };

  const normalize = text => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const findTopic = text => TOPICS.find(topic => topic.keywords.some(keyword => normalize(text).includes(keyword)));
  const prefersFinePointer = () => window.matchMedia("(pointer: fine)").matches;

  const messages = session.get(STORAGE_KEY, []);
  const ui = buildWidget();

  /* ---------- Construcción ---------- */

  function buildWidget() {
    const root = document.createElement("div");
    root.className = "chat";
    root.innerHTML = `
      <section class="chat-window" id="chat-window" role="dialog" aria-labelledby="chat-title" hidden>
        <header class="chat-head">
          <span class="chat-avatar"><img src="assets/img/favicon.svg" alt="" width="26" height="26"></span>
          <div class="chat-title"><b id="chat-title">Vitalion</b><small><i class="chat-dot" aria-hidden="true"></i>Asesoría personal por WhatsApp</small></div>
          <button class="chat-close" type="button" aria-label="Cerrar chat">${V.icons.close(20)}</button>
        </header>
        <div class="chat-log" aria-live="polite"></div>
        <div class="chat-quick" role="group" aria-label="Preguntas rápidas"></div>
        <a class="chat-whatsapp" target="_blank" rel="noopener">${V.icons.whatsapp(18)}Continuar en WhatsApp</a>
        <form class="chat-form">
          <label class="sr-only" for="chat-input">Escribe tu mensaje</label>
          <input id="chat-input" type="text" autocomplete="off" maxlength="500" placeholder="Escribe tu mensaje…">
          <button type="submit" aria-label="Enviar mensaje">${V.icons.send(20)}</button>
        </form>
      </section>
      <button class="chat-launcher" type="button" aria-controls="chat-window" aria-expanded="false" aria-label="Abrir chat con Vitalion">
        <span class="chat-icon chat-icon--open">${V.icons.chat(26)}</span>
        <span class="chat-icon chat-icon--close">${V.icons.close(24)}</span>
        <span class="chat-badge" aria-hidden="true">1</span>
      </button>`;
    document.body.appendChild(root);

    const find = selector => root.querySelector(selector);
    return {
      window: find(".chat-window"),
      log: find(".chat-log"),
      quick: find(".chat-quick"),
      whatsapp: find(".chat-whatsapp"),
      form: find(".chat-form"),
      input: find("#chat-input"),
      launcher: find(".chat-launcher"),
      badge: find(".chat-badge"),
      close: find(".chat-close"),
    };
  }

  /* ---------- Mensajes ---------- */

  function bubble({ from, text }) {
    const element = document.createElement("p");
    element.className = `chat-msg chat-msg--${from}`;
    element.textContent = text;
    return element;
  }

  const scrollToEnd = () => { ui.log.scrollTop = ui.log.scrollHeight; };

  function addMessage(from, text) {
    const message = { from, text };
    messages.push(message);
    session.set(STORAGE_KEY, messages);
    ui.log.appendChild(bubble(message));
    scrollToEnd();
    updateWhatsAppLink();
  }

  function botReply(text) {
    const typing = document.createElement("p");
    typing.className = "chat-msg chat-msg--bot chat-typing";
    typing.setAttribute("aria-label", "Escribiendo");
    typing.innerHTML = "<i></i><i></i><i></i>";
    ui.log.appendChild(typing);
    scrollToEnd();

    setTimeout(() => {
      typing.remove();
      addMessage("bot", text);
    }, TYPING_DELAY_MS);
  }

  function handleUserMessage(text) {
    addMessage("user", text);
    const topic = findTopic(text);
    botReply(topic ? topic.answer : HANDOFF);
  }

  /* ---------- WhatsApp ---------- */

  function whatsappText() {
    const userLines = messages.filter(message => message.from === "user").map(message => message.text);
    return userLines.length ? `Hola Vitalion 👋\n${userLines.join("\n")}` : DEFAULT_WHATSAPP_TEXT;
  }

  function updateWhatsAppLink() {
    ui.whatsapp.href = `https://wa.me/${V.site.whatsappNumber}?text=${encodeURIComponent(whatsappText())}`;
  }

  /* ---------- Abrir / cerrar ---------- */

  function setOpen(isOpen) {
    ui.window.hidden = !isOpen;
    ui.launcher.classList.toggle("is-open", isOpen);
    ui.launcher.setAttribute("aria-expanded", String(isOpen));
    ui.launcher.setAttribute("aria-label", isOpen ? "Cerrar chat" : "Abrir chat con Vitalion");
    if (!isOpen) return;

    ui.badge.hidden = true;
    session.set(SEEN_KEY, true);
    if (!messages.length) addMessage("bot", GREETING);
    scrollToEnd();
    if (prefersFinePointer()) ui.input.focus();
  }

  const isOpen = () => !ui.window.hidden;

  /* ---------- Inicio ---------- */

  function renderQuickReplies() {
    TOPICS.forEach(topic => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chat-chip";
      chip.textContent = topic.label;
      chip.addEventListener("click", () => {
        addMessage("user", topic.label);
        botReply(topic.answer);
      });
      ui.quick.appendChild(chip);
    });
  }

  function init() {
    ui.log.replaceChildren(...messages.map(bubble));
    ui.badge.hidden = session.get(SEEN_KEY, false);
    renderQuickReplies();
    updateWhatsAppLink();

    ui.launcher.addEventListener("click", () => setOpen(!isOpen()));
    ui.close.addEventListener("click", () => { setOpen(false); ui.launcher.focus(); });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && isOpen()) setOpen(false);
    });

    ui.form.addEventListener("submit", event => {
      event.preventDefault();
      const text = ui.input.value.trim();
      if (!text) return;
      ui.input.value = "";
      handleUserMessage(text);
    });
  }

  init();
})(window.Vitalion);
