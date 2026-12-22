// Maple Ridge Home Services - navigation, FAQ accordion and quote form validation.

(function () {
  "use strict";

  // Mobile menu -------------------------------------------------------------

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var desktop = window.matchMedia("(min-width: 900px)");

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Close the menu after picking a link on small screens.
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") && !desktop.matches) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!desktop.matches && !event.target.closest(".site-header")) setMenu(false);
    });

    desktop.addEventListener("change", function () {
      setMenu(false);
    });
  }

  // FAQ accordion -----------------------------------------------------------

  var questions = document.querySelectorAll(".faq-question");

  questions.forEach(function (button) {
    button.addEventListener("click", function () {
      var expanded = button.getAttribute("aria-expanded") === "true";
      var answer = document.getElementById(button.getAttribute("aria-controls"));

      // Only one answer open at a time keeps the list tidy on phones.
      questions.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        var panel = document.getElementById(other.getAttribute("aria-controls"));
        if (panel) panel.hidden = true;
      });

      if (!expanded && answer) {
        button.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });

  // Quote form --------------------------------------------------------------

  var form = document.getElementById("quote-form");
  var success = document.getElementById("form-success");
  var resetButton = document.getElementById("reset-form");
  var dateInput = document.getElementById("date");

  function todayISO() {
    var now = new Date();
    var offset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offset).toISOString().slice(0, 10);
  }

  // Don't let people pick a date that has already passed.
  if (dateInput) dateInput.min = todayISO();

  var rules = {
    name: function (value) {
      if (!value) return "Please enter your name.";
      if (value.length < 2) return "That name looks a bit short.";
      return "";
    },
    phone: function (value) {
      if (!value) return "Please enter a phone number.";
      var digits = value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) return "Enter a phone number with area code.";
      if (!/^[\d\s()+.\-]+$/.test(value)) return "Use only numbers, spaces, brackets or dashes.";
      return "";
    },
    email: function (value) {
      if (!value) return "Please enter your email.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "Enter a valid email address.";
      return "";
    },
    service: function (value) {
      return value ? "" : "Please choose a service.";
    },
    date: function (value) {
      if (value && value < todayISO()) return "Pick today or a later date.";
      return "";
    },
    details: function (value) {
      if (!value) return "Tell us a little about the job.";
      if (value.length < 10) return "A few more details will help us quote accurately.";
      return "";
    },
    consent: function (value, field) {
      return field.checked ? "" : "Please agree to be contacted so we can reply.";
    }
  };

  function showError(field, message) {
    var error = document.getElementById(field.id + "-error");
    field.classList.toggle("is-invalid", Boolean(message));
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message;
    return !message;
  }

  function validateField(field) {
    var rule = rules[field.name];
    if (!rule) return true;
    var value = field.type === "checkbox" ? field.checked : field.value.trim();
    return showError(field, rule(value, field));
  }

  if (form) {
    Object.keys(rules).forEach(function (name) {
      var field = form.elements[name];
      if (!field) return;
      var eventName = field.tagName === "SELECT" || field.type === "checkbox" || field.type === "date" ? "change" : "blur";
      field.addEventListener(eventName, function () {
        validateField(field);
      });
      field.addEventListener("input", function () {
        if (field.classList.contains("is-invalid")) validateField(field);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalid = null;
      Object.keys(rules).forEach(function (name) {
        var field = form.elements[name];
        if (field && !validateField(field) && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var data = {
        name: form.elements.name.value.trim(),
        service: form.elements.service.value,
        date: form.elements.date.value,
        time: form.elements.time.value
      };

      // In a real project this is where the form data would be sent,
      // for example with fetch() to a form handler or email service.
      showConfirmation(data);
    });
  }

  function formatDate(iso) {
    if (!iso) return "";
    var parts = iso.split("-").map(Number);
    var date = new Date(parts[0], parts[1] - 1, parts[2]);
    return date.toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric" });
  }

  function showConfirmation(data) {
    if (!success) return;
    var firstName = data.name.split(/\s+/)[0];
    document.getElementById("success-name").textContent = firstName;

    var summary = "We received your request for " + data.service.toLowerCase() + ".";
    if (data.date) {
      summary = "We received your request for " + data.service.toLowerCase() +
        " on " + formatDate(data.date) + (data.time ? ", " + data.time.toLowerCase() : "") + ".";
    }
    document.getElementById("success-summary").textContent = summary;

    form.hidden = true;
    success.hidden = false;
    success.focus();
  }

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      form.reset();
      form.querySelectorAll(".is-invalid").forEach(function (field) {
        field.classList.remove("is-invalid");
        field.removeAttribute("aria-invalid");
      });
      form.querySelectorAll(".field-error").forEach(function (error) {
        error.textContent = "";
      });
      success.hidden = true;
      form.hidden = false;
      form.elements.name.focus();
    });
  }

  // Footer year -------------------------------------------------------------

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
