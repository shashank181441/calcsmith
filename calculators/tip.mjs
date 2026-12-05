export default {
  slug: "tip-calculator",
  category: "everyday",
  title: "Tip Calculator — Tip Amount & Split the Bill",
  h1: "Tip Calculator",
  description: "Calculate the tip and total bill, and split it between any number of people. Free and instant.",
  intro: "Work out the tip, the total, and how much each person pays.",
  fields: [
    { id: "bill", label: "Bill amount", type: "number", min: 0, placeholder: "80", default: 80, step: "any" },
    { id: "pct", label: "Tip percentage", type: "number", min: 0, max: 100, placeholder: "15", default: 15, step: "any", unit: "%" },
    { id: "people", label: "Split between", type: "number", min: 1, step: 1, default: 1, unit: "people" },
  ],
  compute(v) {
    if (v.bill == null || v.pct == null || v.people == null || v.people < 1) return [];
    const tip = v.bill * v.pct / 100;
    const total = v.bill + tip;
    const rows = [
      { label: "Tip", value: tip, format: "currency" },
      { label: "Total with tip", value: total, format: "currency" },
    ];
    if (v.people > 1) rows.push({ label: `Each of ${Math.floor(v.people)} people pays`, value: total / Math.floor(v.people), format: "currency" });
    return rows;
  },
  explanation: [
    "The tip is the bill multiplied by the tip percentage. The total is the bill plus the tip, and splitting divides that total equally.",
    "Enter the amount you want to use as the bill, choose a tip percentage, and enter the number of people sharing it. The calculation is bill × percentage ÷ 100; the total adds that tip to the bill, and each person's share divides the total equally. The calculator does not add tax, service charges, discounts, or separate fees, so decide whether they belong in the bill amount before calculating.",
    "Tipping customs and tax practices vary by location and service. Some people calculate a tip before tax, while others use the after-tax total; this tool simply applies the percentage to the amount you enter. It does not judge what tip is appropriate. For an uneven split or different orders, use the result as an equal-share estimate and adjust the amounts separately.",
    "Currency rounding can make the displayed per-person amount differ by a few cents from the exact total when multiplied back by the group size. For large groups, agree on how to handle any rounding remainder. The result is a planning aid, not a payment processor or a record of what anyone has paid.",
    "Before confirming the result, decide whether the tip is based on the meal subtotal or a full bill that includes drinks and shared fees. The calculator treats all entered value as one pool, so it cannot allocate different rates or costs to individual people."
  ],
  faqs: [
    { q: "What is a standard tip?", a: "In the US, 15–20% is common for table service. Other countries vary widely — in many places 10% or rounding up is the norm, and in some, tipping isn't expected at all." },
    { q: "Do I tip on the pre-tax or post-tax amount?", a: "Etiquette guides usually say pre-tax, but many people simply tip on the total. The difference is small; use whichever amount you enter as the bill." },
  ],
};
