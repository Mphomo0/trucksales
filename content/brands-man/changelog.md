# Change log: /brands/man revival (20 Dec 2026)

## Flag and diagnosis
- Search Console, 18 Sep to 17 Dec 2026: 1,927 impressions, 23 clicks, 1.19% CTR, average position 9.3. The 3 months before: 399 impressions, 8 clicks, 2.01% CTR, position 8.4.
- All of this data comes from before PR #12 (merged 18 Dec), which added the stock-based meta description and model table.
- Page type: transactional brand page, so it got the service-page treatment (proof, internal links, weak sections rewritten), not a capsule-blog rewrite.
- Diagnosis 1, low CTR at the bottom of page 1: "man trucks for sale" (346 impressions, position 8.9, 2 clicks) and "man truck for sale" (123, position 9.1, 0 clicks). Above us in the results are listing sites with large MAN stock (AutoTrader; MarketBook with 552 MAN trucks), MAN TopUsed and dealers.
- Diagnosis 2, copy did not match stock: the page promised TGL and "heavy-duty rigid trucks". Stock was one 2021 TGM 25-280 curtain side and two 2007 TGA26-350 71-seater buses. Buyers searching "man tgm for sale" (12 impressions, position 7.8) landed on copy about a different range, and the buses were not mentioned at all.
- Diagnosis 3, the Gauteng queries already convert at position 6 to 8 with 4 to 5% CTR ("man trucks for sale in gauteng", "man truck for sale in gauteng"), so the Gauteng and branch angle stays.
- Not chased: new-truck pricing, tractor units (TGX/TGS) and Cape Town/Durban queries. We do not stock these.

## Approved decisions
- Title: kept, "Used MAN Trucks for Sale | A-Z Truck Sales" (42 characters). Approved.
- Meta description: the live stock-based one is kept (the default; measure PR #12 first).
- Branch: built on feat/revive-brands-isuzu. Approved.
- "Fix everything that you picked up on this page": approved. That covers every cut, soften and correction in the audit table, the em-dash about heading, the stock/copy mismatch, and the display-name bugs. The data classification of the buses is a database change and is handled separately (see Known weaknesses).
- Open audit questions, answered from the business's own listings because no answer was given:
  - "MAN DE Haan Challenger" is a bus: its listing text reads "2007 MAN TGA26-350 71 SEATER DE HAAN CHALLENGER BUS ... 6X4".
  - Buses are mentioned on the page, because two of the three MAN listings are buses.
  - MAN spares: none of the 28 spares listed on /spares are MAN, so the "we stock common MAN spares" claim was cut. It was replaced with the spares page's own statement that the team "can source specific parts".
- Experience details: none supplied. Only facts from A-Z's own listings were added (curtain side body, mesh dropsides, sold with COF, Boksburg branch, export paperwork). No first-hand claims were invented.

## Size
- Words in `<main>`: 403 before, 493 after (+22%, inside the 30% budget). Both counts use the same method: rendered main text including the stock cards.
- H2s: 6 before, 6 after (the about heading was renamed). FAQs: 5 before, 5 after.
- Capsule ratio: not applicable (service page). Each FAQ answer opens with a direct answer.

## Each change and what it closes
| Added or changed | Words (approx.) | Closes |
|---|---|---|
| Hero names TGM rigid trucks and MAN buses instead of TGL | about 0 net | Diagnosis 2 |
| About heading "MAN Trucks: TGM and TGA Models in Gauteng" (was the em-dash "German Engineering, South African Proven") | about 0 net | Em-dash rule; two unsourced claims; names the models we stock; keeps Gauteng (Diagnosis 3) |
| About paragraph 1: MAN SA's current range and the TGM as the medium-duty truck, both linked | about 0 net | Replaces "one of Europe's leading…" and "known for build quality…" (citation audit) |
| About paragraph 2, new: TGM engine and chassis specs from MAN SA, TGM variants from CFAO, our TGM 25-280 listing details | ~70 | Diagnosis 2 ("man tgm for sale") and depth on a 403-word page; replaces the wrong "TGM up to 18 tons" |
| About paragraph 3, new: used MAN buses | ~25 | Diagnosis 2: two of three listings are buses |
| About paragraph 4, new: links to /tonnage/10-to-18-ton, /body-types/curtain-side-trucks and the export guide | ~40 | Internal links; the export offer is in every MAN listing but was absent from the page |
| Why list rewritten (5 points) | about 0 net | Approved cuts; new points are sourced specs or A-Z facts |
| stockIntro "Every MAN truck and bus…" | +2 | Stock is mostly buses |
| FAQ "What MAN truck models do you sell?" merged with "Does A-Z sell used MAN trucks?" | about -15 net | Diagnosis 2; removes TGL; keeps the branch detail and the body-type line |
| FAQ "Do you sell used MAN buses?", new | ~30 | Diagnosis 2 (honest coverage of stock) |
| FAQ "How much does a used MAN truck cost?", new | ~50 | The "How much does a Man truck cost?" People Also Ask question in the "man trucks for sale" results; points to the live price summary so it does not go stale |
| FAQ "Where can I view MAN trucks in Gauteng?", new | ~35 | Diagnosis 3 (Gauteng queries) |
| FAQ "Are MAN truck spares available?" rewritten | about 0 net | Cuts the unverified spares-stock claim and the unsourced "well-established network" |
| Fallback metaDescription and socialDescription | about 0 net | Both still said TGL; the social description shows on every share |

## Removed
- FAQ "Why buy a used MAN truck from A-Z?": all puffery (build quality, German engineering, fuel efficiency).
- FAQ "Are MAN trucks good for long-distance transport?": unsourced, and we stock no MAN tractor units.
- Why points: German engineering, driver comfort, fuel-efficient engines, long-distance capability, dealer and parts network.
- All TGL references.

## Preserved (equity lock)
- URL, H1, topic, intent, title, live stock summary, live meta description, model table, stock cards, buying guides, CTA, schema structure.
- "Every vehicle is available for viewing at our Alberton or Boksburg branch."
- The body-type line in the models FAQ ("dropside, box body, refrigerated and curtain side configurations").
- The house style of "Yes." openers and branch/stock pointers in FAQ answers.

## Citation fixes
| Original claim | Fix |
|---|---|
| "MAN is one of Europe's leading commercial vehicle manufacturers with a strong presence in South Africa" | Replaced with MAN SA's own range (TGM, TGS, TGX), linked |
| "Known for build quality, driver comfort and fuel-efficient engines" | Cut; replaced with cited TGM engine and chassis specs |
| "TGL … up to 7.5 tons" | Cut. No TGL in stock, MAN SA's site has no TGL model page, and 7.5 t is the bottom of the TGL class, not the top |
| "TGM … up to 18 tons" | Removed. CFAO sells a 6x2 TGM 25-280 new in SA, and we stocked one |
| "Well-established SA dealer and parts network" (why list and spares FAQ) | Cut |
| "We also stock common MAN spares at our branches" | Cut; none of the 28 spares on /spares are MAN |
| Long-distance claims (why list and FAQ) | Cut |

## Code changes
- `lib/text.ts` `formatDisplayName`:
  - MAN range codes (TGL, TGM, TGS, TGX, TGA, TGE) now stay uppercase, so "Tgm 25-280" becomes "TGM 25-280".
  - The particle "de" is title-cased rather than treated as a two-letter code, so "DE Haan" becomes "De Haan".
  - This fixes the brand-page model table, inventory titles, related-vehicle cards and Vehicle schema names. Two tests were added in `lib/text.test.ts`.

## Known weaknesses
- **Data, fixed 20 Dec 2026 on the user's instruction:** both bus listings were edited directly in the shared production database. Both rows: `bodyType` "other specialized" became "bus" and `truckSize` "10 to 18 ton" became null, so they leave the 10 to 18 ton page and show "Truck size: N/A". The De Haan row's model changed from "de haan challenger" to "tga26-350 de haan bus", kept short so its page title fits 60 characters. Both `name` fields now include "Bus". Slugs were unchanged. The rows were backed up first, and the update was guarded by `updatedAt` and run in one transaction. Live pages pick this up when their 24-hour cache refreshes.
- **Code for buses (on this branch):** "bus" was added to the detail-page use cases (the copy now says "This bus may be suitable…") and to the dashboard Create/Edit body-type dropdowns. Until this branch deploys, live detail pages use the generic truck use-case line.
- **Dashboard caveat:** the dashboard form requires a truck size. Editing either bus there will ask for one, and choosing any size puts it back on a tonnage page.
- The stock-specific lines ("Our recent stock has included…", "We have sold…") stay true after those vehicles sell, but they will read as dated if MAN stock changes completely. Review at the January recheck.
- CFAO Mobility is a MAN dealer, not MAN itself. It is used for the TGM variant names and the new-price comparison because MAN SA's pages give no variant list or price. The R1 811 250 price can change.
- The global TGM overview page (medium-duty) is MAN's global site, not the SA site; the SA spec page does not describe the TGM's role.
- The shared template heading "{Brand} Trucks — FAQ" still has an em dash (not approved for change).

## Sources (process record only; the page cites these inline)
- MAN South Africa, TGM specifications: https://www.man.eu/za/en/trucks/all-models/the-man-tgm/specifications/tgm_l-specifications.html (D0836, 6.9 L six-cylinder, 184/213/235 kW; chassis 4x2, 4x4, 6x2; links to TGS and TGX; TGL only in a cab footnote)
- MAN global, TGM and TGL overview: https://www.man.eu/global/en/truck/all-models/the-man-tgm-and-man-tgl/overview/tgm_l-overview.html ("suitable for medium-duty transport")
- CFAO Mobility, MAN TGM: https://www.cfaomobility.co.za/new-trucks/man/tgm (TGM 18-280 4x2, 18-240 4x4, 25-280 6x2)
- CFAO Mobility, MAN range: https://www.cfaomobility.co.za/new-trucks/man (TGM from R1 811 250)
- A-Z's own listings (20 Dec 2026): man-tgm-25-280-2021, man-tga26-350-71-seater-bus-2007, man-de-haan-challenger-2007

## Measure
- Baseline (18 Sep to 17 Dec): 1,927 impressions, 23 clicks, 1.19% CTR, position 9.3. "man trucks for sale" 346 impressions, position 8.9, 2 clicks; "man truck for sale" 123 impressions, position 9.1, 0 clicks. Recheck in mid to late January 2027 with the Hino, Fuso and Isuzu pages.
