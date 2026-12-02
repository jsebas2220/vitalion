/**
 * Formulario de contacto (prototipo: valida pero no envía datos).
 */
(function () {
  "use strict";

  const PHONE_PATTERN = /^[0-9+\s-]{7,}$/;

  const form = document.getElementById("contact-form");
  if (!form) return;

  const errorBox = document.getElementById("f-err");
  const successBox = document.getElementById("f-ok-msg");
  const valueOf = id => document.getElementById(id).value.trim();

  function findMissingFields({ name, phone, message, consent }) {
    const missing = [];
    if (!name) missing.push("tu nombre");
    if (!PHONE_PATTERN.test(phone)) missing.push("un celular válido");
    if (!message) missing.push("tu mensaje");
    if (!consent) missing.push("la autorización de datos");
    return missing;
  }

  function showError(missing) {
    errorBox.textContent = "Falta " + missing.join(", ") + ".";
    errorBox.hidden = false;
    successBox.hidden = true;
  }

  function showSuccess(name) {
    const firstName = name.split(" ")[0];
    errorBox.hidden = true;
    successBox.textContent = `Gracias, ${firstName}. Este es un prototipo: en la web publicada tu mensaje llegará a nuestro correo y te responderemos por WhatsApp.`;
    successBox.hidden = false;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    const fields = {
      name: valueOf("f-name"),
      phone: valueOf("f-phone"),
      message: valueOf("f-msg"),
      consent: document.getElementById("f-ok").checked,
    };

    const missing = findMissingFields(fields);
    if (missing.length) {
      showError(missing);
      return;
    }

    showSuccess(fields.name);
    form.reset();
  });
})();
