// MakerCost browser runtime. Handles typed fields, repeatable rows and live results.
(function () {
  "use strict";

  var languages = {
    en: { locale:"en-US", dir:"ltr", calculate:"Calculate", reset:"Reset", add:"Add", remove:"Remove", costingResults:"Costing results", darkMode:"Dark mode", lightMode:"Light mode", guides:"Guides", fields:{
      producedQty:"Total quantity produced", defectiveQty:"Defective quantity", currency:"Currency (ISO code)", materials:"Materials", packaging:"Packaging", labor:"Labor", overhead:"Overhead (flat amount)", utilities:"Utilities (flat amount)", misc:"Miscellaneous expenses", pricingMode:"Pricing method", markupPct:"Markup percentage", marginPct:"Target margin percentage", manualPrice:"Manual selling price per unit", mode:"What do you want to know?", x:"X", y:"Y", bill:"Bill amount", pct:"Tip percentage", people:"Split between", principal:"Starting amount", rate:"Annual interest rate", years:"Years", freq:"Compounding frequency"
    }},
    "zh-CN": { locale:"zh-CN", dir:"ltr", calculate:"计算", reset:"重置", add:"添加", remove:"移除", costingResults:"计算结果", darkMode:"深色模式", lightMode:"浅色模式", guides:"指南", fields:{
      producedQty:"生产总量", defectiveQty:"不合格数量", currency:"货币（ISO代码）", materials:"材料", packaging:"包装", labor:"人工", overhead:"间接费用（固定金额）", utilities:"水电费（固定金额）", misc:"其他费用", pricingMode:"定价方式", markupPct:"加价百分比", marginPct:"目标利润率", manualPrice:"每件手动售价", mode:"您想知道什么？", x:"X", y:"Y", bill:"账单金额", pct:"小费百分比", people:"分摊人数", principal:"本金", rate:"年利率", years:"年数", freq:"复利频率"
    }},
    "zh-TW": { locale:"zh-TW", dir:"ltr", calculate:"計算", reset:"重設", add:"新增", remove:"移除", costingResults:"計算結果", darkMode:"深色模式", lightMode:"淺色模式", guides:"指南", fields:{
      producedQty:"生產總量", defectiveQty:"不良品數量", currency:"貨幣（ISO代碼）", materials:"材料", packaging:"包裝", labor:"人工", overhead:"間接費用（固定金額）", utilities:"水電費（固定金額）", misc:"其他費用", pricingMode:"定價方式", markupPct:"加價百分比", marginPct:"目標利潤率", manualPrice:"每件手動售價", mode:"您想知道什麼？", x:"X", y:"Y", bill:"帳單金額", pct:"小費百分比", people:"分攤人數", principal:"本金", rate:"年利率", years:"年數", freq:"複利頻率"
    }},
    es: { locale:"es-ES", dir:"ltr", calculate:"Calcular", reset:"Restablecer", add:"Añadir", remove:"Eliminar", costingResults:"Resultados", darkMode:"Modo oscuro", lightMode:"Modo claro", guides:"Guías", fields:{
      producedQty:"Cantidad total producida", defectiveQty:"Cantidad defectuosa", currency:"Moneda (código ISO)", materials:"Materiales", packaging:"Embalaje", labor:"Mano de obra", overhead:"Gastos generales", utilities:"Servicios públicos", misc:"Gastos varios", pricingMode:"Método de precio", markupPct:"Porcentaje de margen", marginPct:"Margen objetivo", manualPrice:"Precio de venta manual", mode:"¿Qué quieres saber?", x:"X", y:"Y", bill:"Importe de la cuenta", pct:"Porcentaje de propina", people:"Dividir entre", principal:"Importe inicial", rate:"Tipo de interés anual", years:"Años", freq:"Frecuencia de capitalización"
    }},
    ar: { locale:"ar", dir:"rtl", calculate:"احسب", reset:"إعادة تعيين", add:"إضافة", remove:"إزالة", costingResults:"نتائج التكلفة", darkMode:"الوضع الداكن", lightMode:"الوضع الفاتح", guides:"الأدلة", fields:{
      producedQty:"إجمالي الكمية المنتجة", defectiveQty:"الكمية المعيبة", currency:"العملة (رمز ISO)", materials:"المواد", packaging:"التغليف", labor:"العمالة", overhead:"التكاليف العامة", utilities:"المرافق", misc:"مصاريف متنوعة", pricingMode:"طريقة التسعير", markupPct:"نسبة الزيادة", marginPct:"نسبة الربح المستهدفة", manualPrice:"سعر البيع اليدوي للوحدة", mode:"ماذا تريد أن تعرف؟", x:"س", y:"ص", bill:"قيمة الفاتورة", pct:"نسبة الإكرامية", people:"تقسيم على", principal:"المبلغ الأساسي", rate:"معدل الفائدة السنوي", years:"سنوات", freq:"تكرار احتساب الفائدة"
    }},
    pt: { locale:"pt-BR", dir:"ltr", calculate:"Calcular", reset:"Redefinir", add:"Adicionar", remove:"Remover", costingResults:"Resultados", darkMode:"Modo escuro", lightMode:"Modo claro", guides:"Guias", fields:{
      producedQty:"Quantidade total produzida", defectiveQty:"Quantidade defeituosa", currency:"Moeda (código ISO)", materials:"Materiais", packaging:"Embalagem", labor:"Mão de obra", overhead:"Despesas gerais", utilities:"Serviços públicos", misc:"Despesas diversas", pricingMode:"Método de preço", markupPct:"Percentual de acréscimo", marginPct:"Margem alvo", manualPrice:"Preço manual por unidade", mode:"O que você quer saber?", x:"X", y:"Y", bill:"Valor da conta", pct:"Porcentagem da gorjeta", people:"Dividir entre", principal:"Valor inicial", rate:"Taxa anual de juros", years:"Anos", freq:"Frequência de capitalização"
    }},
    fr: { locale:"fr-FR", dir:"ltr", calculate:"Calculer", reset:"Réinitialiser", add:"Ajouter", remove:"Supprimer", costingResults:"Résultats", darkMode:"Mode sombre", lightMode:"Mode clair", guides:"Guides", fields:{
      producedQty:"Quantité totale produite", defectiveQty:"Quantité défectueuse", currency:"Devise (code ISO)", materials:"Matériaux", packaging:"Emballage", labor:"Main-d'œuvre", overhead:"Frais généraux", utilities:"Services publics", misc:"Dépenses diverses", pricingMode:"Méthode de tarification", markupPct:"Pourcentage de majoration", marginPct:"Marge cible", manualPrice:"Prix de vente manuel par unité", mode:"Que voulez-vous savoir ?", x:"X", y:"Y", bill:"Montant de l'addition", pct:"Pourcentage du pourboire", people:"Partager entre", principal:"Montant initial", rate:"Taux d'intérêt annuel", years:"Années", freq:"Fréquence de capitalisation"
    }},
    de: { locale:"de-DE", dir:"ltr", calculate:"Berechnen", reset:"Zurücksetzen", add:"Hinzufügen", remove:"Entfernen", costingResults:"Ergebnisse", darkMode:"Dunkelmodus", lightMode:"Hellmodus", guides:"Anleitungen", fields:{
      producedQty:"Gesamtmenge", defectiveQty:"Fehlmenge", currency:"Währung (ISO-Code)", materials:"Materialien", packaging:"Verpackung", labor:"Arbeitskosten", overhead:"Gemeinkosten", utilities:"Nebenkosten", misc:"Sonstige Kosten", pricingMode:"Preisberechnung", markupPct:"Aufschlagsprozent", marginPct:"Gewinnmarge", manualPrice:"Manueller Verkaufspreis pro Einheit", mode:"Was möchten Sie wissen?", x:"X", y:"Y", bill:"Rechnungsbetrag", pct:"Trinkgeldprozent", people:"Aufteilen auf", principal:"Startbetrag", rate:"Jährlicher Zinssatz", years:"Jahre", freq:"Zinsperiode"
    }},
    ja: { locale:"ja-JP", dir:"ltr", calculate:"計算", reset:"リセット", add:"追加", remove:"削除", costingResults:"計算結果", darkMode:"ダークモード", lightMode:"ライトモード", guides:"ガイド", fields:{
      producedQty:"生産数量合計", defectiveQty:"不良品数", currency:"通貨（ISOコード）", materials:"材料", packaging:"パッケージ", labor:"人件費", overhead:"間接費", utilities:"光熱費", misc:"その他の費用", pricingMode:"価格設定方法", markupPct:"マークアップ率", marginPct:"目標利益率", manualPrice:"手動販売価格（単位）", mode:"何を知りたいですか？", x:"X", y:"Y", bill:"請求額", pct:"チップ率", people:"分割人数", principal:"元本", rate:"年利", years:"年数", freq:"複利の頻度"
    }},
    ru: { locale:"ru-RU", dir:"ltr", calculate:"Рассчитать", reset:"Сбросить", add:"Добавить", remove:"Удалить", costingResults:"Результаты расчёта", darkMode:"Тёмная тема", lightMode:"Светлая тема", guides:"Руководства", fields:{
      producedQty:"Общее количество", defectiveQty:"Количество брака", currency:"Валюта (код ISO)", materials:"Материалы", packaging:"Упаковка", labor:"Труд", overhead:"Накладные расходы", utilities:"Коммунальные расходы", misc:"Прочие расходы", pricingMode:"Метод ценообразования", markupPct:"Процент наценки", marginPct:"Целевая маржа", manualPrice:"Ручная цена за единицу", mode:"Что вы хотите узнать?", x:"X", y:"Y", bill:"Сумма счёта", pct:"Процент чаевых", people:"Разделить на", principal:"Начальная сумма", rate:"Годовая процентная ставка", years:"Годы", freq:"Частота начисления"
    }},
    hi: { locale:"hi-IN", dir:"ltr", calculate:"गणना करें", reset:"रीसेट", add:"जोड़ें", remove:"हटाएँ", costingResults:"गणना परिणाम", darkMode:"डार्क मोड", lightMode:"लाइट मोड", guides:"गाइड", fields:{
      producedQty:"कुल उत्पादन मात्रा", defectiveQty:"दोषपूर्ण मात्रा", currency:"मुद्रा (ISO कोड)", materials:"सामग्री", packaging:"पैकेजिंग", labor:"श्रम", overhead:"ओवरहेड", utilities:"उपयोगिताएँ", misc:"अन्य खर्च", pricingMode:"मूल्य निर्धारण विधि", markupPct:"मार्कअप प्रतिशत", marginPct:"लक्ष्य लाभ मार्जिन", manualPrice:"प्रति इकाई मैन्युअल बिक्री मूल्य", mode:"आप क्या जानना चाहते हैं?", x:"X", y:"Y", bill:"बिल राशि", pct:"टिप प्रतिशत", people:"इनके बीच बाँटें", principal:"आरंभिक राशि", rate:"वार्षिक ब्याज दर", years:"वर्ष", freq:"चक्रवृद्धि आवृत्ति"
    }}
  };

  function setupLanguage() {
    var select = document.querySelector("[data-language-select]");
    if (!select) return;
    var saved = null;
    try { saved = localStorage.getItem("makercost-language"); } catch (_) {}
    var i18n = window.CalcSmithI18n;
    var supported = i18n ? i18n.languages : {};
    var route = new URL(window.location.href);
    var routeSegments = route.pathname.split("/").filter(Boolean);
    var routeLanguage = routeSegments.length && supported[routeSegments[0]] ? routeSegments[0] : null;
    var initial = routeLanguage || (i18n ? i18n.resolveCode(saved || navigator.language || "en") : "en");
    select.value = initial;
    if (i18n) i18n.apply(initial);
    var themeButton = document.querySelector("[data-theme-toggle]");
    if (i18n && themeButton) {
      var ariaKey = document.documentElement.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      themeButton.setAttribute("aria-label", i18n.translate(ariaKey));
    }
    select.addEventListener("change", function () {
      try { localStorage.setItem("makercost-language", select.value); } catch (_) {}
      if (select.value === routeLanguage || (!routeLanguage && select.value === "en")) return;
      if (routeLanguage) routeSegments.shift();
      var localizedPath = route.pathname;
      if (select.value !== "en") routeSegments.unshift(select.value);
      localizedPath = "/" + routeSegments.join("/") + (route.pathname.endsWith("/") ? "/" : "");
      route.pathname = localizedPath.replace(/\/{2,}/g, "/");
      window.location.assign(route.pathname + route.search + route.hash);
    });
  }
  setupLanguage();

  function setupThemeToggle() {
    var root = document.documentElement;
    var button = document.querySelector("[data-theme-toggle]");
    var icon = document.querySelector("[data-theme-icon]");
    var label = document.querySelector("[data-theme-label]");
    if (!button) return;
    function apply(theme, persist) {
      var selected = theme === "dark" ? "dark" : "light";
      root.dataset.theme = selected;
      var language = languages[root.lang] || languages.en;
      if (icon) icon.textContent = selected === "dark" ? "☀" : "☾";
      if (label) label.textContent = selected === "dark" ? language.lightMode : language.darkMode;
      var ariaKey = selected === "dark" ? "Switch to light theme" : "Switch to dark theme";
      button.setAttribute("aria-label", window.CalcSmithI18n ? window.CalcSmithI18n.translate(ariaKey) : ariaKey);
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

    function normalize(value) {
      return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase();
    }

    function filter() {
      var query = normalize(input.value.trim());
      var visible = 0;
      cards.forEach(function (card) {
        var searchable = normalize((card.getAttribute("data-search") || "") + " " + (card.textContent || ""));
        var matches = !query || searchable.indexOf(query) !== -1;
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
    label.setAttribute("data-i18n-key", field.id);
    var language = languages[document.documentElement.lang] || languages.en;
    label.textContent = (window.CalcSmithI18n && window.CalcSmithI18n.translate(field.label)) || (language.fields && language.fields[field.id]) || field.label;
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
    remove.setAttribute("data-i18n", "remove");
    remove.textContent = (languages[document.documentElement.lang] || languages.en).remove;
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
    var resultPriority = {
      "Total batch cost": 0,
      "Selling price per unit": 1,
      "Total profit": 2,
      "Profit per unit": 3
    };
    var hasCostingSummary = rows.some(function (item) {
      return Object.prototype.hasOwnProperty.call(resultPriority, item.label);
    });
    if (hasCostingSummary) {
      rows = rows.slice().sort(function (a, b) {
        var aPriority = Object.prototype.hasOwnProperty.call(resultPriority, a.label)
          ? resultPriority[a.label]
          : Number.MAX_SAFE_INTEGER;
        var bPriority = Object.prototype.hasOwnProperty.call(resultPriority, b.label)
          ? resultPriority[b.label]
          : Number.MAX_SAFE_INTEGER;
        return aPriority - bPriority;
      });
    }
    var heading = document.createElement("h2");
    heading.className = "results-title";
    heading.textContent = (languages[document.documentElement.lang] || languages.en).costingResults;
    out.appendChild(heading);
    rows.forEach(function (item, index) {
      var row = document.createElement("div");
      var resultClass = item.label === "Total batch cost"
        ? " result-total"
        : item.label === "Selling price per unit"
          ? " result-price"
          : item.label === "Total profit"
            ? " result-profit"
            : item.label === "Profit per unit"
              ? " result-unit-profit"
              : "";
      var isProfitOrLoss = item.label === "Total profit" || item.label === "Profit per unit";
      if (isProfitOrLoss && typeof item.value === "number") {
        resultClass += item.value < 0 ? " result-negative" : " result-positive";
      }
      row.className = "result-row" +
        (index === 0 && !hasCostingSummary ? " result-primary" : "") +
        resultClass;
      var label = document.createElement("span");
      label.className = "result-label";
      label.textContent = window.CalcSmithI18n ? window.CalcSmithI18n.translate(item.label) : escapeText(item.label);
      var value = document.createElement("strong");
      value.className = "result-value";
      value.textContent = formatValue(item.value, item.format, cfg.locale || "en-US", values.currency || cfg.currency || "USD");
      row.append(label, value);
      if (item.hint) {
        var hint = document.createElement("small");
        hint.className = "result-hint";
        hint.textContent = window.CalcSmithI18n ? window.CalcSmithI18n.translate(item.hint) : item.hint;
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
