// Site configuration for MakerCost – CalcSmith static site generator
export default {
  // Branding
  name: "MakerCost",
  tagline: "Know what your handmade products really cost.",
  url: "https://makercost.pshashank.com.np", // placeholder domain
  language: "en",
  locale: "en-US",
  currency: "USD",
  languages: [
    { code: "en", label: "English", locale: "en-US", dir: "ltr" },
    { code: "zh-CN", label: "Chinese (Simplified)", locale: "zh-CN", dir: "ltr" },
    { code: "zh-TW", label: "Chinese (Traditional)", locale: "zh-TW", dir: "ltr" },
    { code: "es", label: "Español", locale: "es-ES", dir: "ltr" },
    { code: "ar", label: "العربية", locale: "ar", dir: "rtl" },
    { code: "pt", label: "Português", locale: "pt-BR", dir: "ltr" },
    { code: "fr", label: "Français", locale: "fr-FR", dir: "ltr" },
    { code: "de", label: "Deutsch", locale: "de-DE", dir: "ltr" },
    { code: "ja", label: "日本語", locale: "ja-JP", dir: "ltr" },
    { code: "ru", label: "Русский", locale: "ru-RU", dir: "ltr" },
    { code: "hi", label: "हिन्दी", locale: "hi-IN", dir: "ltr" }
  ],

  // Colors – restrained green accent
  colors: {
    accent: "#884d35",
    accentDark: "#d59a79"
  },

  // Categories displayed on the homepage
  categories: [
    { id: "everyday", title: "Everyday", blurb: "Quick math for daily life." },
    { id: "money",    title: "Money",    blurb: "Interest, growth and savings." },
    { id: "tools",    title: "Calculators", blurb: "Handmade product costing & pricing tools." }
  ],

  // Footer note
  footerNote: "Results are estimates for informational purposes only.",

  // Monetization – leave empty until AdSense is approved
  adsenseClientId: "",

  // Open Graph / Twitter metadata (injected into <head>)
  // The placeholders are kept literal so they are substituted later by the generator.
  headExtra: `
    <meta property="og:title" content="\${site.name}" />
    <meta property="og:description" content="\${site.tagline}" />
    <meta property="og:url" content="\${site.url}" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="\${site.name}" />
    <meta name="twitter:description" content="\${site.tagline}" />
  `
};
