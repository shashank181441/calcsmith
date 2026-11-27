// MakerCost browser runtime. Handles typed fields, repeatable rows and live results.
(function () {
  "use strict";

  function setupThemeToggle() {
    var root = document.documentElement;
    var button = document.querySelector("[data-theme-toggle]");
    var icon = document.querySelector("[data-theme-icon]");
    var label = document.querySelector("[data-theme-label]");
    if (!button) return;
    function apply(theme, persist) {
      var selected = theme === "dark" ? "dark" : "light";
      root.dataset.theme = selected;
      if (icon) icon.textContent = selected === "dark" ? "☀" : "☾";
      if (label) label.textContent = selected === "dark" ? "Light mode" : "Dark mode";
      button.setAttribute("aria-label", selected === "dark" ? "Switch to light theme" : "Switch to dark theme");
      if (persist) {
        try { localStorage.setItem("makercost-theme", selected); } catch (_) {}
      }
    }
    function syncFromStorage() {
      var saved = null;
      try { saved = localStorage.getItem("makercost-theme"); } catch (_) {}
      if (saved === "light" || saved === "dark") {
        apply(saved, false);
      }
    }
    // A page restored with the browser Back button may come from the
    // back-forward cache. Its DOM can contain an older theme than storage.
    // Re-read the saved preference whenever the page is shown again.
    syncFromStorage();
    window.addEventListener("pageshow", syncFromStorage);
    // Keep multiple open tabs/windows in sync as well.
    window.addEventListener("storage", function (event) {
      if (event.key === "makercost-theme") {
        if (event.newValue === "light" || event.newValue === "dark") {
          apply(event.newValue, false);
        }
      }
    });
    button.addEventListener("click", function () {
      apply(root.dataset.theme === "dark" ? "light" : "dark", true);
    });
  }
  setupThemeToggle();

  function setupCalculatorSearch() {
    var input = document.querySelector("[data-calculator-search]");
    if (!input) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-calculator-card]"));
    var sections = Array.prototype.slice.call(document.querySelectorAll("[data-calculator-section]"));
    var empty = document.querySelector("[data-search-empty]");
    var clear = document.querySelector("[data-clear-search]");

    function filter() {
      var query = input.value.trim().toLocaleLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var matches = !query || (card.getAttribute("data-search") || "").indexOf(query) !== -1;
        card.hidden = !matches;
        if (matches) visible += 1;
      });
      sections.forEach(function (section) {
        var hasVisibleCard = section.querySelector("[data-calculator-card]:not([hidden])");
        section.hidden = !!query && !hasVisibleCard;
      });
      if (empty) empty.hidden = visible !== 0;
    }

    input.addEventListener("input", filter);
    if (clear) clear.addEventListener("click", function () {
      input.value = "";
      filter();
      input.focus();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        var target = event.target;
        var typing = target && (target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName));
        if (!typing) {
          event.preventDefault();
          input.focus();
        }
      }
      if (event.key === "Escape" && document.activeElement === input && input.value) {
        input.value = "";
        filter();
      }
    });
  }
  setupCalculatorSearch();

  function escapeText(value) {
    return String(value == null ? "" : value);
  }

  function numberValue(raw) {
    if (raw === "" || raw == null) return null;
    var n = Number(String(raw).trim().replace(",", "."));
    return Number.isFinite(n) ? n : null;
  }

  function makeFieldControl(field, prefix) {
    var wrap = document.createElement("div");
    wrap.className = "repeatable-control";
    var id = prefix + "-" + field.id;
    var label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = field.label;
    wrap.appendChild(label);

    var control;
    if (field.type === "select") {
      control = document.createElement("select");
      (field.options || []).forEach(function (option) {
        var opt = document.createElement("option");
        opt.value = option.value;
        opt.textContent = option.label;
        control.appendChild(opt);
      });
      if (field.default != null) control.value = String(field.default);
    } else {
      control = document.createElement("input");
      control.type = field.type === "text" ? "text" : "number";
      if (field.type === "number") {
        control.step = field.step || "any";
        if (field.min != null) control.min = field.min;
        if (field.max != null) control.max = field.max;
      }
      if (field.placeholder) control.placeholder = field.placeholder;
      if (field.default != null) control.value = field.default;
    }
    control.id = id;
    control.dataset.subfield = field.id;
    wrap.appendChild(control);
    return wrap;
  }

  function addRepeatableRow(form, field) {
    var container = form.querySelector('[data-rows="' + field.id + '"]');
    if (!container) return;
    var rowIndex = Number(container.dataset.nextIndex || 0);
    container.dataset.nextIndex = String(rowIndex + 1);
    var row = document.createElement("div");
    row.className = "repeatable-row";
    row.dataset.row = String(rowIndex);
    var controls = document.createElement("div");
    controls.className = "repeatable-controls";
    field.subFields.forEach(function (subField) {
      controls.appendChild(makeFieldControl(subField, field.id + "-" + rowIndex));
    });
    row.appendChild(controls);
    var actions = document.createElement("div");
    actions.className = "repeatable-actions";
    var remove = document.createElement("button");
    remove.type = "button";
    remove.className = "button button-remove";
    remove.textContent = "Remove";
    remove.addEventListener("click", function () {
      row.remove();
      form.dispatchEvent(new Event("input", { bubbles: true }));
    });
    actions.appendChild(remove);
    row.appendChild(actions);
    container.appendChild(row);
    form.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function formatValue(value, format, locale, currency) {
    if (typeof value === "string") return value;
    if (typeof value !== "number" || !Number.isFinite(value)) return "—";
    try {
      if (format === "currency") {
        return new Intl.NumberFormat(locale, { style: "currency", currency: currency || "USD", maximumFractionDigits: 2 }).format(value);
      }
      if (format === "percent") {
        return new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2 }).format(value);
      }
      if (format === "integer") {
        return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value);
      }
      return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value);
    } catch (_) {
      return value.toFixed(2) + (format === "currency" ? " " + (currency || "USD") : "");
    }
  }

  function renderResults(out, rows, cfg, values) {
    out.replaceChildren();
    if (!rows || !rows.length) {
      out.classList.remove("on");
      return;
    }
    var heading = document.createElement("h2");
    heading.className = "results-title";
    heading.textContent = "Costing results";
    out.appendChild(heading);
    rows.forEach(function (item, index) {
      var row = document.createElement("div");
      row.className = "result-row" + (index === 0 ? " result-primary" : "");
      var label = document.createElement("span");
      label.className = "result-label";
      label.textContent = escapeText(item.label);
      var value = document.createElement("strong");
      value.className = "result-value";
      value.textContent = formatValue(item.value, item.format, cfg.locale || "en-US", values.currency || cfg.currency || "USD");
      row.append(label, value);
      if (item.hint) {
        var hint = document.createElement("small");
        hint.className = "result-hint";
        hint.textContent = item.hint;
        row.appendChild(hint);
      }
      out.appendChild(row);
    });
    out.classList.add("on");
  }

  function setup(form) {
    var cfg;
    try { cfg = JSON.parse(form.getAttribute("data-config")); } catch (_) { return; }
    var formula = (window.CalcSmith && window.CalcSmith.formulas || {})[cfg.slug];
    if (typeof formula !== "function") {
      console.error("MakerCost formula missing:", cfg.slug);
      return;
    }
    var out = form.querySelector(".results");

    (cfg.fields || []).filter(function (f) { return f.type === "repeatable"; }).forEach(function (field) {
      var add = form.querySelector('[data-add="' + field.id + '"]');
      if (add) add.addEventListener("click", function () { addRepeatableRow(form, field); });
    });

    function updatePricingFields() {
      var modeEl = form.querySelector("#pricingMode");
      if (!modeEl) return;
      var mode = modeEl.value;
      [["markupPct", "markup"], ["marginPct", "margin"], ["manualPrice", "manual"]].forEach(function (entry) {
        var wrapper = form.querySelector('[data-field="' + entry[0] + '"]');
        if (wrapper) {
          var visible = mode === entry[1];
          wrapper.hidden = !visible;
          var input = wrapper.querySelector("input");
          if (input) input.required = visible;
        }
      });
    }

    function collectValues() {
      var values = {};
      var incomplete = false;
      (cfg.fields || []).forEach(function (field) {
        if (field.type === "repeatable") {
          var container = form.querySelector('[data-rows="' + field.id + '"]');
          var entries = [];
          if (container) {
            Array.from(container.querySelectorAll(".repeatable-row")).forEach(function (row) {
              var entry = {};
              var hasValue = false;
              field.subFields.forEach(function (sub) {
                var control = row.querySelector('[data-subfield="' + sub.id + '"]');
                var raw = control ? control.value : "";
                if (String(raw).trim() !== "") hasValue = true;
                if (sub.type === "number") {
                  var n = numberValue(raw);
                  entry[sub.id] = n;
                  if (raw !== "" && n == null) incomplete = true;
                } else {
                  entry[sub.id] = raw;
                }
              });
              if (hasValue) {
                field.subFields.forEach(function (sub) {
                  if (sub.required !== false && (entry[sub.id] == null || String(entry[sub.id]).trim() === "")) incomplete = true;
                });
                entries.push(entry);
              }
            });
          }
          values[field.id] = entries;
          return;
        }
        var control = form.querySelector("#" + field.id);
        if (!control) return;
        if (field.type === "select" || field.type === "text") {
          values[field.id] = control.value.trim ? control.value.trim() : control.value;
          if (field.required !== false && !control.closest("[hidden]") && !String(values[field.id]).trim()) incomplete = true;
        } else {
          var n = numberValue(control.value);
          values[field.id] = n;
          if (field.required !== false && !control.closest("[hidden]") && n == null) incomplete = true;
          if (n != null && control.min !== "" && n < Number(control.min)) incomplete = true;
          if (n != null && control.max !== "" && n > Number(control.max)) incomplete = true;
        }
      });
      return { values: values, incomplete: incomplete };
    }

    function compute() {
      updatePricingFields();
      var collected = collectValues();
      var values = collected.values;
      if (collected.incomplete) {
        out.replaceChildren();
        out.classList.remove("on");
        return;
      }
      var repeatableFields = (cfg.fields || []).filter(function (f) { return f.type === "repeatable"; });
      var hasAnyRepeatableCost = repeatableFields.length === 0 || repeatableFields.some(function (f) {
        return (values[f.id] || []).length > 0;
      });
      if (!hasAnyRepeatableCost) {
        out.replaceChildren();
        out.classList.remove("on");
        return;
      }
      var rows;
      try { rows = formula(values); }
      catch (error) { rows = [{ label: "Calculation error", value: error.message || "Please check your inputs." }]; }
      renderResults(out, rows, cfg, values);
    }

    form.addEventListener("input", compute);
    form.addEventListener("change", compute);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      compute();
      if (!out.classList.contains("on")) {
        var notice = document.createElement("p");
        notice.className = "validation-message";
        notice.textContent = "Complete the required fields and add at least one row to each cost table.";
        out.replaceChildren(notice);
        out.classList.add("on");
      }
    });
    var reset = form.querySelector("[data-reset]");
    if (reset) reset.addEventListener("click", function () {
      form.reset();
      form.querySelectorAll(".repeatable-rows").forEach(function (node) { node.replaceChildren(); });
      compute();
    });
    updatePricingFields();
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".calc-form").forEach(setup);
  });
})();
