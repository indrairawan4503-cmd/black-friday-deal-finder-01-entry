// Filter + sort state and logic for the deal grid.
// One job: given the full deal list and the control values, return the
// visible deals in display order. Pure functions, no DOM here.
import { discountPct, verdictScore } from "./data.js";

export const state = {
  query: "",
  category: "All",
  store: "All stores",
  minDiscount: 0,
  sort: "verdict",
};

export function applyFilters(deals) {
  const q = state.query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All stores" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (q && !(d.name + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    verdict: (a, b) => verdictScore(b) - verdictScore(a) || discountPct(b) - discountPct(a),
    discount: (a, b) => discountPct(b) - discountPct(a) || verdictScore(b) - verdictScore(a),
    price: (a, b) => a.sale - b.sale,
    savings: (a, b) => (b.usual - b.sale) - (a.usual - a.sale),
  };
  return out.sort(by[state.sort] || by.verdict);
}

export function counts(deals) {
  const total = deals.length;
  const avg = total ? Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / total) : 0;
  const maxSave = total ? Math.max(...deals.map((d) => d.usual - d.sale)) : 0;
  const newLows = deals.filter((d) => d.signal === "new-low").length;
  return { total, avg, maxSave, newLows };
}
