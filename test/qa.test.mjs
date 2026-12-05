import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";
import { createDevServer } from "../dev.js";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const CALC_ROOT = join(ROOT, "calculators");
const DIST_ROOT = join(ROOT, "dist");
const STYLE_ROOT = join(ROOT, "static", "style.css");
const site = (await import(pathToFileURL(join(ROOT, "site.config.mjs")).href)).default;

function relativeLuminance(color) {
  const channels = [1, 3, 5].map((start) => {
    const channel = parseInt(color.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(first, second) {
  const [lighter, darker] = [relativeLuminance(first), relativeLuminance(second)]
    .sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

function exampleValues(calc) {
  const values = {};
  for (const field of calc.fields) {
    if (field.type === "repeatable") {
      const row = {};
      for (const sub of field.subFields) {
        if (sub.type === "select") row[sub.id] = sub.default ?? sub.options[0].value;
        else if (sub.type === "text") row[sub.id] = sub.default ?? "Example";
        else row[sub.id] = sub.default ?? (sub.id.toLowerCase().includes("qty") ? 100 : 10);
      }
      // Use coherent quantities and units for the costing engine.
      if (field.id === "materials") Object.assign(row, {
        name: "Wax", purchaseQty: 1000, purchaseUnit: "g",
        purchasePrice: 20, consumedQty: 500, consumedUnit: "g"
      });
      if (field.id === "packaging") Object.assign(row, {
        name: "Jar", purchaseQty: 100, purchaseUnit: "pieces",
        purchasePrice: 30, consumedQty: 10, consumedUnit: "pieces"
      });
      if (field.id === "labor") Object.assign(row, { name: "Production", hours: 2, rate: 15 });
      values[field.id] = [row];
    } else if (field.type === "select") {
      values[field.id] = field.default ?? field.options[0].value;
    } else if (field.type === "text") {
      values[field.id] = field.default ?? "Example product";
    } else {
      values[field.id] = field.default ?? 1;
    }
  }
  return values;
}

describe("Calculator source modules", async () => {
  const files = readdirSync(CALC_ROOT).filter(name => name.endsWith(".mjs")).sort();
  for (const file of files) {
    const calc = (await import(pathToFileURL(join(CALC_ROOT, file)).href)).default;
    it(`${calc.slug} computes a valid example`, () => {
      const rows = calc.compute(exampleValues(calc));
      assert.ok(Array.isArray(rows) && rows.length > 0);
      assert.ok(!rows.some(row => row.label === "Error" || row.label === "Calculation error"),
        JSON.stringify(rows));
      for (const row of rows) {
        assert.equal(typeof row.label, "string");
        if (typeof row.value === "number") assert.ok(Number.isFinite(row.value), `${row.label} is finite`);
      }
    });
  }
});

describe("Generated browser bundle", () => {
  it("contains a self-contained costing engine and calculator functions", () => {
    const source = readFileSync(join(DIST_ROOT, "formulas.js"), "utf8");
    const window = {};
    vm.runInNewContext(source, { window, console });
    assert.equal(typeof window.CalcSmith.calculateBatch, "function");
    for (const slug of ["candle-cost", "soap-cost", "jewellery-cost", "handmade-product-cost"]) {
      assert.equal(typeof window.CalcSmith.formulas[slug], "function", `${slug} registered`);
    }
    const result = window.CalcSmith.formulas["candle-cost"]({
      productName: "Test Candle", producedQty: 100, defectiveQty: 5, currency: "USD",
      materials: [{ name: "Wax", purchaseQty: 1000, purchaseUnit: "g", purchasePrice: 20, consumedQty: 500, consumedUnit: "g" }],
      packaging: [], labor: [{ name: "Pouring", hours: 2, rate: 15 }],
      overhead: 5, utilities: 2, misc: 0,
      pricingMode: "markup", markupPct: 25, marginPct: 25, manualPrice: 5
    });
    assert.ok(result.some(row => row.label === "Total batch cost"));
    assert.ok(result.some(row => row.label === "Selling price per unit"));
    assert.ok(!result.some(row => row.label === "Error"));
  });
});

describe("Language support", () => {
  it("declares and renders all supported languages", () => {
    const expected = ["en", "zh-CN", "zh-TW", "es", "ar", "pt", "fr", "de", "ja", "ru", "hi"];
    assert.deepEqual(site.languages.map((language) => language.code), expected);
    const html = readFileSync(join(DIST_ROOT, "index.html"), "utf8");
    assert.match(html, /data-language-select/);
    assert.match(html, /src="\/i18n\.js\?v=[a-f0-9]{10}"/);
    assert.match(html, /src="\/runtime\.js\?v=[a-f0-9]{10}"/);
    for (const code of expected) {
      assert.match(html, new RegExp(`<option value="${code}"`));
    }
    assert.ok(existsSync(join(DIST_ROOT, "i18n.js")), "missing generated i18n bundle");
    const i18n = readFileSync(join(DIST_ROOT, "i18n.js"), "utf8");
    assert.match(i18n, /zh-CN/);
    assert.match(i18n, /zh-TW/);
    assert.match(i18n, /ar/);
    assert.match(i18n, /hi/);
    assert.ok(!existsSync(join(DIST_ROOT, "en")), "English stays at the root URL");

    const spanish = readFileSync(join(DIST_ROOT, "es", "percentage-calculator", "index.html"), "utf8");
    assert.match(spanish, /<html lang="es" dir="ltr">/);
    assert.match(spanish, /<title>Calculadora de porcentajes — MakerCost<\/title>/);
    assert.match(spanish, /href="https:\/\/makercost\.pshashank\.com\.np\/es\/percentage-calculator\/"/);
    assert.match(spanish, /name="description" content="Calcula el X % de un número/);
    assert.match(spanish, /href="\/es\/tip-calculator\/"/);
    assert.match(spanish, /¿Qué porcentaje de Y es X\?/);

    const arabic = readFileSync(join(DIST_ROOT, "ar", "index.html"), "utf8");
    assert.match(arabic, /<html lang="ar" dir="rtl">/);
    assert.match(arabic, /اعرف التكلفة الحقيقية لمنتجاتك اليدوية/);
  });

  it("translates homepage proof points, calculator descriptions, and percentage help", () => {
    const source = readFileSync(join(ROOT, "static", "i18n.js"), "utf8");
    const document = { documentElement: { lang: "en" } };
    const window = {};
    vm.runInNewContext(source, { window, document });
    const i18n = window.CalcSmithI18n;
    const sample = [
      "✓ Free to use",
      "Enter candle batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.",
      "Enter a starting amount, an annual rate and a time span to see what compounding does.",
      "Find X% of a number, what percent one number is of another, or the change between two values.",
      "Work out the tip, the total, and how much each person pays.",
      "How to Calculate the Cost of Handmade Products",
      "Components of a handmade‑product cost",
      "Batch cost vs. unit cost",
      "Read the ",
      "batchCostExplanation",
      "To find X% of a number, divide X by 100 and multiply by the number. For example, 25% of 200 is 25 ÷ 100 × 200 = 50.",
      "Divide the percentage by 100 and multiply. A shortcut: 10% is the number with the decimal point moved one place left; 5% is half of that; 1% is two places left.",
      "Can percentage change be more than 100%?",
      "Yes. Going from 50 to 150 is a 200% increase. Anything more than doubling is an increase above 100%.",
      "Material and packaging costs use the purchase price and the share consumed. Labor cost is hours multiplied by the hourly rate. Batch cost adds those items to overhead, utilities and miscellaneous expenses; unit cost divides by sellable units after defective items are removed. Pricing can apply a markup, target margin, or manual selling price.",
      "These are estimates based on the inputs you provide, not audited accounts or financial advice. Add shipping, marketplace fees, taxes, and equipment wear where they apply; check local requirements before selling.",
      "MakerCost was created by Shashank Pandey, a full-stack engineer.",
      "Practical guides to batch costing, material and labor calculations, and pricing handmade products.",
      "Practical guides to calculating handmade product costs and choosing sustainable prices.",
      "Wholesale vs. retail pricing",
      "Every batch incurs costs from the following categories:",
      "Materials are bought in bulk (purchase quantity). Only a portion is used for a specific batch (consumed quantity). The engine converts both quantities to a common base unit before calculating the cost proportion.",
      "Results are estimates for informational purposes only.",
      "Your inputs never leave your browser: all calculations run locally on your device and are not transmitted or stored.",
      "MakerCost is a collection of free online calculators. Know what your handmade products really cost.",
      "This site does not set cookies of its own and does not collect personal information."
    ];
    for (const language of site.languages) {
      document.documentElement.lang = language.code;
      for (const text of sample) {
        const translated = i18n.translate(text);
        assert.ok(translated, `${language.code} translated ${text}`);
        if (language.code !== "en") assert.notEqual(translated, text, `${language.code} left text untranslated: ${text}`);
      }
    }
  });

  it("credits the creator on every localized About page", () => {
    const source = readFileSync(join(ROOT, "static", "i18n.js"), "utf8");
    const document = { documentElement: { lang: "en" } };
    const window = {};
    vm.runInNewContext(source, { window, document });
    const i18n = window.CalcSmithI18n;
    const attribution = "MakerCost was created by Shashank Pandey, a full-stack engineer.";

    for (const language of site.languages) {
      document.documentElement.lang = language.code;
      const localizedFile = language.code === site.language
        ? join(DIST_ROOT, "about", "index.html")
        : join(DIST_ROOT, language.code, "about", "index.html");
      const html = readFileSync(localizedFile, "utf8");
      assert.ok(
        html.includes(i18n.translate(attribution)),
        `${language.code} About page is missing creator attribution`,
      );
    }
  });

  it("translates every calculator explanation and FAQ into every supported language", async () => {
    const window = {};
    vm.runInNewContext(
      readFileSync(join(ROOT, "static", "i18n.js"), "utf8"),
      { window, document: { documentElement: { lang: "en" } } },
    );
    const i18n = window.CalcSmithI18n;
    const files = readdirSync(CALC_ROOT).filter((name) => name.endsWith(".mjs"));
    for (const file of files) {
      const { default: calculator } = await import(pathToFileURL(join(CALC_ROOT, file)).href);
      const copy = [
        ...(calculator.explanation || []),
        ...(calculator.faqs || []).flatMap(({ q, a }) => [q, a]),
      ];
      for (const language of site.languages.filter(({ code }) => code !== "en")) {
        for (const text of copy) {
          assert.notEqual(
            i18n.languages[language.code].text[text],
            undefined,
            `${language.code} is missing: ${text}`,
          );
        }
      }
    }
  });
});

describe("Accessibility color contrast", () => {
  it("meets WCAG AA for reported text and button color combinations", () => {
    const stylesheet = readFileSync(STYLE_ROOT, "utf8");
    const lightTheme = stylesheet.match(/:root\s*\{([^}]+)\}/)[1];
    const darkTheme = stylesheet.match(/:root\[data-theme="dark"\]\s*\{([^}]+)\}/)[1];
    const token = (theme, name) =>
      theme.match(new RegExp(`--${name}:\\s*(#[\\da-fA-F]{6})`))[1];

    const checks = [
      ["muted text on page", token(lightTheme, "muted"), token(lightTheme, "bg")],
      ["muted text on section", token(lightTheme, "muted"), token(lightTheme, "surface-2")],
      ["muted text on hero", token(lightTheme, "muted"), token(lightTheme, "accent-soft")],
      ["accent text on section", site.colors.accent, token(lightTheme, "surface-2")],
      ["accent text on hero", site.colors.accent, token(lightTheme, "accent-soft")],
      ["light button text", token(lightTheme, "button-text"), site.colors.accent],
      ["dark button text", token(darkTheme, "button-text"), token(darkTheme, "accent")],
      ["dark button hover text", token(darkTheme, "button-text"), token(darkTheme, "accent-hover")],
    ];

    for (const [label, foreground, background] of checks) {
      const ratio = contrastRatio(foreground, background);
      assert.ok(ratio >= 4.5, `${label} contrast is ${ratio.toFixed(2)}:1`);
    }
  });
});

describe("Generated guide and site pages", () => {
  it("generates all four guide pages", () => {
    const guides = [
      "how-to-calculate-handmade-cost",
      "material-and-labor-costs",
      "markup-vs-profit-margin",
      "pricing-specific-products"
    ];
    assert.ok(existsSync(join(DIST_ROOT, "guide", "index.html")), "guide index");
    for (const slug of guides) {
      assert.ok(existsSync(join(DIST_ROOT, "guide", slug, "index.html")), slug);
    }
  });

  it("generates a sitemap with unique URLs", () => {
    const sitemap = readFileSync(join(DIST_ROOT, "sitemap.xml"), "utf8");
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    assert.equal(new Set(urls).size, urls.length, "sitemap URLs must be unique");
    assert.equal(urls.length, 17 * site.languages.length);
    for (const language of site.languages) {
      assert.ok(urls.includes(`${site.url}${language.code === site.language ? "/" : `/${language.code}/`}`));
      assert.ok(urls.includes(`${site.url}${language.code === site.language ? "/guide/how-to-calculate-handmade-cost/" : `/${language.code}/guide/how-to-calculate-handmade-cost/`}`));
    }
  });

  it("provides localized wholesale and retail pricing guidance", () => {
    const english = readFileSync(
      join(DIST_ROOT, "guide", "pricing-specific-products", "index.html"),
      "utf8",
    );
    const section = english.match(/<section class="pricing-channels">([\s\S]*?)<\/section>/)?.[1];
    assert.ok(section, "pricing guidance section");
    const sourceCopy = [...section.matchAll(/<(?:h2|p)>([\s\S]*?)<\/(?:h2|p)>/g)]
      .map((match) => match[1].replace(/<[^>]+>/g, ""));
    for (const language of site.languages.filter(({ code }) => code !== "en")) {
      const localized = readFileSync(
        join(DIST_ROOT, language.code, "guide", "pricing-specific-products", "index.html"),
        "utf8",
      );
      for (const text of sourceCopy) {
        assert.ok(
          !localized.includes(text),
          `${language.code} left pricing guidance untranslated: ${text}`,
        );
      }
    }

    const fullArticle = english.match(/<main>([\s\S]*?)<\/main>/)?.[1] || "";
    const words = fullArticle
      .replace(/<[^>]+>/g, " ")
      .match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || [];
    assert.ok(words.length >= 300, `pricing guide has only ${words.length} words`);
  });
});

describe("Calculator explanatory content", async () => {
  const files = readdirSync(CALC_ROOT).filter((name) => name.endsWith(".mjs"));
  for (const file of files) {
    const { default: calculator } = await import(pathToFileURL(join(CALC_ROOT, file)).href);
    it(`${calculator.slug} has 300–500 words of guidance and FAQs`, () => {
      const html = readFileSync(join(DIST_ROOT, calculator.slug, "index.html"), "utf8");
      const copy = [...html.matchAll(/<section class="(?:how|faqs)">([\s\S]*?)<\/section>/g)]
        .map((match) => match[1].replace(/<[^>]+>/g, " "))
        .join(" ");
      const words = copy.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || [];
      assert.ok(words.length >= 300, `only ${words.length} words`);
      assert.ok(words.length <= 500, `${words.length} words exceeds the guidance range`);
    });
  }
});

describe("Generated page metadata", () => {
  it("uses page-specific titles and descriptions with share images and icons", async () => {
    const calculatorPages = [];
    for (const file of readdirSync(CALC_ROOT).filter((name) => name.endsWith(".mjs"))) {
      const { default: calculator } = await import(pathToFileURL(join(CALC_ROOT, file)).href);
      calculatorPages.push([join(calculator.slug, "index.html"), `/${calculator.slug}/`]);
    }
    const pagePaths = [
      ["index.html", "/"],
      ...calculatorPages,
      ...[
        "about",
        "contact",
        "privacy",
        "terms",
        "guide",
        "guide/how-to-calculate-handmade-cost",
        "guide/material-and-labor-costs",
        "guide/markup-vs-profit-margin",
        "guide/pricing-specific-products",
      ].map((path) => [join(path, "index.html"), `/${path}/`]),
      ["404.html", "/404.html"],
    ];

    for (const [file, path] of pagePaths) {
      const html = readFileSync(join(DIST_ROOT, file), "utf8");
      const title = html.match(/<title>(.*?)<\/title>/)?.[1];
      const description = html.match(/<meta name="description" content="(.*?)">/)?.[1];

      assert.ok(title, `${file} is missing a title`);
      assert.ok(description, `${file} is missing a description`);
      assert.match(title, /MakerCost/, `${file} title should identify the site`);
      assert.equal(html.match(/<meta property="og:title" content="(.*?)">/)?.[1], title);
      assert.equal(html.match(/<meta property="og:description" content="(.*?)">/)?.[1], description);
      assert.equal(html.match(/<meta property="og:url" content="(.*?)">/)?.[1], `${site.url}${path}`);
      assert.equal(html.match(/<meta property="og:image" content="(.*?)">/)?.[1], `${site.url}${site.socialImage}`);
      assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
      assert.match(html, /<meta name="twitter:image" content="https:\/\/[^"]+\/makercost-social\.png">/);
      assert.match(html, /<link rel="icon" type="image\/svg\+xml" href="\/makercost-icon\.svg">/);
      assert.match(html, /<link rel="icon" type="image\/png" sizes="32x32" href="\/favicon-32x32\.png">/);
      assert.match(html, /<link rel="apple-touch-icon" sizes="180x180" href="\/apple-touch-icon\.png">/);
      assert.doesNotMatch(html, /\$\{site\.(?:name|tagline|url)\}/, `${file} contains an unsubstituted placeholder`);
      if (site.googleSiteVerification) {
        assert.match(
          html,
          new RegExp(`<meta name="google-site-verification" content="${site.googleSiteVerification}">`),
        );
      } else {
        assert.doesNotMatch(html, /name="google-site-verification"/);
      }
      if (path !== "/404.html") {
        for (const language of site.languages) {
          const localePath = language.code === site.language ? path : `/${language.code}${path}`;
          assert.ok(
            html.includes(`<link rel="alternate" hreflang="${language.code}" href="${site.url}${localePath}">`),
            `${file} is missing the ${language.code} alternate`,
          );
          const localizedFile = language.code === site.language
            ? join(DIST_ROOT, file)
            : join(
              DIST_ROOT,
              language.code,
              path === "/" ? "index.html" : `${path.slice(1)}index.html`,
            );
          assert.ok(existsSync(localizedFile), `missing localized page ${localizedFile}`);
          const localizedHtml = language.code === site.language
            ? html
            : readFileSync(localizedFile, "utf8");
          assert.match(localizedHtml, new RegExp(`<html lang="${language.code}"`));
          assert.ok(
            localizedHtml.includes(`<link rel="canonical" href="${site.url}${localePath}">`),
            `${localizedFile} canonical does not match its locale URL`,
          );
        }
        assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${site.url}${path}">`));
        if (path !== "/") {
          const structuredData = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
            .map((match) => JSON.parse(match[1]));
          assert.ok(
            structuredData.some((data) => data["@type"] === "BreadcrumbList"),
            `${file} is missing BreadcrumbList structured data`,
          );
        }
      }
    }

    assert.ok(existsSync(join(DIST_ROOT, "makercost-social.png")));
    assert.ok(existsSync(join(DIST_ROOT, "favicon-32x32.png")));
    assert.ok(existsSync(join(DIST_ROOT, "apple-touch-icon.png")));
  });
});

describe("404 responses", () => {
  it("serves the generated not-found page with an HTTP 404 status", async () => {
    const server = createDevServer();
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", resolve);
    });

    try {
      const address = server.address();
      const localizedResponse = await fetch(
        `http://127.0.0.1:${address.port}/es/percentage-calculator/`,
      );
      assert.equal(localizedResponse.status, 200);
      assert.match(await localizedResponse.text(), /<html lang="es"/);

      const response = await fetch(`http://127.0.0.1:${address.port}/missing-page/`);
      assert.equal(response.status, 404);
      assert.match(response.headers.get("content-type"), /text\/html/);
      assert.match(await response.text(), /Looks like you've taken a wrong turn/);
    } finally {
      await new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
      });
    }
  });
});
