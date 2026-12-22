const rules = {
  name: { label: "name", validate: (value) => value.trim().length >= 2 || "Please enter at least 2 characters." },
  email: { label: "email address", validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || "Enter a valid email address." },
  subject: { label: "subject", validate: (value) => value.trim().length >= 3 || "Please enter at least 3 characters." },
  message: { label: "message", validate: (value) => value.trim().length >= 20 || "Please add at least 20 characters." }
};

function setError(input, message) {
  input.setAttribute("aria-invalid", message ? "true" : "false");
  const error = document.querySelector(`#${input.name}-error`);
  if (error) error.textContent = message;
  return !message;
}

export function initContact(profile) {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const status = document.querySelector("#form-status");
  const message = form.elements.message;
  const count = document.querySelector("#message-count");

  message.addEventListener("input", () => { count.textContent = `${message.value.length} / 5000`; });
  Object.entries(rules).forEach(([name, rule]) => {
    const input = form.elements[name];
    input.addEventListener("blur", () => setError(input, rule.validate(input.value) === true ? "" : rule.validate(input.value)));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") setError(input, rule.validate(input.value) === true ? "" : rule.validate(input.value));
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = Object.entries(rules).map(([name, rule]) => {
      const input = form.elements[name];
      const result = rule.validate(input.value);
      return { input, valid: setError(input, result === true ? "" : result) };
    });
    const invalid = fields.find((field) => !field.valid);
    if (invalid) {
      invalid.input.focus();
      status.textContent = "Please correct the highlighted fields before continuing.";
      status.dataset.state = "error";
      return;
    }

    if (profile.contactEndpoint) {
      status.textContent = "A submission service is configured, but this static demo does not send messages. Connect a trusted form endpoint in js/contact.js before enabling delivery.";
      status.dataset.state = "error";
      return;
    }

    const values = new FormData(form);
    const recipient = profile.email;
    if (!recipient || recipient === "hello@example.com") {
      status.textContent = "Update your email address in data/profile.json before using this form.";
      status.dataset.state = "error";
      return;
    }
    const subject = encodeURIComponent(String(values.get("subject")).trim());
    const body = encodeURIComponent(`From: ${String(values.get("name")).trim()} (${String(values.get("email")).trim()})\n\n${String(values.get("message")).trim()}`);
    const button = form.querySelector('[type="submit"]');
    const label = button.querySelector(".submit-label");
    button.disabled = true;
    label.textContent = "Opening email…";
    status.textContent = "Your email app should open with this message ready to review. This website has not sent it.";
    status.dataset.state = "success";
    window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${subject}&body=${body}`;
    window.setTimeout(() => {
      button.disabled = false;
      label.textContent = "Prepare email";
    }, 1400);
  });
}
