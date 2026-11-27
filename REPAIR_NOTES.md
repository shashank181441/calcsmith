# MakerCost repair notes

This repair keeps the existing zero-dependency Node.js static-site architecture.

## Defects found in the supplied project

1. `build.js` only had special rendering for `select`. Every other field was emitted as `<input type="number">`, including fields declared as `type: "text"` and `type: "repeatable"`.
2. The generated form configuration discarded field metadata and repeatable subfield definitions.
3. `static/runtime.js` treated every non-select field as a number and had no repeatable-row parser or Add/Remove behavior.
4. `dist/formulas.js` serialized calculator `compute()` methods but did not bundle `calculateBatch`, `convert`, or the unit category definitions. The browser-side costing calculators therefore referenced an undefined `calculateBatch`.
5. The previous smoke tests could pass while the browser calculator was unusable. The new tests check field types in generated HTML and execute the generated browser formula bundle in Node's VM.

## Changes made

- Correct text, number, select, and repeatable field rendering.
- Full calculator field definitions are embedded in each form's configuration.
- Repeatable materials, packaging, and labor rows can be added and removed.
- Pricing-mode-specific inputs are shown or hidden.
- Browser formula bundle now contains the shared unit conversion and costing engine.
- Result rendering uses DOM text nodes rather than inserting calculator labels/errors as HTML.
- Cost engine rejects non-finite values, zero purchase quantities, and zero-cost batches that would otherwise produce invalid pricing metrics.
- Replaced ineffective QA tests with source-module, engine, browser-bundle, generated-HTML, and guide/sitemap checks.
- Updated the build summary to count calculators, guides, and information pages accurately.

## Run locally

```bash
npm test
npm run dev
```

Open `http://localhost:8080`.

`npm run dev` rebuilds the static site before starting the local server.

## Verification boundary

Automated tests verify calculation functions, generated markup, and the browser formula bundle. They do not replace a final manual check in Chrome/Firefox for layout, keyboard interaction, and real browser behavior.

## Before production

Change `url` in `site.config.mjs` from the example placeholder to the actual production origin. Then rebuild and verify canonical URLs, Open Graph metadata, and sitemap URLs.
