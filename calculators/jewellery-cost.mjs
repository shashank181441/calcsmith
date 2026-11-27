// Jewellery Cost Calculator – uses repeatable fields for materials, packaging, and labor.
import { calculateBatch } from "../engine/costEngine.mjs";

export default {
  slug: "jewellery-cost",
  category: "tools",
  title: "Jewellery Cost Calculator — Batch Cost & Pricing",
  h1: "Jewellery Cost Calculator",
  description: "Calculate material, packaging, labor, and pricing for a batch of handmade jewellery. Supports repeatable components and automatic unit conversion.",
  intro: "Enter jewellery batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.",
  fields: [
    { id: "productName", label: "Product name", type: "text", placeholder: "Silver Necklace", default: "Silver Necklace" },
    { id: "jewelleryType", label: "Jewellery type", type: "select", default: "necklace", options: [
        { value: "necklace", label: "Necklace" },
        { value: "bracelet", label: "Bracelet" },
        { value: "earrings", label: "Earrings" },
        { value: "ring", label: "Ring" },
        { value: "other", label: "Other" }
      ] },
    { id: "producedQty", label: "Batch quantity (units produced)", type: "number", min: 0, placeholder: "100", default: 100, step: "any" },
    { id: "defectiveQty", label: "Defective units", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "currency", label: "Currency (ISO code)", type: "text", placeholder: "USD", default: "USD" },
    {
      id: "materials",
      label: "Materials",
      type: "repeatable",
      subFields: [
        { id: "name", label: "Material name", type: "text", placeholder: "Beads", default: "Beads" },
        { id: "purchaseQty", label: "Purchase quantity", type: "number", min: 0, placeholder: "500", step: "any" },
        { id: "purchaseUnit", label: "Purchase unit", type: "select", default: "g", options: [
            { value: "mg", label: "mg" }, { value: "g", label: "g" }, { value: "kg", label: "kg" }, { value: "oz", label: "oz" }, { value: "lb", label: "lb" }
          ] },
        { id: "purchasePrice", label: "Purchase price (per purchaseQty)", type: "number", min: 0, placeholder: "10", step: "any" },
        { id: "consumedQty", label: "Consumed quantity", type: "number", min: 0, placeholder: "400", step: "any" },
        { id: "consumedUnit", label: "Consumed unit", type: "select", default: "g", options: [
            { value: "mg", label: "mg" }, { value: "g", label: "g" }, { value: "kg", label: "kg" }, { value: "oz", label: "oz" }, { value: "lb", label: "lb" }
          ] }
      ]
    },
    {
      id: "packaging",
      label: "Packaging",
      type: "repeatable",
      subFields: [
        { id: "name", label: "Packaging name", type: "text", placeholder: "Jewellery box", default: "Jewellery box" },
        { id: "purchaseQty", label: "Purchase quantity", type: "number", min: 0, placeholder: "200", step: "any" },
        { id: "purchaseUnit", label: "Purchase unit", type: "select", default: "pieces", options: [
            { value: "pieces", label: "pieces" }, { value: "units", label: "units" }
          ] },
        { id: "purchasePrice", label: "Purchase price (per purchaseQty)", type: "number", min: 0, placeholder: "5", step: "any" },
        { id: "consumedQty", label: "Consumed quantity", type: "number", min: 0, placeholder: "150", step: "any" },
        { id: "consumedUnit", label: "Consumed unit", type: "select", default: "pieces", options: [
            { value: "pieces", label: "pieces" }, { value: "units", label: "units" }
          ] }
      ]
    },
    {
      id: "labor",
      label: "Labor",
      type: "repeatable",
      subFields: [
        { id: "name", label: "Task", type: "text", placeholder: "Assemble pieces", default: "Assemble pieces" },
        { id: "hours", label: "Hours", type: "number", min: 0, placeholder: "2", step: "any" },
        { id: "rate", label: "Hourly rate", type: "number", min: 0, placeholder: "15", step: "any" }
      ]
    },
    { id: "overhead", label: "Overhead (flat amount)", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "utilities", label: "Utilities (flat amount)", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "misc", label: "Miscellaneous expenses", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "pricingMode", label: "Pricing method", type: "select", default: "markup", options: [
        { value: "markup", label: "Markup %" },
        { value: "margin", label: "Target profit margin %" },
        { value: "manual", label: "Manual selling price" }
      ] },
    { id: "markupPct", label: "Markup percentage", type: "number", min: 0, placeholder: "20", default: 20, step: "any" },
    { id: "marginPct", label: "Target margin percentage", type: "number", min: 0, max: 99, placeholder: "25", default: 25, step: "any" },
    { id: "manualPrice", label: "Manual selling price per unit", type: "number", min: 0, placeholder: "30", default: 30, step: "any" }
  ],
  compute(v) {
    try {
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
          manualPrice: v.manualPrice
        }
      };
      const result = calculateBatch(input);
      const rows = [];
      rows.push({ label: "Total material cost", value: result.totals.totalMaterialCost, format: "currency" });
      rows.push({ label: "Total packaging cost", value: result.totals.totalPackagingCost, format: "currency" });
      rows.push({ label: "Total labor cost", value: result.totals.totalLaborCost, format: "currency" });
      rows.push({ label: "Overhead", value: result.breakdown.overhead, format: "currency" });
      rows.push({ label: "Utilities", value: result.breakdown.utilities, format: "currency" });
      rows.push({ label: "Miscellaneous", value: result.breakdown.misc, format: "currency" });
      rows.push({ label: "Total batch cost", value: result.totals.totalBatchCost, format: "currency" });
      rows.push({ label: "Sellable units", value: result.quantities.sellableQty, format: "integer" });
      rows.push({ label: "Cost per sellable unit", value: result.unitCost, format: "currency" });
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
    "This calculator gathers jewellery batch details, materials, packaging, and labor, then uses the MakerCost costing engine to compute total costs, unit cost, and pricing based on the selected method.",
    "Materials, packaging, and labor are entered via repeatable tables. The engine handles unit conversion and validates inputs."
  ],
  faqs: [
    { q: "Can I add multiple material rows?", a: "Yes – click the Add button next to Materials to add rows. Each row needs name, quantities, units, and price." },
    { q: "What units are supported for materials?", a: "Mass: mg, g, kg, oz, lb. Volume: ml, L, fl oz. Count: pieces, units. Purchase and consumed units must belong to the same category." },
    { q: "How does the pricing method work?", a: "Markup adds a percentage on top of unit cost. Target margin computes the selling price needed for the desired profit margin. Manual lets you set any price." }
  ]
};