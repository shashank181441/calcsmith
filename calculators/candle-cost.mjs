// Candle Cost Calculator – uses repeatable fields for materials, packaging, and labor.
import { calculateBatch } from "../engine/costEngine.mjs";

export default {
  slug: "candle-cost",
  category: "tools",
  title: "Candle Cost Calculator — Batch Cost & Pricing",
  h1: "Candle Cost Calculator",
  description: "Calculate material, packaging, labor, and pricing for a batch of candles. Supports repeatable components and automatic unit conversion.",
  intro: "Enter candle batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.",
  fields: [
    { id: "productName", label: "Product name", type: "text", placeholder: "Soy Candle", default: "Soy Candle" },
    { id: "candleType", label: "Candle type", type: "select", default: "container", options: [
        { value: "container", label: "Container" },
        { value: "pillar", label: "Pillar" },
        { value: "votive", label: "Votive" },
        { value: "wax-melt", label: "Wax‑melt" },
        { value: "other", label: "Other" },
      ] },
    { id: "producedQty", label: "Total candles produced", type: "number", min: 0, placeholder: "100", default: 100, step: "any" },
    { id: "defectiveQty", label: "Defective candles", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "currency", label: "Currency (ISO code)", type: "text", placeholder: "USD", default: "USD" },
    {
      id: "materials",
      label: "Materials",
      type: "repeatable",
      subFields: [
        { id: "name", label: "Material name", type: "text", placeholder: "Wax", default: "Wax" },
        { id: "purchaseQty", label: "Purchase quantity", type: "number", min: 0, placeholder: "1000", step: "any" },
        { id: "purchaseUnit", label: "Purchase unit", type: "select", default: "g", options: [
            { value: "mg", label: "mg" }, { value: "g", label: "g" }, { value: "kg", label: "kg" }, { value: "oz", label: "oz" }, { value: "lb", label: "lb" }
          ] },
        { id: "purchasePrice", label: "Purchase price (per purchaseQty)", type: "number", min: 0, placeholder: "12", step: "any" },
        { id: "consumedQty", label: "Consumed quantity", type: "number", min: 0, placeholder: "600", step: "any" },
        { id: "consumedUnit", label: "Consumed unit", type: "select", default: "g", options: [
            { value: "mg", label: "mg" }, { value: "g", label: "g" }, { value: "kg", label: "kg" }, { value: "oz", label: "oz" }, { value: "lb", label: "lb" }
          ] },
      ]
    },
    {
      id: "packaging",
      label: "Packaging",
      type: "repeatable",
      subFields: [
        { id: "name", label: "Packaging name", type: "text", placeholder: "Container" },
        { id: "purchaseQty", label: "Purchase quantity", type: "number", min: 0, placeholder: "200", step: "any" },
        { id: "purchaseUnit", label: "Purchase unit", type: "select", default: "pieces", options: [
            { value: "pieces", label: "pieces" }, { value: "units", label: "units" }
          ] },
        { id: "purchasePrice", label: "Purchase price (per purchaseQty)", type: "number", min: 0, placeholder: "5", step: "any" },
        { id: "consumedQty", label: "Consumed quantity", type: "number", min: 0, placeholder: "150", step: "any" },
        { id: "consumedUnit", label: "Consumed unit", type: "select", default: "pieces", options: [
            { value: "pieces", label: "pieces" }, { value: "units", label: "units" }
          ] },
      ]
    },
    {
      id: "labor",
      label: "Labor",
      type: "repeatable",
      subFields: [
        { id: "name", label: "Task", type: "text", placeholder: "Mix wax" },
        { id: "hours", label: "Hours", type: "number", min: 0, placeholder: "2", step: "any" },
        { id: "rate", label: "Hourly rate", type: "number", min: 0, placeholder: "15", step: "any" },
      ]
    },
    { id: "overhead", label: "Overhead (flat amount)", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "utilities", label: "Utilities (flat amount)", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "misc", label: "Miscellaneous expenses", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "pricingMode", label: "Pricing method", type: "select", default: "markup", options: [
        { value: "markup", label: "Markup %" },
        { value: "margin", label: "Target profit margin %" },
        { value: "manual", label: "Manual selling price" },
      ] },
    { id: "markupPct", label: "Markup percentage", type: "number", min: 0, placeholder: "20", default: 20, step: "any" },
    { id: "marginPct", label: "Target margin percentage", type: "number", min: 0, max: 99, placeholder: "25", default: 25, step: "any" },
    { id: "manualPrice", label: "Manual selling price per unit", type: "number", min: 0, placeholder: "10", default: 10, step: "any" },
  ],
  compute(v) {
    try {
      // v already contains arrays for repeatable fields (materials, packaging, labor)
      const input = {
        producedQty: v.producedQty,
        defectiveQty: v.defectiveQty,
        currency: v.currency,
        materials: v.materials,
        packaging: v.packaging,
        labor: v.labor,
        overhead: v.overhead,
        utilities: v.utilities,
        misc: v.misc,
        pricing: {
          mode: v.pricingMode,
          markupPct: v.markupPct,
          marginPct: v.marginPct,
          manualPrice: v.manualPrice,
        },
      };
      const result = calculateBatch(input);
      const rows = [];
      // Cost summary
      rows.push({ label: "Total material cost", value: result.totals.totalMaterialCost, format: "currency" });
      rows.push({ label: "Total packaging cost", value: result.totals.totalPackagingCost, format: "currency" });
      rows.push({ label: "Total labor cost", value: result.totals.totalLaborCost, format: "currency" });
      rows.push({ label: "Overhead", value: result.breakdown.overhead, format: "currency" });
      rows.push({ label: "Utilities", value: result.breakdown.utilities, format: "currency" });
      rows.push({ label: "Miscellaneous", value: result.breakdown.misc, format: "currency" });
      rows.push({ label: "Total batch cost", value: result.totals.totalBatchCost, format: "currency" });
      // Production summary
      rows.push({ label: "Sellable units", value: result.quantities.sellableQty, format: "integer" });
      rows.push({ label: "Cost per sellable unit", value: result.unitCost, format: "currency" });
      // Pricing summary
      rows.push({ label: "Selling price per unit", value: result.pricing.sellingPrice, format: "currency" });
      rows.push({ label: "Total potential revenue", value: result.revenue.batch, format: "currency" });
      rows.push({ label: "Total profit", value: result.profit.batch, format: "currency" });
      rows.push({ label: "Profit per unit", value: result.profit.perUnit, format: "currency" });
      rows.push({ label: "Profit margin", value: result.profit.marginPct / 100, format: "percent" });
      rows.push({ label: "Markup percentage", value: result.pricing.markupPct, format: "percent" });
      if (result.pricing.marginPct != null) {
        rows.push({ label: "Target margin percentage", value: result.pricing.marginPct / 100, format: "percent" });
      }
      return rows;
    } catch (e) {
      return [{ label: "Error", value: e.message }];
    }
  },
  explanation: [
    "This calculator gathers candle batch details, material, packaging, and labor information, then uses the MakerCost costing engine to compute total costs, unit cost, and suggested selling price based on the selected pricing method.",
    "Materials, packaging, and labor are entered via repeatable tables. The engine handles unit conversion, validates inputs, and returns a detailed financial breakdown."
  ],
  faqs: [
    { q: "Can I add multiple material rows?", a: "Yes – click the Add button next to Materials to add as many rows as needed. Each row needs name, quantities, units, and price." },
    { q: "What units are supported for materials?", a: "Mass units: mg, g, kg, oz, lb. Volume units: ml, L, fl oz. Count units: pieces, units. Purchase and consumed units must be from the same category." },
    { q: "How does the pricing method work?", a: "Markup adds a percentage on top of unit cost. Target margin computes the selling price needed to achieve the desired profit margin. Manual lets you set any selling price you like." }
  ],
};
