import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = join(ROOT, "dist");
const CALCS = join(ROOT, "calculators");
const modules = await Promise.all(
  readdirSync(CALCS).filter(file => file.endsWith(".mjs")).map(async file => ({
    file,
    calc: (await import(pathToFileURL(join(CALCS, file)).href)).default
  }))
);

describe("Generated calculator HTML", () => {
  const titles = new Set();
  for (const { calc } of modules) {
    it(`${calc.slug} has correct field types and SEO markup`, () => {
      const page = join(DIST, calc.slug, "index.html");
      assert.ok(existsSync(page), `missing ${page}`);
      const html = readFileSync(page, "utf8");
      assert.match(html, /<h1\b/i);
      assert.match(html, /data-config=/);
      assert.match(html, /<title>[^<]+<\/title>/i);
      assert.match(html, /name="description"/i);
      assert.match(html, /rel="canonical"/i);
      const title = html.match(/<title>([^<]+)<\/title>/i)[1];
      assert.ok(!titles.has(title), `duplicate title: ${title}`);
      titles.add(title);
      for (const field of calc.fields) {
        if (field.type === "text") {
          assert.match(html, new RegExp(`<input type="text" id="${field.id}"`), `${field.id} should render as text`);
        }
        if (field.type === "repeatable") {
          assert.match(html, new RegExp(`data-repeatable="${field.id}"`), `${field.id} repeatable wrapper`);
          assert.match(html, new RegExp(`data-add="${field.id}"`), `${field.id} add button`);
        }
      }
    });
  }
});

describe("Generated not-found page", () => {
  it("writes a branded page with shared navigation and calculator links", () => {
    const page = join(DIST, "404.html");
    assert.ok(existsSync(page), `missing ${page}`);
    const html = readFileSync(page, "utf8");
    assert.match(html, /<header class="site-header">/);
    assert.match(html, /<footer class="site-footer">/);
    assert.match(html, /id="not-found-title"/);
    assert.match(html, /<meta name="robots" content="noindex">/);
    assert.doesNotMatch(html, /rel="canonical"/);
    assert.match(html, /href="\/#tools"/);
    assert.match(html, /class="not-found-links"/);
  });
});
