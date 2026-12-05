// Site configuration for MakerCost – CalcSmith static site generator
export default {
  // Branding
  name: "MakerCost",
  tagline: "Know what your handmade products really cost.",
  url: "https://makercost.pshashank.com.np", // placeholder domain
  socialImage: "/makercost-social.png",
  socialImageAlt: "MakerCost — free calculators for handmade product costing and pricing",
  googleSiteVerification: "",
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

};
