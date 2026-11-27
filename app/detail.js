// Detail view: the modal that opens when a deal card is clicked.
// One job: fill the <dialog> with one deal's full evidence and any
// same-product listing at another store, then open it.
import { DEALS, CHECKED_AT, discountPct, savedAmount, verdictScore, SIGNAL_LABEL } from "./data.js";

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export function openDetail(dealId) {
  const deal = DEALS.find((d) => d.id === dealId);
  if (!deal) return;
  const dialog = document.getElementById("detail");
  const others = DEALS.filter((d) => d.name === deal.name && d.id !== deal.id);
  const pct = discountPct(deal);
  const compare = others.length
    ? "<h3>Same product elsewhere</h3><ul>" +
      others.map((o) => `<li><strong>${o.store}</strong> — ${money(o.sale)} (${discountPct(o)}% off) <a href="${o.link}" target="_blank" rel="noopener">open at ${o.store}</a></li>`).join("") +
      "</ul>"
    : "<p class=\"muted\">No other store in this finder lists the same product today — this is the only price we verified.</p>";
  dialog.innerHTML = `
    <button class="close" data-close aria-label="Close">✕</button>
    <p class="card-store">${deal.store} · ${deal.category}</p>
    <h2>${deal.name}</h2>
    <p class="detail-prices"><span class="sale">${money(deal.sale)}</span>
      <span class="usual"><s>${money(deal.usual)}</s></span>
      <span class="off">−${pct}% · save ${money(savedAmount(deal))}</span></p>
    <p><span class="verdict verdict-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span>
      <span class="score">Verdict score ${verdictScore(deal)}</span></p>
    <h3>Why this is a deal</h3>
    <p>${deal.evidence}</p>
    <h3>How it was checked</h3>
    <p>Price read at ${deal.store} on ${CHECKED_AT}. Source: ${deal.source}.</p>
    ${compare}
    <p><a class="cta" href="${deal.link}" target="_blank" rel="noopener">View this deal at ${deal.store} →</a></p>
    <p class="muted">Prices move on Black Friday — confirm the price at checkout before you buy.</p>`;
  dialog.showModal();
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); }, { once: true });
}
