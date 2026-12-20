# Change log: /brands/fuso revival (20 Dec 2026)

## Flag and diagnosis
- Search Console, 18 Sep to 17 Dec 2026: 3,478 impressions, 18 clicks, 0.52% CTR, average position 9.8. The 3 months before: 1,137 impressions, 7 clicks, 0.62% CTR, position 10.7. The page first got impressions on 2 Aug 2026.
- All of this data comes from before PR #12 (merged 18 Dec), which added the live stock summary, the stock-based meta description and the model table to every brand page.
- Page type: transactional brand/category page. It got the service-page treatment (uniqueness, proof, internal links, weak sections rewritten), not a capsule blog rewrite.
- Diagnosis 1, low CTR on the main queries: "fuso truck for sale" (344 impressions, position 8.2, 0.58% CTR) and "fuso trucks for sale" (310 impressions, position 8.5, 0.32% CTR). The listings above us name the model and tonnage in their snippets. PR #12's meta description covers part of this.
- Diagnosis 2, tonnage queries stuck on page 2: "3ton / 7ton / 8ton / 4ton fuso truck for sale" brought 409 impressions at positions 12.5 to 17.0 with no clicks. The page stocks exactly these trucks but never linked Fuso model codes to tonnage.
- Not chased: the 1996 to 2008 year queries (about 105 impressions). The oldest truck in stock is a 2013.

## Approved decisions
- Title tag: kept, "Used Fuso Trucks for Sale | A-Z Truck Sales" (43 characters). Approved ("keep title").
- Meta description: kept as the live stock-based one. The user made no choice, so the default was to keep it and measure PR #12 first.
- H1: unchanged.
- Shared template heading "{Brand} Trucks — FAQ": not changed. Changing it affects all nine brand pages and was not approved, so the live Fuso page still shows one em dash in that heading.
- Fuso-only heading "Fuso Trucks — Light- and Medium-Duty Excellence" became "Fuso Trucks: Light- and Medium-Duty Excellence". Same words, colon instead of em dash.
- Experience details: none supplied. No first-hand claims were added and none were invented. The "Why buy a used Fuso truck from A-Z?" FAQ, the natural home for experience, was folded into the why list (see below). Experience can be added later.

## Size
- Words in `<main>`: 815 before, 1,112 after (+36%). Both counts use the same method: rendered main text including the 17 stock cards.
- H2s: 6 before, 6 after. FAQs: 5 before, 5 after.
- Capsule ratio: not applicable. Service page, so no capsule rewrite. Every new FAQ answer still opens with a direct one-line answer ("Usually a Canter or an FJ.").

## Each addition and what it closes (length budget, growth is over 30%)
| Added or changed | Words (approx.) | Closes |
|---|---|---|
| Hero intro names Canter, FJ and Fighter, plus "3 to 4 ton" and "8 ton" | +25 | Diagnosis 2. Puts the tonnage terms buyers search ("3ton", "4ton", "8ton fuso") in the first copy block. Also fixes "Canter and Fighter" when the stock includes three FJ16s. |
| About paragraph 2 rewritten with FUSO's Canter, FJ and Fighter GVM and payload, linked inline | +15 net | Citation audit. Replaces the wrong "3.5 to 8.5 tons GVM" (Canter) and "up to 18 tons GVM" (Fighter). |
| About paragraph 3, new: how to read Fuso model codes, with spec-sheet figures | ~95 | Diagnosis 2, the main gap. Explains why an FE7 is a "7 ton" by GVM and a "4 ton" by payload (the "7ton" vs "4ton" queries), and backs up the existing "tight turning circle" claim with the 6.8 m figure. |
| Why list: two unsourced points out, two tonnage points in | about 0 net | Removed "Excellent fuel economy — especially the Canter" (unsourced, em dash) and "Strong dealer network in South Africa" (unsourced). Added Canter about 2 to 4 tons and FJ/Fighter about 8 tons (Diagnosis 2). |
| stockIntro, new: "FE models are Canters, and FJ, FK and FM models are the heavier FJ and Fighter trucks." | +20 | Diagnosis 2. The stock cards only show codes ("2014 FUSO FE7-136"). This lets buyers and Google map the codes to Canter and Fighter. |
| FAQ "What does a 3, 4, 7 or 8 ton Fuso mean?", new | ~80 | Diagnosis 2. Direct answer to the stuck tonnage queries, in the same form as the Hino load FAQ from PR #12. |
| FAQ "How much does a used Fuso truck cost?", new | ~50 | Diagnosis 1. A price-intent answer for the main queries and for AI answers, mirroring the Hino price FAQ. Static wording on purpose: the live price is in the hero and meta. |

## Removed or merged (to stay at 5 FAQs)
- "Does A-Z Truck Sales sell used Fuso trucks?" and "What Fuso truck models do you sell?" merged into "What used Fuso trucks do you sell?" The yes/no answer was thin. Specs corrected, body types kept.
- "Why buy a used Fuso truck from A-Z?" removed. Its content (fuel economy, turning circle, reliability) repeated the why list, and the fuel economy claim was unsourced. Worth restoring once the owner supplies first-hand detail.

## Preserved (equity lock)
- URL, topic, transactional intent, title tag, H1, live stock summary, stock-based meta description, model table, 17 stock cards, ItemList, FAQPage and Breadcrumb schema, related guides, CTA.
- "Are Fuso Canter trucks good for city delivery?": kept. Wrong GVM corrected, "one of the most popular" softened to "a popular", "good fuel economy" replaced with the sourced turning radius.
- "Where can I view Fuso trucks in Gauteng?": unchanged.
- The original voice and phrases: "making it an ideal choice for businesses needing a manoeuvrable … truck for urban routes", "Every vehicle is available for viewing at our Alberton or Boksburg branch", "Payload depends on the body fitted, so confirm the figure for a specific truck with our team".
- Unsourced dealer opinions kept as the dealer's own view: "Reliable and easy to maintain", "Competitive pricing in the light-duty segment", "Wide range of body configurations".

## Citation fixes
| Original claim | Problem | Fix |
|---|---|---|
| Canter "3.5 to 8.5 tons GVM" (About, two FAQs) | Wrong. FUSO SA gives 5,400 to 7,500 kg. Only the Canter Lift reaches 8,550 kg. | Corrected and linked to FUSO's Canter page |
| Fighter "up to 18 tons GVM" | Wrong. FK/FM is 16,000 kg. The FN is a separate 25,000 kg range. | Corrected and linked to FUSO's Fighter FK/FM page |
| "Excellent fuel economy" (why list, two FAQs) | Unsourced | Removed |
| "Strong dealer network in South Africa" | Unsourced | Removed |
| "Fuso is a leading…", "one of the most popular choices" | Unsourced superlatives | Softened to "a Japanese commercial vehicle brand…", "a common choice" |
| "Tight turning circle" | Unsourced | Kept, now backed by the 6.8 m FE7-136 spec-sheet figure |

## Known weaknesses
- The spec sheets are FUSO's 2021 editions. Our stock runs from 2013 to 2022, so a given older truck may differ slightly. The copy says "lists" and "about" and points buyers to our team for a specific truck's figures.
- No spec sheet was found for the FE8-150 or FM25-270, so neither is given a figure.
- Data bug, not fixed: the model table shows "FE7-135 2014", but that truck's card and name say "2014 FUSO FE7-136" (slug `fuso-fe7-135-2014`). Needs the owner to confirm which is right.

## Code change
- `lib/inline-links.ts` (+ test): parses `[text](https://...)` in brand `about` paragraphs so they can cite sources inline. Only https links are recognised. Other brands are unaffected because none of their copy contains links. FAQ answers stay plain text, so the FAQPage schema is unchanged.

## Sources (process record only, the page cites these inline)
- FUSO SA Canter range: https://www.fuso.co.za/vehicles/medium-commercial-vehicles-35t-85t-gvm-ldt/fuso-canter/ (GVM 5,400 to 7,500 kg, payload about 2 to 4 tons)
- FUSO SA FJ (HCV): https://www.fuso.co.za/vehicles/heavy-commercial-vehicle-85-165t-gvm-mdt/fuso-fj-hcv/ (16,000 kg, about 8 tons)
- FUSO SA Fighter FK/FM: https://www.fuso.co.za/vehicles/heavy-commercial-vehicle-85-165t-gvm-mdt/fuso-fighter-fkfm/ (16,000 kg, about 8 tons)
- Canter FE7-136 spec sheet: GVM 7,500 kg, body + payload 5,040 kg, 100 kW, turning radius 6.8 m
- Canter FE6-109 spec sheet: GVM 6,500 kg, 81 kW, turning radius 6 m (checked, not cited on the page)
- Fighter FK13-240 spec sheet: GVM 13,500 kg, 177 kW
- Fighter FM16-270 spec sheet: GVM 16,000 kg, 199 kW (checked, not cited on the page)
- FJ16-230L spec sheet: GVM 16,000 kg, 170 kW
- The kW figures convert to the number after the dash in metric horsepower (100 kW ≈ 136 PS, 177 kW ≈ 240 PS, 170 kW ≈ 230 PS, 199 kW ≈ 270 PS), which is what supports the "roughly the engine power in horsepower" line.

## Measure
- Baseline (18 Sep to 17 Dec): position 8.2 and 0.58% CTR for "fuso truck for sale", and 409 impressions at positions 12.5 to 17 for the tonnage variants. Recheck in mid to late January 2027, alongside the Hino check from PR #12.
