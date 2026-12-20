# Change log: /brands/isuzu revival (20 Dec 2026)

## Flag and diagnosis
- Search Console, 18 Sep to 17 Dec 2026: 2,614 impressions, 18 clicks, 0.69% CTR, average position 11.0. The 3 months before that: 1,762 impressions, 7 clicks, 0.40% CTR, position 10.7. The page first got impressions on 1 Aug 2026.
- All of this data comes from before PR #12 (merged 18 Dec), which added the live stock summary, the stock-based meta description and the model table to every brand page.
- Page type: transactional brand/category page, so it got the service-page treatment rather than a capsule blog rewrite.
- Diagnosis 1, model-name searches stuck on page 2: "isuzu 300 trucks for sale" (112 impressions, position 17.1), "isuzu npr 300 for sale" (42, position 20.2), "isuzu npr for sale" (17, position 19.5) and "npr 400 for sale" (6, position 18.7). That is about 177 impressions with 0 clicks. NPR 300 and NPR 400 trucks make up 13 of the 36 in stock, but the copy never used those names.
- Diagnosis 2, "used isuzu trucks (for sale)" at position 21–22 (254 impressions), even though the title already contains the phrase. The page lacked Isuzu-specific detail, and several of its model claims were wrong or unsourced.
- Diagnosis 3, CTR: "isuzu trucks for sale" had 363 impressions at position 9.9 (down from 8.4) with 0 clicks. PR #12's meta description is the first fix; the title is unchanged.
- Not chased: the Isuzu LCV, van and tractor queries (about 50 impressions). We sell rigid trucks only.
- Note on data: the first query pull missed the zero-click head term, because the tool sorts Google's click-ordered top rows on its side. The full pull for this page (135 queries) is the one used here.

## Approved decisions
- Title tag: kept, "Used Isuzu Trucks for Sale | A-Z Truck Sales" (44 characters). Approved.
- Meta description: kept as the live stock-based one. No choice was made, so the default was to keep it and measure PR #12 first.
- H1: unchanged.
- Branch: built on feat/revive-brands-fuso, which carries the inline-link support. Approved.
- "Reliable diesel engines with long service intervals": cut. Approved.
- "Strong resale value" and "one of the strongest parts supply networks" (plus the matching "Excellent parts availability across South Africa" in the why list): cut. Approved.
- "one of South Africa's most trusted", "strong local manufacturing presence", "extensive dealer network": softened to "a well-known commercial vehicle brand", "Isuzu Motors South Africa backs its trucks locally", and a link to Isuzu SA's truck dealer locator. Approved.
- "F-Series (FRR, FSR, FVR, FVZ)" in About and an FAQ: updated to the series we stock, "FRR, FSR, FTR, FVM, FVZ". The N-Series list changed from "NPR, NQR, NPS" to "NMR, NPR, NQR" for the same reason. Approved.
- FAQ merge to get to 5: approved with the audit.
- Experience details: none supplied. No first-hand claims were added and none were invented.

## Size
- Words in `<main>`: 1,199 before, 1,439 after (+20%, within the 30% budget). Both counts use the same method: rendered main text including the 36 stock cards.
- H2s: 6 before, 6 after. FAQs: 6 before, 5 after.
- Capsule ratio: not applicable (service page). Each new or rewritten FAQ answer still opens with a direct answer.

## Each addition and what it closes
| Added or changed | Words (approx.) | Closes |
|---|---|---|
| Hero names the NPR 400 and FTR 850 | +12 | Diagnosis 1. Puts the model names buyers search in the first block of copy. |
| About paragraph 1 softened, with a link to the dealer locator | about 0 net | Citation audit (the approved softening). |
| About paragraph 2: corrected series lists, Isuzu SA GVM ranges with an inline link | +25 | Citation audit. Replaces the wrong F-Series list and the "3.5 to 18 tons" figure. Diagnosis 2 (Isuzu-specific detail). |
| About paragraph 3, new: how Isuzu model numbers map to size, with F-Series spec-sheet figures; NPR 300/400 and NQR 500 in the 3 to 5 ton class; AMT | ~110 | Diagnosis 1, the main gap: the NPR 300/400 searches. Diagnosis 2 (depth). The AMT clause covers "automatic isuzu truck" and the AMT wording in competitor snippets. |
| About paragraph 4, new: link to /spares | ~20 | Internal-link gap. The FAQ already said we stock spares, but there was no link to /spares, which ranks for Isuzu engine searches. |
| Why list rewritten (5 points, was 6) | about 0 net | Approved cuts. The new points restate sourced facts (dealer network, GVM range, AMT) and our own spares stock. |
| FAQ "Which used Isuzu suits my load?", new | ~85 | Diagnosis 1 and 2. A tonnage answer for each model, matching the site's own tonnage classes. Same format as the Hino and Fuso load FAQs. |
| FAQ "Do you have used Isuzu NPR trucks for sale?" sharpened | +20 | Diagnosis 1. Names the NPR 300 and NPR 400, their class, and the AMT option. |

## Removed or merged (to get to 5 FAQs)
- "Does A-Z Truck Sales sell used Isuzu trucks in Gauteng?" merged into "What Isuzu truck models do you sell?" The Gauteng and branch details are kept in the answer.
- "Why buy a used Isuzu truck from A-Z?" removed. After the approved cuts, only its first line was left. That line is kept word for word in the load FAQ: "our team, who can match the right model to your payload and route".

## Preserved (equity lock)
- URL, topic, intent, title, H1, live stock summary, meta description, model table, stock cards, schema, related guides, CTA.
- The NPR FAQ: same question, same opening ("Yes, the Isuzu NPR is one of our most popular models and stock changes regularly"), same closing call to action.
- The finance FAQ, word for word.
- "We also stock Isuzu truck spares at our branches for common service items."
- Voice lines: "is ideal for city delivery and medium-duty work … handles heavier loads and longer distance routes", "Both ranges are available in dropside, box body, refrigerated and curtain side configurations", "Every vehicle is available for viewing at our Alberton or Boksburg branch".

## Citation fixes
| Original claim | Fix |
|---|---|
| "Suitable for GVM from 3.5 to 18 tons" | Corrected to Isuzu SA's figures: N-Series 4,200 to 8,999 kg, F-Series 11,000 to 26,000 kg. Linked. |
| "F-Series (FRR, FSR, FVR, FVZ)", "N-Series (NPR, NQR, NPS)" | Updated to the series we stock |
| "one of South Africa's most trusted", "strong local manufacturing presence", "extensive dealer network" | Softened. The dealer claim is now backed by the linked Isuzu SA dealer locator. |
| "Strong resale value", "Excellent parts availability", "one of the strongest parts supply networks", "Reliable diesel engines with long service intervals" | Cut |
| "Isuzu is one of our most popular brands due to strong parts availability, reliable engines and broad dealer network" (old FAQ 1) | Removed with the merge |

## Known weaknesses
- Isuzu SA's N-Series spec-sheet PDF is image-only, so there are no per-model figures for the NPR 300/400 or NQR 500. Their "3 to 5 ton class" comes from the site's own tonnage classes (the live model table). Upgrade this if a text spec sheet turns up.
- The F-Series spec sheet is dated May 2023. Our stock runs from 2006 to 2021, so older trucks may differ. The copy says "about" and "roughly" and sends buyers to our team for a specific truck.
- "Roughly 8 tons once a body is fitted" assumes a body of about 2 tons on the FTR 850's 10,440 kg allowance. That is consistent with the site's 8 to 9 ton class for the FTR 850.
- Data check, not fixed: one NMR250 stock card has no year in its name.
- Shared template heading "{Brand} Trucks — FAQ" still has an em dash (not approved for change).

## Code change
- `lib/inline-links.ts` (+ tests): now also accepts site-relative paths (`[text](/path)`). The brand page renders these with Next's `Link` in the same tab, while https sources still open in a new tab. Protocol-relative (`//host`) and non-https links stay plain text.

## Sources (process record only; the page cites these inline)
- Isuzu SA trucks range page: https://www.isuzu.co.za/trucks (N-Series 4,200 to 8,999 kg GVM, F-Series 11,000 to 26,000 kg)
- Isuzu SA truck dealer locator: https://www.isuzu.co.za/locator?vehicles=trucks (HTTP 200 checked)
- Isuzu F-Series range specifications, May 2023: FRR 550/600 GVM 11,000 kg, body + payload 7,520–7,716 kg; FSR 800 GVM 14,000 kg, 10,100 kg; FTR 850 GVM 15,500 kg, 10,440 kg; AMT variants listed for FRR 600, FSR 800 and FTR 850
- Own stock (live page, 20 Dec): 20 N-Series trucks, 13 of them automatic; NPR 300/400 and NQR 500 shown in the 3 to 5 ton class

## Measure
- Baseline (18 Sep to 17 Dec): "isuzu trucks for sale" 363 impressions, position 9.9, 0 clicks; "used isuzu trucks for sale" position 22.4; NPR 300/400 model searches about 177 impressions at positions 17–20. Recheck in mid to late January 2027 together with the Hino and Fuso checks.
