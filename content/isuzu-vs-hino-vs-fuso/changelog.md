# Change log: /guides/isuzu-vs-hino-vs-fuso revival (19 Dec 2026)

## Flag and diagnosis
- Search Console, 20 Sep to 18 Dec 2026: 6,328 impressions, 43 clicks, 0.68% CTR, average position 5.8. Previous 3 months: 1,342 impressions, 14 clicks, 1.0% CTR.
- 3,314 impressions (52%) came from Google AI features, at 0.69% CTR. Only 2.3% of impressions map to a visible query.
- Diagnosis: low CTR at a good position. Fix the title, the meta description and the opening answer. Correct the stale Hino ownership claim. Give the reader a reason to click: first-party stock and prices.

## Approved decisions
- Title tag: option B, "Isuzu vs Hino vs Fuso: Which Used Truck to Buy in SA" (52 characters). Approved.
- Meta description: option 2 (139 characters). The user didn't choose one, so I used option 2 because it matches title B. Revert to the original (136 characters) if preferred.
- H1: unchanged.
- The three "Overview" H2s became questions. Their content and order are kept. Approved with the audit.
- Experience details: none supplied. Every claim that needed first-hand proof is softened ("in our experience", "our view") or cut. None was invented.

## Size
- Words: about 820 before, 1,329 after (+62%). The original count comes from the page source, FAQ included. The revived count is the page file, without the publish package.
- H2s: 6 before, 7 after. FAQ H3s: 5 before, 5 after.
- Capsule ratio: 5 of 6 substantive H2 sections open with a capsule (83%). The isuzu, hino, fuso, same-company and compare sections have one. "Which brand should you choose?" keeps its original "Choose X if you..." narrative, and its first paragraph happens to answer the heading too. The FAQ is excluded from the count.

## Every addition and what it closes (length budget)
| Added | Words (approx.) | Closes |
|---|---|---|
| TL;DR | 73 | CTR, both halves. This is the answer AI features and snippets lift. It now names A-Z, the stock and prices, and gives a click reason. |
| Capsule at the top of each brand section and the comparison | ~190 | CTR in AI features and snippets. The answer comes first on each heading. Also matches the visible "hino vs isuzu", "fuso vs isuzu", "hino vs isuzu reliability" queries. |
| Stock and price facts in each brand section | ~110 | Click reason (first-party data no competitor has). Backs up the original "Fuso lowest entry price" claim. |
| Hino ownership paragraph | ~50 | The stale "Hino, a Toyota subsidiary" claim. Credibility and freshness. |
| Fuso distributor paragraph | ~45 | Replaces the unsupported "Mercedes-Benz dealers service Fuso" claim with the sourced distributor. |
| New H2 "Are Hino and Fuso the same company now?" | ~150 | A question created by the April 2026 merger that competing pages don't answer. It holds the sourced ownership facts in one place. |
| Table caveat paragraph | ~30 | Stops readers comparing medians unfairly. Needed for the new price rows to be honest. |
| Table rows changed (net +1 row) | n/a | Replaced the "Fuel economy: Good / Good / Good" row (no information) and the unsourced payload ranges with stock, price, year and load-class rows. |

## Preserved (equity lock)
- URL, topic, intent and H1.
- The "Which brand should you choose?" section and its three "Choose X if you..." paragraphs, plus the closing inspection line. The only edit: Hino's "Toyota-backed support" became "strong dealer support", and "heavier 10 ton-plus work" was added.
- All three brand sections: the opening paragraphs, the model-code lists (NPR, NLR, NQR, FRR, FSR, FVR, 300-Series, 500-Series, Canter), the common-uses bullets and the `/brands/*` links.
- The FAQ questions, unchanged and in the same order. Answers were corrected where claims were stale or unsourced.
- The comparison table format, the "our view" ratings for parts and resale, and the link to the inspection guide.

## Cut or softened
- "Hino, a Toyota subsidiary": out of date since 1 April 2026 (ARCHION). Rewritten and sourced.
- "Toyota dealerships across South Africa service Hino trucks" (body and FAQ 5): unsupported, because hino.co.za doesn't say so. Softened to "the Hino dealer network". Restore it if the owner confirms it first-hand.
- "Mercedes-Benz dealers service Fuso": not on fuso.co.za. Replaced with Daimler Truck Southern Africa as the authorised distributor (sourced).
- Fuel-economy bullets (all three brands) and the table row: no primary source. Cut.
- "Hino fuel economy slightly better than Fuso in some models": unsourced. Cut.
- Payload ranges (1 to 12 tons, 1 to 8 tons): unsourced. Replaced with load classes from our stock.
- "Isuzu is one of the most popular truck brands in South Africa": unsourced popularity claim. Replaced with "the brand we stock most" (first-party).
- "Canter... with low running costs": unsourced. Cut.
- Resale and parts ratings: no data either way. Kept as the dealer's view, labelled "our view" in the table and "in our experience" in the text. This is a known weakness. Upgrade it with the owner's trade-in examples when available.

## Sources (process record only; the page carries them inline)
- ARCHION, Hino and Mitsubishi Fuso joint press release, 1 April 2026: https://www.hino-global.com/corp/news/assets/20260401_EN.pdf (fetched, text extracted and confirmed).
- Fuso South Africa: https://www.fuso.co.za/ (fetched: Daimler Truck Southern Africa named as authorised distributor, East London plant, service centre network).
- First-party: A-Z inventory and spares tables, queried 19 Dec 2026.
- Not used: hino.co.za and isuzu.co.za (fetched, but they don't state the distribution or network facts the page needed). Dealer, Alibaba and lender comparison blogs from other countries were rejected as sources.

## Implementation notes
- In the live page, the stock counts, prices, year ranges and load classes should come from live inventory (`lib/brand-stock.ts` helpers), not this 19 December snapshot.
- Update `CONTENT_DATES['/guides/isuzu-vs-hino-vs-fuso'].modified` to the publish date. This is a real content change.
