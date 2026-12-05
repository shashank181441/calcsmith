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
    "Materials, packaging, and labor rows accept repeatable entries. Compatible units are converted automatically, and the result includes a detailed cost breakdown.",
    "Start with the exact purchase pack and its price, then enter only the amount used for the batch. For example, if a 1 kg bag costs $20 and a batch uses 250 g, the material cost is $5. The calculator converts compatible mass, volume, or count units; purchase and consumed units must stay within the same unit category. Add separate rows for different materials instead of blending their prices.",
    "Count only packaging actually used, include every paid production task, and allocate a fair share of overhead such as studio rent or tool wear to the batch. Enter batch utilities and other expenses once to avoid double counting. Defective units reduce sellable quantity, so they increase the cost allocated to each remaining unit. Review the cost breakdown before choosing a markup or target margin; the suggested price is a starting point, not a guarantee of demand.",
    "For jewellery, combine counted findings and weighed metals without treating unlike units as interchangeable. Include clasps, jump rings, wire, beads or stones, backing cards, pouches, and boxes. Record design, assembly, finishing, and quality-check time. If a tool is reused, allocate its wear through overhead rather than charging the whole tool price to a single batch."
  ],
  faqs: [
    { q: "Can I add multiple material rows?", a: "Yes. Use Add in Materials to create a row for each component; enter its purchase amount, price, and consumed amount." },
    { q: "Which units can I use?", a: "Use matching categories: mass (mg, g, kg, oz, lb), volume (ml, L, fl oz), or count (pieces, units)." },
    { q: "How is the selling price calculated?", a: "Markup adds a percentage to unit cost; target margin calculates the price for a profit share of revenue; manual pricing uses the price you enter." }
  ]
};