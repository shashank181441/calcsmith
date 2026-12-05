// CalcSmith — zero-dependency static site generator for calculator sites.
// Reads site.config.mjs + calculators/*.mjs, writes a complete site to dist/.
import {
  readdirSync,
  mkdirSync,
  writeFileSync,
  copyFileSync,
  cpSync,
  rmSync,
  existsSync,
  readFileSync,
} from "fs";
import { createHash } from "crypto";
import vm from "vm";
import { join, dirname } from "path";
import { fileURLToPath, pathToFileURL } from "url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "dist");
const site = (await import(pathToFileURL(join(ROOT, "site.config.mjs")).href))
  .default;
const i18nWindow = {};
vm.runInNewContext(readFileSync(join(ROOT, "static", "i18n.js"), "utf8"), {
  window: i18nWindow,
  document: { documentElement: { lang: site.language } },
});
const translations = i18nWindow.CalcSmithI18n.languages;

/* ---------- load & validate calculators ---------- */
const calcDir = join(ROOT, "calculators");
const calcs = [];
for (const f of readdirSync(calcDir)
  .filter((f) => f.endsWith(".mjs"))
  .sort()) {
  const mod = (await import(pathToFileURL(join(calcDir, f)).href)).default;
  validate(mod, f);
  calcs.push(mod);
}
if (calcs.length === 0) throw new Error("No calculators found in calculators/");

function validate(c, file) {
  const fail = (msg) => {
    throw new Error(`${file}: ${msg}`);
  };
  // Basic required keys
  for (const k of [
    "slug",
    "title",
    "h1",
    "description",
    "intro",
    "category",
    "fields",
    "compute",
  ]) {
    if (!c[k]) fail(`missing required property "${k}"`);
  }
  if (!/^[a-z0-9-]+$/.test(c.slug))
    fail(`slug "${c.slug}" must be lowercase letters, digits and dashes`);
  if (!site.categories.some((cat) => cat.id === c.category))
    fail(`category "${c.category}" is not declared in site.config.mjs`);
  if (!Array.isArray(c.fields) || c.fields.length === 0)
    fail("fields must be a non-empty array");
  for (const fld of c.fields) {
    if (!fld.id || !fld.label) fail("every field needs id and label");
    const allowedTypes = ["number", "select", "text", "repeatable"];
    if (!allowedTypes.includes(fld.type))
      fail(`field "${fld.id}": type must be one of ${allowedTypes.join(", ")}`);
    if (fld.type === "select" && !Array.isArray(fld.options))
      fail(`field "${fld.id}": select needs options[]`);
    if (fld.type === "repeatable") {
      if (!Array.isArray(fld.subFields) || fld.subFields.length === 0)
        fail(
          `repeatable field "${fld.id}" must define non-empty subFields array`,
        );
      for (const sf of fld.subFields) {
        if (!sf.id || !sf.label)
          fail(`repeatable subField of "${fld.id}" missing id or label`);
        const subAllowed = ["number", "select", "text"];
        if (!subAllowed.includes(sf.type))
          fail(
            `repeatable subField "${sf.id}" of "${fld.id}" must be one of ${subAllowed.join(", ")}`,
          );
        if (sf.type === "select" && !Array.isArray(sf.options))
          fail(
            `repeatable subField "${sf.id}" of "${fld.id}" select needs options[]`,
          );
      }
    }
  }
  if (typeof c.compute !== "function") fail("compute must be a function");
  const dup = calcs.find((x) => x.slug === c.slug);
  if (dup) fail(`duplicate slug "${c.slug}"`);
}

/* ---------- helpers ---------- */
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const url = (path) => `${site.url}${path}`;
const localizedPath = (languageCode, path) =>
  languageCode === site.language ? path : `/${languageCode}${path}`;
const localizedUrl = (languageCode, path) => url(localizedPath(languageCode, path));
const assetUrl = (file) => {
  const contents = readFileSync(join(ROOT, "static", file));
  const version = createHash("sha256").update(contents).digest("hex").slice(0, 10);
  return `/${file}?v=${version}`;
};

function decodeHtmlEntities(value) {
  const named = {
    amp: "&",
    apos: "'",
    gt: ">",
    hellip: "…",
    ldquo: "“",
    lsquo: "‘",
    lt: "<",
    mdash: "—",
    nbsp: "\u00a0",
    ndash: "–",
    quot: '"',
    rdquo: "”",
    rsquo: "’",
    times: "×",
    divide: "÷",
  };
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
    if (code[0] === "#") {
      const number = code[1].toLowerCase() === "x"
        ? Number.parseInt(code.slice(2), 16)
        : Number.parseInt(code.slice(1), 10);
      return Number.isInteger(number) && number >= 0 && number <= 0x10ffff
        ? String.fromCodePoint(number)
        : entity;
    }
    return named[code.toLowerCase()] ?? entity;
  });
}

function translateMarkupText(value, languageCode) {
  const match = value.match(/^(\s*)([\s\S]*?)(\s*)$/);
  const original = decodeHtmlEntities(match[2]);
  const dictionary = translations[languageCode]?.text || {};
  const count = original.match(/^(\d+) free calculators$/);
  const translated = dictionary[original] ??
    (count && dictionary["free calculators"]
      ? `${count[1]} ${dictionary["free calculators"]}`
      : undefined);
  return translated === undefined || translated === original
    ? value
    : `${match[1]}${esc(translated)}${match[3]}`;
}

function localizePageHtml(sourceHtml, language, route, routes) {
  const dictionary = translations[language.code].text;
  let html = sourceHtml.replace(
    /(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>|[^<]+)/gi,
    (token) => {
      if (token[0] !== "<") return translateMarkupText(token, language.code);
      if (/^<(?:script|style)\b|^<!--/i.test(token)) return token;
      return token.replace(
        /(^|\s)(aria-label|placeholder|content|alt|title)="([^"]*)"/gi,
        (attribute, whitespace, name, value) => {
          const translated = dictionary[decodeHtmlEntities(value)];
          return translated === undefined
            ? attribute
            : `${whitespace}${name}="${esc(translated)}"`;
        },
      );
    },
  );

  html = html.replace(/<html\b[^>]*>/i, `<html lang="${esc(language.code)}" dir="${esc(language.dir)}">`);
  html = html.replace(
    /<option value="([^"]+)">/g,
    (option, code) => code === language.code
      ? `<option value="${code}" selected>`
      : option,
  );
  html = html.replace(
    /<meta property="og:locale" content="[^"]*">/,
    `<meta property="og:locale" content="${esc(language.locale)}">`,
  );
  const targetUrl = localizedUrl(language.code, route);
  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${esc(targetUrl)}">`,
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*">/,
    `<meta property="og:url" content="${esc(targetUrl)}">`,
  );
  html = html.replace(
    /data-config='([^']*)'/g,
    (attribute, config) => `data-config='${config.replace(/"locale":"[^"]*"/, `"locale":"${language.locale}"`)}'`,
  );
  html = html.replace(
    /<([a-z][\w-]*)\b([^>]*\bdata-i18n-content="([^"]+)"[^>]*)>[\s\S]*?<\/\1>/gi,
    (element, tag, attributes, key) => {
      const translated = dictionary[key];
      return translated === undefined
        ? element
        : `<${tag}${attributes}>${esc(translated)}</${tag}>`;
    },
  );
  html = html.replace(
    /href="(\/[^"]*)"/g,
    (attribute, href) => {
      const suffixIndex = href.search(/[?#]/);
      const path = suffixIndex < 0 ? href : href.slice(0, suffixIndex);
      const suffix = suffixIndex < 0 ? "" : href.slice(suffixIndex);
      return routes.has(path) ? `href="${localizedPath(language.code, path)}${suffix}"` : attribute;
    },
  );

  const heading = html.match(/<main\b[\s\S]*?<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
  if (heading) {
    const title = `${decodeHtmlEntities(heading.replace(/<[^>]*>/g, "")).trim()} — ${site.name}`;
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`);
    html = html.replace(
      /<meta property="og:title" content="[^"]*">/,
      `<meta property="og:title" content="${esc(title)}">`,
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*">/,
      `<meta name="twitter:title" content="${esc(title)}">`,
    );
  }

  const firstParagraph =
    html.match(/<p class="(?:intro|home-hero-description)">([\s\S]*?)<\/p>/i)?.[1] ||
    html.match(/<article\b[\s\S]*?<h1\b[^>]*>[\s\S]*?<\/h1>[\s\S]*?<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1];
  const guideSummary = html.match(
    /<article\b[\s\S]*?<h1\b[^>]*>[\s\S]*?<\/h1>[\s\S]*?<h2\b[^>]*>([\s\S]*?)<\/h2>\s*<p\b[^>]*>([\s\S]*?)<\/p>/i,
  );
  const bodyDescription = route.startsWith("/guide/") && guideSummary
    ? `${guideSummary[1]}: ${guideSummary[2]}`
    : firstParagraph;
  if (bodyDescription) {
    const description = decodeHtmlEntities(bodyDescription.replace(/<[^>]*>/g, ""))
      .replace(/\s+/g, " ")
      .trim();
    html = html.replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${esc(description)}">`,
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*">/,
      `<meta property="og:description" content="${esc(description)}">`,
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*">/,
      `<meta name="twitter:description" content="${esc(description)}">`,
    );
  }

  html = html.replace(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,
    (script, start, json, end) => {
      const localizeStructuredData = (value) => {
        if (typeof value === "string") {
          if (value.startsWith(`${site.url}/`)) {
            const parsed = new URL(value);
            if (routes.has(parsed.pathname)) {
              return `${localizedUrl(language.code, parsed.pathname)}${parsed.search}${parsed.hash}`;
            }
          }
          return dictionary[value] ?? value;
        }
        if (Array.isArray(value)) return value.map(localizeStructuredData);
        if (value && typeof value === "object") {
          return Object.fromEntries(
            Object.entries(value).map(([key, item]) => [key, localizeStructuredData(item)]),
          );
        }
        return value;
      };
      return `${start}${JSON.stringify(localizeStructuredData(JSON.parse(json)))}${end}`;
    },
  );
  return html;
}

function shell({ title, description, path, body, jsonLd = [], noindex = false }) {
  const ld = jsonLd
    .map(
      (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`,
    )
    .join("\n");
  const adsense = site.adsenseClientId
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(site.adsenseClientId)}" crossorigin="anonymous"></script>`
    : "<!-- AdSense: set adsenseClientId in site.config.mjs once your account is approved -->";
  const languageOptions = (site.languages || [])
    .map((language) => `<option value="${esc(language.code)}">${esc(language.label)}</option>`)
    .join("");
  const hreflang = noindex
    ? ""
    : [
        ...(site.languages || []).map((language) => `<link rel="alternate" hreflang="${esc(language.code)}" href="${esc(localizedUrl(language.code, path))}">`),
        `<link rel="alternate" hreflang="x-default" href="${esc(url(path))}">`,
      ].join("\n");
  const pageUrl = url(path);
  const socialImageUrl = url(site.socialImage || "/makercost-social.png");
  const socialImageAlt = site.socialImageAlt || `${site.name} — ${site.tagline}`;
  const socialType = path.startsWith("/guide/") ? "article" : "website";
  return `<!DOCTYPE html>
<html lang="${esc(site.language)}" dir="${esc(site.languages.find((language) => language.code === site.language)?.dir || "ltr")}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(site.name)}">
<meta name="application-name" content="${esc(site.name)}">
${site.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(site.googleSiteVerification)}">` : ""}
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url(path))}">`}
${hreflang}
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:locale" content="${esc(site.locale)}">
<meta property="og:type" content="${socialType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(pageUrl)}">
<meta property="og:image" content="${esc(socialImageUrl)}">
<meta property="og:image:secure_url" content="${esc(socialImageUrl)}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(socialImageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(socialImageUrl)}">
<meta name="twitter:image:alt" content="${esc(socialImageAlt)}">
<meta name="theme-color" content="#F3E9DC">
<script>(function(){try{var t=localStorage.getItem("makercost-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}else if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.dataset.theme="dark";}else{document.documentElement.dataset.theme="light";}}catch(e){document.documentElement.dataset.theme="light";}})();</script>
<link rel="stylesheet" href="${assetUrl("style.css")}">
<link rel="icon" type="image/svg+xml" href="/makercost-icon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="mask-icon" href="/makercost-icon.svg" color="#29483E">
<style>:root{--accent:${site.colors.accent};--accent-dark:${site.colors.accentDark}}</style>
${adsense}
${ld}
</head>
<body>
<header class="site-header">
<nav><a class="brand" href="/" aria-label="MakerCost home"><img class="brand-logo brand-logo-light" src="/makercost-logo.svg" alt="MakerCost — Make with Clarity" width="400" height="90"><img class="brand-logo brand-logo-dark" src="/makercost-logo-dark.svg" alt="" aria-hidden="true" width="400" height="90"></a>
<div class="navlinks">${site.categories.map((c) => `<a href="/#${esc(c.id)}">${esc(c.title)}</a>`).join("")}<a href="/guide/" data-i18n="guides">Guides</a></div>
<label class="language-select"><span class="sr-only">Language</span><select data-language-select aria-label="Language">${languageOptions}</select></label>
<button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch color theme"><span data-theme-icon aria-hidden="true">☾</span><span data-theme-label data-i18n="darkMode">Dark mode</span></button>
</nav>
</header>
<main>
${body}
</main>
<footer class="site-footer"><div class="footer-inner">
<div class="footer-brand-block"><a class="footer-brand" href="/" aria-label="MakerCost home"><img class="brand-logo brand-logo-light" src="/makercost-logo.svg" alt="MakerCost" width="190" height="41"><img class="brand-logo brand-logo-dark" src="/makercost-logo-dark.svg" alt="" aria-hidden="true" width="190" height="41"></a><p>${esc(site.footerNote)}<br>© ${new Date().getFullYear()} ${esc(site.name)}</p></div>
<div class="footer-links"><a href="/about/">About</a><a href="/guide/" data-i18n="guides">Guides</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div>
</div></footer>
<script src="${assetUrl("i18n.js")}" defer></script>
<script src="${assetUrl("runtime.js")}" defer></script>
<script src="/formulas.js" defer></script>
</body>
</html>`;
}

function renderControl(f, id = f.id, name = f.id) {
  const help = f.help ? `<small class="help">${esc(f.help)}</small>` : "";
  const required = f.required === false ? "" : "required";
  if (f.type === "select") {
    const opts = f.options
      .map(
        (o) =>
          `<option value="${esc(o.value)}" data-i18n-key="${esc(f.id)}.${esc(o.value)}"${String(o.value) === String(f.default) ? " selected" : ""}>${esc(o.label)}</option>`,
      )
      .join("");
    return `<select id="${esc(id)}" name="${esc(name)}" ${required}>${opts}</select>${help}`;
  }
  const attrs = [
    f.min !== undefined ? `min="${esc(f.min)}"` : "",
    f.max !== undefined ? `max="${esc(f.max)}"` : "",
    f.step !== undefined
      ? `step="${esc(f.step)}"`
      : f.type === "number"
        ? 'step="any"'
        : "",
    f.placeholder !== undefined ? `placeholder="${esc(f.placeholder)}"` : "",
    f.default !== undefined ? `value="${esc(f.default)}"` : "",
    required,
  ]
    .filter(Boolean)
    .join(" ");
  const type = f.type === "text" ? "text" : "number";
  return `<input type="${type}" id="${esc(id)}" name="${esc(name)}" ${attrs}>${help}`;
}

function fieldHtml(f) {
  if (f.type === "repeatable") {
    return `<fieldset class="field repeatable-field" data-repeatable="${esc(f.id)}">
      <legend data-i18n-key="${esc(f.id)}">${esc(f.label)}</legend>
      <div class="repeatable-rows" data-rows="${esc(f.id)}"></div>
      <button type="button" class="button button-secondary add-row" data-add="${esc(f.id)}" data-i18n="add"><span data-i18n="add">Add</span> ${esc(f.label.toLowerCase().replace(/s$/, ""))}</button>
      ${f.help ? `<small class="help">${esc(f.help)}</small>` : ""}
    </fieldset>`;
  }
  const control = renderControl(f);
  return `<div class="field" data-field="${esc(f.id)}"><label for="${esc(f.id)}" data-i18n-key="${esc(f.id)}">${esc(f.label)}</label><div class="inwrap">${control}${f.unit ? `<span class="unit">${esc(f.unit)}</span>` : ""}</div></div>`;
}

function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: url(item.path),
    })),
  };
}

function calcPage(c) {
  const related = calcs
    .filter((x) => x.category === c.category && x.slug !== c.slug)
    .slice(0, 4);
  const cfg = {
    slug: c.slug,
    locale: site.locale,
    currency: site.currency,
    fields: c.fields,
  };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: c.h1,
      url: url(`/${c.slug}/`),
      applicationCategory: "UtilityApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0" },
    },
    breadcrumbJsonLd([
      { name: site.name, path: "/" },
      {
        name: site.categories.find((category) => category.id === c.category).title,
        path: `/#${c.category}`,
      },
      { name: c.h1, path: `/${c.slug}/` },
    ]),
  ];
  if (c.faqs?.length)
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });

  const body = `
<article class="calc">
<h1>${esc(c.h1)}</h1>
<p class="intro">${esc(c.intro)}</p>
<form class="calc-form" data-config='${JSON.stringify(cfg).replace(/'/g, "&#39;")}' autocomplete="off">
${c.fields.map(fieldHtml).join("\n")}
<div class="form-actions">
  <button type="submit" class="button button-primary" data-i18n="calculate">Calculate</button>
  <button type="button" class="button button-secondary" data-reset data-i18n="reset">Reset</button>
</div>
<div class="results" aria-live="polite" aria-atomic="true"></div>
</form>
${c.explanation?.length ? `<section class="how"><h2>How it works</h2>${c.explanation.map((p) => `<p>${esc(p)}</p>`).join("")}</section>` : ""}
${c.faqs?.length ? `<section class="faqs"><h2>FAQ</h2>${c.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}</section>` : ""}
${related.length ? `<section class="related"><h2>Related calculators</h2><ul>${related.map((r) => `<li><a href="/${r.slug}/">${esc(r.h1)}</a></li>`).join("")}</ul></section>` : ""}
</article>`;
  return shell({
    title: `${c.title} — ${site.name}`,
    description: c.description,
    path: `/${c.slug}/`,
    body,
    jsonLd,
  });
}

function indexPage() {
  const featured =
    calcs.find((c) => c.slug === "candle-cost") ||
    calcs.find((c) => c.category === "tools") ||
    calcs[0];
  const sections = site.categories
    .map((cat) => {
      const items = calcs.filter((c) => c.category === cat.id);
      if (!items.length) return "";
      return `<section class="calculator-section" id="${esc(cat.id)}" data-calculator-section><div class="section-heading"><div><h2>${esc(cat.title)}</h2><p class="blurb">${esc(cat.blurb)}</p></div></div>
<div class="cards">${items.map((c) => `<a class="card calculator-card" data-calculator-card data-search="${esc(`${c.h1} ${c.intro} ${cat.title}`.toLowerCase())}" href="/${c.slug}/"><h3>${esc(c.h1)}</h3><p>${esc(c.intro)}</p><span class="card-link">Open calculator <span aria-hidden="true">↗</span></span></a>`).join("")}</div></section>`;
    })
    .join("\n");
  const body = `
<section class="home-hero" aria-labelledby="home-title">
  <div class="home-hero-copy">
    <p class="hero-kicker">Free tools for makers</p>
    <h1 id="home-title">Know what your handmade products <em>really cost.</em></h1>
    <p class="home-hero-description">Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.</p>
    <div class="hero-proof"><span>✓ Free to use</span><span>✓ No account required</span><span>✓ Calculations stay in your browser</span></div>
  </div>
  <div class="featured-calculator" aria-label="Featured calculator">
    <div class="featured-topline"><img class="featured-icon" src="/makercost-icon.svg" alt="" aria-hidden="true" width="38" height="38"><span class="featured-label">Start here · Featured calculator</span></div>
    <h2>${esc(featured.h1)}</h2>
    <p>${esc(featured.intro)}</p>
    <a class="button button-primary featured-button" href="/${featured.slug}/">Start calculating <span aria-hidden="true">→</span></a>
    <span class="featured-note">A guided breakdown from batch costs to suggested price.</span>
  </div>
</section>
<section class="find-calculator" aria-labelledby="find-calculator-title">
  <div class="find-heading"><div><p class="hero-kicker">Find your tool</p><h2 id="find-calculator-title">What are you making?</h2><p class="blurb">Jump straight to the calculator you need.</p></div><span class="calculator-count">${calcs.length} free calculators</span></div>
  <label class="calculator-search-wrap" for="calculator-search"><span aria-hidden="true">⌕</span><input id="calculator-search" type="search" placeholder="Search candles, soap, jewellery..." autocomplete="off" data-calculator-search><kbd>/</kbd></label>
  <p class="search-empty" data-search-empty hidden>No calculators match that search. Try another product or <button type="button" data-clear-search>clear your search</button>.</p>
</section>
${sections}
<section class="home-how"><div><p class="hero-kicker">Simple, useful, transparent</p><h2>From materials to a price you can stand behind.</h2><p>MakerCost helps you account for the costs that are easy to overlook, so your prices reflect the work and resources behind every product.</p></div><ol><li><span>01</span><div><strong>Enter your batch</strong><small>Set your quantity and production details.</small></div></li><li><span>02</span><div><strong>Add every cost</strong><small>Include materials, packaging, labour and overhead.</small></div></li><li><span>03</span><div><strong>Review your price</strong><small>See your unit cost and pricing breakdown.</small></div></li></ol></section>`;
  return shell({
    title: `${site.name} — Handmade Product Cost & Pricing Calculators`,
    description:
      "Calculate the true cost of handmade candles, soap, jewellery and other products. Add materials, packaging, labour and overhead to find unit costs and suggested selling prices.",
    path: "/",
    body,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: site.name,
        url: site.url,
      },
    ],
  });
}

function textPage(title, path, paragraphs) {
  const body = `
<article class="calc">
<h1>${esc(title)}</h1>
${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("\n")}
</article>`;
  return shell({
    title: `${title} — ${site.name}`,
    description: paragraphs[0],
    path,
    body,
    jsonLd: [breadcrumbJsonLd([
      { name: site.name, path: "/" },
      { name: title, path },
    ])],
  });
}

// Helper to create a page with raw HTML (used for guides with richer structure)
function rawPage(title, path, htmlBody, description) {
  const body = `<article class="calc"><h1>${esc(title)}</h1>${htmlBody}</article>`;
  return shell({
    title: `${title} — ${site.name}`,
    description,
    path,
    body,
    jsonLd: [breadcrumbJsonLd([
      { name: site.name, path: "/" },
      { name: "Guides", path: "/guide/" },
      { name: title, path },
    ])],
  });
}

/* ---------- write ---------- */
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

writeFileSync(join(OUT, "index.html"), indexPage());
writeFileSync(
  join(OUT, "404.html"),
  shell({
    title: `Page not found — ${site.name}`,
    description: "The page you requested could not be found.",
    path: "/404.html",
    noindex: true,
    body: `
<article class="calc not-found" aria-labelledby="not-found-title">
  <span class="not-found-mark"><img src="/makercost-icon.svg" alt="" aria-hidden="true" width="44" height="44"></span>
  <p class="hero-kicker">404 · Page not found</p>
  <h1 id="not-found-title">Looks like you've taken a wrong turn.</h1>
  <p class="intro">The page may have moved, or the link may be out of date. Let’s get you back to making with clarity.</p>
  <div class="not-found-actions">
    <a class="button button-primary" href="/">Go to homepage</a>
    <a class="button button-secondary" href="/#tools">Browse calculators</a>
  </div>
  <section class="not-found-explore" aria-label="Explore calculators">
    <p>Or jump straight to a calculator</p>
    <div class="not-found-links">${calcs.slice(0, 3).map((c) => `<a href="/${c.slug}/">${esc(c.h1)}</a>`).join("")}</div>
  </section>
</article>`,
  }),
);
for (const c of calcs) {
  mkdirSync(join(OUT, c.slug), { recursive: true });
  writeFileSync(join(OUT, c.slug, "index.html"), calcPage(c));
}

const about = site.aboutParagraphs ?? [
  `${site.name} is a collection of free online calculators. ${site.tagline}`,
  "MakerCost was created by Shashank Pandey, a full-stack engineer.",
  "Every calculator runs entirely in your browser — nothing you type is sent to a server.",
  "Material and packaging costs use the purchase price and the share consumed. Labor cost is hours multiplied by the hourly rate. Batch cost adds those items to overhead, utilities and miscellaneous expenses; unit cost divides by sellable units after defective items are removed. Pricing can apply a markup, target margin, or manual selling price.",
  "These are estimates based on the inputs you provide, not audited accounts or financial advice. Add shipping, marketplace fees, taxes, and equipment wear where they apply; check local requirements before selling.",
];
const privacy = site.privacyParagraphs ?? [
  "Your inputs never leave your browser: all calculations run locally on your device and are not transmitted or stored.",
  "This site may show ads served by third-party networks (such as Google AdSense) which may use cookies to personalize ads. You can opt out of personalized advertising in your ad settings.",
  "This site does not set cookies of its own and does not collect personal information.",
];
mkdirSync(join(OUT, "about"), { recursive: true });
writeFileSync(
  join(OUT, "about", "index.html"),
  textPage("About", "/about/", about),
);
mkdirSync(join(OUT, "privacy"), { recursive: true });
writeFileSync(
  join(OUT, "privacy", "index.html"),
  textPage("Privacy", "/privacy/", privacy),
);

// Contact page (static)
const contact = [
  "For inquiries, suggestions, or partnership opportunities, please email us at contact@makercost.com.",
];
mkdirSync(join(OUT, "contact"), { recursive: true });
writeFileSync(
  join(OUT, "contact", "index.html"),
  textPage("Contact", "/contact/", contact),
);

// Terms & Disclaimer page (static)
const terms = [
  "The calculators on MakerCost are provided for informational purposes only. Use at your own risk.",
  "We make no warranties about the accuracy of the results.",
];
mkdirSync(join(OUT, "terms"), { recursive: true });
writeFileSync(
  join(OUT, "terms", "index.html"),
  textPage("Terms", "/terms/", terms),
);

// Guide pages – SEO‑focused instructional content
const guides = [
  {
    slug: "guide/how-to-calculate-handmade-cost",
    title: "How to Calculate the Cost of Handmade Products",
    description:
      "Learn how to calculate material, packaging, labor, overhead, utilities and other expenses for handmade products, and derive batch vs unit cost with a worked example.",
    html: `
<h2>Components of a handmade‑product cost</h2>
<p>Every batch incurs costs from the following categories:</p>
<ul>
  <li><strong>Materials</strong>: raw components purchased (e.g., beads, wax, wood). Use the purchase quantity and price, then specify how much is actually consumed in the batch.</li>
  <li><strong>Packaging</strong>: boxes, pouches, labels, etc.</li>
  <li><strong>Labor</strong>: time spent on cutting, assembling, finishing, etc., multiplied by an hourly rate.</li>
  <li><strong>Overhead</strong>: fixed costs such as studio rent, tools depreciation.</li>
  <li><strong>Utilities</strong>: electricity, water, gas used during production.</li>
  <li><strong>Miscellaneous</strong>: any other expenses that don’t fit the categories above.</li>
</ul>
<h2>Batch cost vs. unit cost</h2>
<p data-i18n-content="batchCostExplanation">The total batch cost is the sum of all cost categories. To find the cost per sellable unit, subtract defective units from the quantity produced, then divide the batch cost by the remaining sellable units.</p>
<h2>Worked numerical example</h2>
<table>
  <thead><tr><th>Item</th><th>Purchase qty</th><th>Purchase unit</th><th>Purchase price</th><th>Consumed qty</th><th>Consumed unit</th></tr></thead>
  <tbody>
    <tr><td>Beads</td><td>1000</td><td>g</td><td>15 USD</td><td>800</td><td>g</td></tr>
    <tr><td>Wire</td><td>200</td><td>g</td><td>5 USD</td><td>150</td><td>g</td></tr>
    <tr><td>Jewellery box</td><td>200</td><td>pieces</td><td>4 USD</td><td>150</td><td>pieces</td></tr>
  </tbody>
</table>
<p>Labor: 3 hours @ 12 USD/h = 36 USD</p>
<p>Overhead: 20 USD, Utilities: 5 USD, Miscellaneous: 0 USD</p>
<p>Produced quantity: 200 units, Defective: 10 units → sellable = 190.</p>
<p>The calculator (Jewellery Cost Calculator) computes a total batch cost of <strong>≈ 126 USD</strong> and a unit cost of <strong>≈ 0.66 USD</strong>.</p>
<h2>Next steps</h2>
<p>Choose a pricing method (markup, target margin, or manual price) to obtain a selling price.</p>
<p>Read the <a href="/guide/material-and-labor-costs/">Material and Labor Costs guide</a> for conversion details.</p>
<p>Read the <a href="/guide/markup-vs-profit-margin/">Markup vs. Profit Margin guide</a> for pricing theory.</p>
<p>Use the <a href="/jewellery-cost/">Jewellery Cost Calculator</a> to apply these numbers.</p>
`,
  },
  {
    slug: "guide/material-and-labor-costs",
    title: "How to Calculate Material and Labor Costs",
    description:
      "Guide on converting purchase quantities to consumed quantities, handling unit conversions, and accounting for labor hours and rates.",
    html: `
<h2>Purchase vs. consumption</h2>
<p>Materials are bought in bulk (purchase quantity). Only a portion is used for a specific batch (consumed quantity). The engine converts both quantities to a common base unit before calculating the cost proportion.</p>
<h2>Supported unit categories</h2>
<p>The engine recognises three categories (see <a href="/guide/markup-vs-profit-margin/">Markup vs. Profit Margin</a> for details):</p>
<ul>
  <li>Mass: mg, g, kg, oz, lb</li>
  <li>Volume: ml, L, fl oz</li>
  <li>Count: pieces, units</li>
</ul>
<p>Both purchase and consumed units must belong to the same category; otherwise the calculator returns an error.</p>
<h2>Example conversion</h2>
<table>
  <thead><tr><th>Material</th><th>Purchase qty</th><th>Purchase unit</th><th>Consumed qty</th><th>Consumed unit</th></tr></thead>
  <tbody>
    <tr><td>Wax</td><td>2</td><td>kg</td><td>1500</td><td>g</td></tr>
    <tr><td>Essential oil</td><td>500</td><td>ml</td><td>0.3</td><td>L</td></tr>
  </tbody>
</table>
<p>2 kg of wax = 2000 g. Consumed 1500 g → cost proportion = 1500 / 2000 = 0.75 of the purchase price.</p>
<h2>Labor cost</h2>
<p>Labor rows contain an <em>hours</em> field and an <em>hourly rate</em> field. The cost is simply <code>hours × rate</code>. Multiple labor rows are summed.</p>
<h2>Process loss and double‑counting</h2>
<p>Wastage is handled by specifying a consumed quantity that is lower than the purchase quantity. Do **not** also add a separate “wastage” line; the conversion already accounts for the proportion used.</p>
<p>See the <a href="/guide/how-to-calculate-handmade-cost/">main cost guide</a> for a full example.</p>
`,
  },
  {
    slug: "guide/markup-vs-profit-margin",
    title: "Markup vs. Profit Margin: How to Price Handmade Products",
    description:
      "Clear explanation of markup and profit‑margin pricing, with formulas and a side‑by‑side numerical comparison.",
    html: `
<h2>Definitions</h2>
<p><strong>Markup %</strong> adds a percentage on top of the unit cost:</p>
<pre>selling_price = unit_cost × (1 + markup_pct / 100)</pre>
<p><strong>Profit margin % (target margin)</strong> is the desired proportion of profit relative to revenue:</p>
<pre>selling_price = unit_cost ÷ (1 - margin_pct / 100)</pre>
<h2>Why they differ</h2>
<p>Markup is calculated on cost, while margin is calculated on revenue. A 20 % markup on a $10 cost yields $12. But a 20 % margin on a $10 cost requires $12.5 selling price because $2.5 profit is 20 % of $12.5.</p>
<h2>Side‑by‑side example</h2>
<table>
  <thead><tr><th>Metric</th><th>Unit cost</th><th>Markup 20 %</th><th>Margin 20 %</th></tr></thead>
  <tbody>
    <tr><td>Selling price</td><td>$10.00</td><td>$12.00</td><td>$12.50</td></tr>
    <tr><td>Profit per unit</td><td>$10.00</td><td>$2.00</td><td>$2.50</td></tr>
    <tr><td>Profit margin</td><td>0 %</td><td>16.7 %</td><td>20 %</td></tr>
  </tbody>
</table>
<h2>Choosing the right method</h2>
<p>If you want a simple cushion over cost, use markup. If you need a specific profit ratio (e.g., to meet a business plan), use target margin.</p>
<p>Both options are available in the <a href="/candle-cost/">Candle Cost Calculator</a>, <a href="/soap-cost/">Soap Cost Calculator</a> and <a href="/jewellery-cost/">Jewellery Cost Calculator</a>.</p>
`,
  },
  {
    slug: "guide/pricing-specific-products",
    title: "How to Price Handmade Candles, Soap, and Jewellery",
    description:
      "Product‑specific cost considerations for candles, soap, and jewellery, with links to the specialised calculators.",
    html: `
<h2>Candles</h2>
<p>Key cost items: wax (mass), fragrance (volume), wicks (count), containers (count), and labor (mixing, pouring). Batch size often matters because wax melts have a fixed overhead per melt.</p>
<p>Use the <a href="/candle-cost/">Candle Cost Calculator</a> to model these variables.</p>
<h2>Soap</h2>
<p>Costs include oils (mass), lye (mass), additives (mass or volume), molds (count) and curing time (labor). Soap recipes frequently involve a high proportion of water, which is a free ingredient and therefore omitted from cost.</p>
<p>Use the <a href="/soap-cost/">Soap Cost Calculator</a> for precise batch costing.</p>
<h2>Jewellery</h2>
<p>Materials may be counted (beads, findings) or weighed (metal, wire). Packaging often dominates variable cost. Labor can include design, assembly, and finishing.</p>
<p>Use the <a href="/jewellery-cost/">Jewellery Cost Calculator</a>.</p>
<h2>General advice</h2>
<p>Start with a thorough material bill‑of‑materials, include realistic labor rates, add overhead and utilities, then pick a pricing method from the <a href="/guide/markup-vs-profit-margin/">Markup vs. Profit Margin guide</a>.</p>
<section class="pricing-channels">
<h2>Wholesale vs. retail pricing</h2>
<p>Set a retail price from your full unit cost, then decide separately whether wholesale orders leave enough profit. Include materials, packaging, paid production time, overhead, utilities, and expected defects. Track one-time setup costs separately and decide how you will recover them rather than silently ignoring them.</p>
<p>Wholesale prices are lower because buyers resell the product. They still need to cover your unit cost and leave your target profit after volume discounts, payment fees, and shipping commitments. Ask buyers what retail margin they expect; a standard multiplier will not fit every product or market.</p>
<p>For example, if the full unit cost is $8, a $12 wholesale price leaves $4 gross profit before selling expenses. If a retailer sells it for $24, the retailer has a 50% gross margin before its own costs. Check that the retail price is realistic for your market, and do not accept a wholesale price below your full cost on the assumption that volume will make up the loss.</p>
<h2>Check every sales channel</h2>
<p>Compare direct, marketplace, and wholesale sales separately. Account for platform and payment fees, fulfillment, returns, delivery, and tax treatment. If these costs differ by channel, use a distinct price or add a clearly tracked channel cost instead of treating every sale as equally profitable. Review local rules for displayed taxes and wholesale terms.</p>
</section>
`,
  },
];
for (const g of guides) {
  const outDir = join(OUT, g.slug);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(
    join(outDir, "index.html"),
    rawPage(g.title, `/${g.slug}/`, g.html, g.description),
  );
}

const guideIndexBody = `
<p>Practical guides to batch costing, material and labor calculations, and pricing handmade products.</p>
<ul>${guides.map((guide) => `<li><a href="/${guide.slug}/">${esc(guide.title)}</a></li>`).join("")}</ul>
`;
mkdirSync(join(OUT, "guide"), { recursive: true });
writeFileSync(
  join(OUT, "guide", "index.html"),
  shell({
    title: `Guides — ${site.name}`,
    description: "Practical guides to calculating handmade product costs and choosing sustainable prices.",
    path: "/guide/",
    body: `<article class="calc"><h1>Guides</h1>${guideIndexBody}</article>`,
    jsonLd: [breadcrumbJsonLd([
      { name: site.name, path: "/" },
      { name: "Guides", path: "/guide/" },
    ])],
  }),
);

writeFileSync(
  join(OUT, "privacy", "index.html"),
  textPage("Privacy", "/privacy/", privacy),
);

// Browser bundle: inline the shared costing engine so calculator modules do not
// depend on Node-style ES module imports at runtime.
const unitSource = readFileSync(
  join(ROOT, "engine", "unitConversion.mjs"),
  "utf8",
).replace(/^export\s+/gm, "");
const engineSource = readFileSync(
  join(ROOT, "engine", "costEngine.mjs"),
  "utf8",
)
  .replace(/^import\s+.*;\s*$/gm, "")
  .replace(/^export\s+function\s+/gm, "function ");
const fnSrc = (c) => {
  let src = c.compute.toString();
  if (/^\s*compute\s*\(/.test(src))
    src = src.replace(/^\s*compute\s*/, "function ");
  return src;
};
const formulaEntries = calcs
  .map((c) => `  ${JSON.stringify(c.slug)}: ${fnSrc(c)}`)
  .join(",\n");
writeFileSync(
  join(OUT, "formulas.js"),
  `(function () {\n"use strict";\n${unitSource}\n${engineSource}\n` +
    `window.CalcSmith = window.CalcSmith || {};\nwindow.CalcSmith.calculateBatch = calculateBatch;\n` +
    `window.CalcSmith.formulas = {\n${formulaEntries}\n};\n})();\n`,
);

function findHtmlPages(dir, base = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return findHtmlPages(path, base);
    if (entry.isFile() && entry.name.endsWith(".html")) return [path.slice(base.length + 1)];
    return [];
  });
}

const sourcePages = findHtmlPages(OUT).filter((file) => file !== "404.html");
const pageRoutes = sourcePages.map((file) =>
  file === "index.html" ? "/" : `/${file.replace(/\/index\.html$/, "/")}`,
);
const pageRouteSet = new Set(pageRoutes);

for (const language of site.languages.filter(({ code }) => code !== site.language)) {
  sourcePages.forEach((file, index) => {
    const sourcePath = join(OUT, file);
    const outputPath = join(OUT, language.code, file);
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(
      outputPath,
      localizePageHtml(readFileSync(sourcePath, "utf8"), language, pageRoutes[index], pageRouteSet),
    );
  });
}

// sitemap + robots
const urls = [
  ...pageRoutes,
  ...site.languages
    .filter(({ code }) => code !== site.language)
    .flatMap(({ code }) => pageRoutes.map((path) => localizedPath(code, path))),
];
writeFileSync(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${esc(url(u))}</loc></url>`).join("\n")}\n</urlset>\n`,
);
writeFileSync(
  join(OUT, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${url("/sitemap.xml")}\n`,
);

// static assets
if (existsSync(join(ROOT, "public")))
  cpSync(join(ROOT, "public"), OUT, { recursive: true });
for (const f of ["style.css", "runtime.js", "i18n.js"])
  copyFileSync(join(ROOT, "static", f), join(OUT, f));
if (existsSync(join(ROOT, "static", "extra"))) {
  for (const f of readdirSync(join(ROOT, "static", "extra")))
    copyFileSync(join(ROOT, "static", "extra", f), join(OUT, f));
}

console.log(
  `CalcSmith: built ${calcs.length} calculators, ${guides.length} guides, and 4 information pages → dist/`,
);
