// Grid rendering + control wiring for the deal finder.
// One job: turn the filtered deal list into cards, keep the stats bar and
// the result count honest, and hand clicks to the detail view.
import { DEALS, CHECKED_AT, CATEGORIES, STORES, discountPct, savedAmount, verdictScore, SIGNAL_LABEL } from "./data.js";
import { state, applyFilters, counts } from "./filters.js";
import { openDetail } from "./detail.js";

const grid = document.getElementById("grid");
const resultCount = document.getElementById("result-count");
const statsBar = document.getElementById("stats");

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

function card(deal) {
  const pct = discountPct(deal);
  const el = document.createElement("article");
  el.className = "card";
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", `${deal.name} at ${deal.store}, ${money(deal.sale)}, ${pct}% off. Open details.`);
  el.innerHTML = `
    <div class="card-top"><span class="store">${deal.store}</span><span class="cat">${deal.category}</span></div>
    <h3>${deal.name}</h3>
    <p class="prices"><span class="sale">${money(deal.sale)}</span>
      <span class="usual"><s>${money(deal.usual)}</s></span>
      <span class="off">−${pct}%</span></p>
    <p class="save-line">You save ${money(savedAmount(deal))} · verdict score ${verdictScore(deal)}</p>
    <p><span class="verdict verdict-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span></p>
    <p class="evidence">${deal.evidence}</p>
    <p class="meta">Checked ${CHECKED_AT} — ${deal.source}</p>
    <p class="actions"><a class="cta" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} →</a>
      <span class="hint">click card for details</span></p>`;
  const open = (e) => { if (e.target.closest("a")) return; openDetail(deal.id); };
  el.addEventListener("click", open);
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDetail(deal.id); } });
  return el;
}

function renderStats() {
  const c = counts(DEALS);
  statsBar.innerHTML = `
    <span><strong>${c.total}</strong> verified deals</span>
    <span><strong>${c.avg}%</strong> average discount</span>
    <span><strong>${c.newLows}</strong> new lows</span>
    <span>biggest saving <strong>${money(c.maxSave)}</strong></span>
    <span>6 stores · all prices checked ${CHECKED_AT}</span>`;
}

function render() {
  const visible = applyFilters(DEALS);
  grid.replaceChildren(...visible.map(card));
  resultCount.textContent = visible.length === DEALS.length
    ? `Showing all ${visible.length} deals — best verdict first`
    : `Showing ${visible.length} of ${DEALS.length} deals`;
  if (!visible.length) {
    grid.innerHTML = `<p class="empty">No deals match those filters. Lower the minimum discount or clear the search.</p>`;
  }
}

function buildChips() {
  const wrap = document.getElementById("chips");
  CATEGORIES.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (c === "All" ? " active" : "");
    b.textContent = c;
    b.setAttribute("aria-pressed", c === "All" ? "true" : "false");
    b.addEventListener("click", () => {
      state.category = c;
      wrap.querySelectorAll(".chip").forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-pressed", "false"); });
      b.classList.add("active");
      b.setAttribute("aria-pressed", "true");
      render();
    });
    wrap.appendChild(b);
  });
}

function buildStores() {
  const sel = document.getElementById("store");
  STORES.forEach((s) => {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    sel.appendChild(o);
  });
  sel.addEventListener("change", () => { state.store = sel.value; render(); });
}

function wireControls() {
  document.getElementById("search").addEventListener("input", (e) => { state.query = e.target.value; render(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  const slider = document.getElementById("min-discount");
  const label = document.getElementById("min-discount-label");
  slider.addEventListener("input", () => {
    state.minDiscount = Number(slider.value);
    label.textContent = state.minDiscount === 0 ? "any discount" : `at least ${state.minDiscount}% off`;
    render();
  });
}

buildChips();
buildStores();
wireControls();
renderStats();
render();
