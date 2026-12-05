# Deploying

CalcSmith outputs plain static files to `dist/`. Any static host serves them.

Before deploying, set `url` in `site.config.mjs` to your real domain — it feeds the
canonical URLs and the sitemap.

The build writes the sitemap to `dist/sitemap.xml`, served at
`https://<your-domain>/sitemap.xml`. It also generates a branded `dist/404.html`.
Publish the `dist/` directory unchanged so static hosts can serve that page for
unknown URLs with an HTTP 404 status.

English pages use the root paths; translated pages use locale prefixes such as
`/es/`, `/zh-CN/`, and `/ar/`. The build generates each page in every configured
language, adds reciprocal `hreflang` and self-canonical links, and lists all
language URLs in the sitemap. The language selector links to the equivalent page
in the selected language.

## Vercel (fastest)

```bash
npx vercel --prod
```

The included `vercel.json` sets the build command and output directory. Every
`git push` (if you connect the repo) or `vercel --prod` rebuilds the site.

## Netlify

Build command `node build.js`, publish directory `dist`. No plugins needed.

## Cloudflare Pages

Framework preset: None. Build command `node build.js`, output directory `dist`.

## GitHub Pages

Build locally (or in an Action) and push `dist/` to the `gh-pages` branch. Note that
project pages live under a subpath (`user.github.io/repo/`) — set `url` accordingly.
The included Pages workflow uploads `dist/`; GitHub Pages automatically serves its
`404.html` for missing pages.

## After the first deploy

1. Verify the site in Google Search Console (add the verification meta tag via
   `headExtra` in `site.config.mjs`).
2. Submit `https://yourdomain.com/sitemap.xml` in Search Console.
3. Be patient: new sites typically take weeks to index and 6–12 months to build
   meaningful search traffic. That timeline is normal, not a failure.
