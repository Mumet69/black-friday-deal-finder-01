// DealHound — one job: render the page from DEALS and wire the controls.
(function () {
  var grid = document.getElementById("grid");
  var statsEl = document.getElementById("stats");
  var countEl = document.getElementById("result-count");
  var emptyEl = document.getElementById("empty");
  var searchEl = document.getElementById("search");
  var chipsEl = document.getElementById("category-chips");
  var storeEl = document.getElementById("store-filter");
  var discountEl = document.getElementById("discount-filter");
  var sortEl = document.getElementById("sort");

  var state = { query: "", category: "", store: "", minDiscount: 0, sort: "discount" };

  var VERDICT_LABEL = { "new-low": "New low", "strong": "Strong deal", "routine": "Routine sale" };

  function verdictChip(deal) {
    return '<span class="v v-' + deal.verdict + '">' + VERDICT_LABEL[deal.verdict] + "</span>";
  }

  function compareHtml(deal) {
    if (!deal.alsoAt || !deal.alsoAt.length) return "";
    var parts = deal.alsoAt.map(function (a) {
      return a.store + " " + money(a.price);
    }).join(" · ");
    return '<p class="compare"><b>Compare:</b> also at ' + parts + "</p>";
  }

  function cardHtml(deal) {
    var pct = discountPct(deal);
    return '<article class="card">' +
      '<div class="card-top"><span class="store">' + deal.store + '</span><span class="category">' + deal.category + "</span></div>" +
      "<h2>" + deal.product + "</h2>" +
      '<div class="prices"><span class="sale">' + money(deal.sale) + '</span>' +
      '<span class="usual">' + money(deal.usual) + "</span>" +
      '<span class="off">' + pct + "% off</span></div>" +
      "<div>" + verdictChip(deal) + "</div>" +
      '<p class="evidence">' + deal.evidence + "</p>" +
      compareHtml(deal) +
      '<p class="meta">Checked ' + CHECKED + " · Source: " + deal.source + "</p>" +
      '<span class="spacer"></span>' +
      '<a class="store-link" href="' + deal.url + '" target="_blank" rel="noopener">View at ' + deal.store + " &rarr;</a>" +
      "</article>";
  }

  function renderStats() {
    var maxPct = 0, totalSaved = 0;
    DEALS.forEach(function (d) {
      maxPct = Math.max(maxPct, discountPct(d));
      totalSaved += d.usual - d.sale;
    });
    var stores = {};
    DEALS.forEach(function (d) { stores[d.store] = true; });
    var newLows = DEALS.filter(function (d) { return d.verdict === "new-low"; }).length;
    statsEl.innerHTML =
      "<span><b>" + DEALS.length + "</b> deals checked</span>" +
      "<span><b>" + Object.keys(stores).length + "</b> stores</span>" +
      "<span>Biggest cut <b>" + maxPct + "%</b></span>" +
      "<span><b>" + money(Math.round(totalSaved)) + "</b> total savings listed</span>" +
      "<span><b>" + newLows + "</b> record lows</span>";
  }

  function renderChips() {
    var cats = [];
    DEALS.forEach(function (d) { if (cats.indexOf(d.category) === -1) cats.push(d.category); });
    var html = '<button type="button" class="chip" data-cat="" aria-pressed="true">All</button>';
    cats.forEach(function (c) {
      html += '<button type="button" class="chip" data-cat="' + c + '" aria-pressed="false">' + c + "</button>";
    });
    chipsEl.innerHTML = html;
    chipsEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      state.category = btn.getAttribute("data-cat");
      var all = chipsEl.querySelectorAll(".chip");
      for (var i = 0; i < all.length; i++) all[i].setAttribute("aria-pressed", all[i] === btn ? "true" : "false");
      render();
    });
  }

  function renderStores() {
    var stores = [];
    DEALS.forEach(function (d) { if (stores.indexOf(d.store) === -1) stores.push(d.store); });
    stores.forEach(function (s) {
      var opt = document.createElement("option");
      opt.value = s; opt.textContent = s;
      storeEl.appendChild(opt);
    });
  }

  function render() {
    var list = sortDeals(filterDeals(DEALS, state), state.sort);
    grid.innerHTML = list.map(cardHtml).join("");
    countEl.textContent = list.length + " of " + DEALS.length + " deals shown";
    emptyEl.hidden = list.length > 0;
  }

  searchEl.addEventListener("input", function () { state.query = searchEl.value; render(); });
  storeEl.addEventListener("change", function () { state.store = storeEl.value; render(); });
  discountEl.addEventListener("change", function () { state.minDiscount = parseInt(discountEl.value, 10); render(); });
  sortEl.addEventListener("change", function () { state.sort = sortEl.value; render(); });

  renderStats();
  renderChips();
  renderStores();
  render();
})();
