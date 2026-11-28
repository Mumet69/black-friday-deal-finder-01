// DealHound — one job: filter and sort the deals list.
// Pure functions over DEALS; no DOM here.
function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

const VERDICT_RANK = { "new-low": 0, "strong": 1, "routine": 2 };

function filterDeals(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter(function (d) {
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (q) {
      const hay = (d.product + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function sortDeals(deals, mode) {
  const list = deals.slice();
  if (mode === "discount") list.sort(function (a, b) { return discountPct(b) - discountPct(a) || a.sale - b.sale; });
  else if (mode === "price-asc") list.sort(function (a, b) { return a.sale - b.sale; });
  else if (mode === "price-desc") list.sort(function (a, b) { return b.sale - a.sale; });
  else if (mode === "verdict") list.sort(function (a, b) { return VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a); });
  return list;
}

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}
