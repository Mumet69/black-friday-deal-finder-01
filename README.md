[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=mumet69&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Mumet69/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=mumet69&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Mumet69/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=mumet69&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHound — Real Black Friday Deals 2026

A static deal finder with 35 real Black Friday and Cyber Monday deals, each
checked by hand on 27 November 2026 at the named store (Amazon, Best Buy,
Walmart, Target) or a named deals source (Tom's Guide, TechRadar, 9to5Toys,
Mashable, DealNews, Target and Best Buy releases).

Every deal card shows the product, the store, the sale price, the usual
price, the discount, an honest verdict (New low / Strong deal / Routine
sale), the evidence for the verdict, the source, and the exact time the
price was checked. A Compare line shows the same product at other stores
when I found it elsewhere. The finder is searchable and filterable by
category, store and discount, and sortable by discount, price or verdict.

## Run it

```sh
node main.ts            # writes app/, screenshots/ and dossier.json to $MAKEFUN_OUTPUT_DIR (default /output)
```

Node 22, standard library only. No build step, no network requests: the
site is plain HTML + CSS + JS under `app/` (`index.html`, `style.css`,
`data.js`, `filters.js`, `app.js` — one job per file).

## How the prices were verified

Each price was read on 27 Nov 2026, 15:34 WIB, from the store's own page or
a deals source that names the store. Store links open the store's own search
page for that exact product, so the link always lands on the product at
that store. "Usual price" is the store's own list price (or the maker's
list where the card says so). Two honest notes are in the footer: Amazon
raised the list price of some Echo, Fire and Kindle devices earlier this
year, and Black Friday prices change by the hour — the checked time on each
card is when the price was last seen. Nothing here is invented.

## License

MIT. See LICENSE.

---
Built for the make.fun bounty "Build the best real Black Friday deal finder" — ref x8txzvb2
