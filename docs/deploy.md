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

## HTTPS

The generated canonical URLs and sitemap use HTTPS, but static output cannot
redirect incoming HTTP requests. Enable HTTPS enforcement at the host. For
GitHub Pages, use **Repository Settings → Pages → Enforce HTTPS** after the
custom-domain certificate is ready. For other hosts, enable their HTTPS redirect
or “always use HTTPS” setting and verify that an HTTP request redirects once to
the HTTPS URL.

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

1. Add the HTML-tag verification value from Google Search Console to
   `googleSiteVerification` in `site.config.mjs`, rebuild, and deploy. The
   generator emits it as a `google-site-verification` meta tag. Alternatively,
   verify domain ownership with a DNS TXT record at your DNS provider.
2. In Search Console, submit `https://yourdomain.com/sitemap.xml`.
3. Be patient: new sites may take weeks to be crawled and longer to earn
   meaningful search traffic. That timeline is normal, not a failure.
