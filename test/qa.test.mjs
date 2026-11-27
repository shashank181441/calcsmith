import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const CALC_ROOT = join(ROOT, "calculators");
const DIST_ROOT = join(ROOT, "dist");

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

describe("Generated guide and site pages", () => {
  it("generates all four guide pages", () => {
    const guides = [
      "how-to-calculate-handmade-cost",
      "material-and-labor-costs",
      "markup-vs-profit-margin",
      "pricing-specific-products"
    ];
    for (const slug of guides) {
      assert.ok(existsSync(join(DIST_ROOT, "guide", slug, "index.html")), slug);
    }
  });

  it("generates a sitemap with unique URLs", () => {
    const sitemap = readFileSync(join(DIST_ROOT, "sitemap.xml"), "utf8");
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    assert.ok(urls.length >= 15);
    assert.equal(new Set(urls).size, urls.length, "sitemap URLs must be unique");
  });
});
