# Change log: /brands/mercedes-benz revival (20 Dec 2026)

## Flag and diagnosis
- Search Console, 18 Sep to 17 Dec 2026: 1,487 impressions, 15 clicks, 1.01% CTR, average position 9.9. The 3 months before: 532 impressions, 7 clicks, 1.32% CTR, position 12.3. Only 1 of the 15 clicks maps to a visible query; Google anonymised the rest.
- All of this data comes from before PR #12 (merged 18 Dec).
- Page type: transactional brand page, so it got the service-page treatment.
- Diagnosis 1, low CTR at the bottom of page 1: "benz truck for sale" (42 impressions, position 7.8), "mercedes benz trucks for sale in south africa" (42, position 9.4) and "mercedes trucks for sale" (37, position 9.8) together got 0 clicks. The results above us are listing sites with hundreds of Mercedes listings, mostly Actros truck tractors and Axor tippers.
- Diagnosis 2, copy did not match stock and was out of date: the hero promised "Atego and Axor"; the only unit is a 2012 Atego 1318 dropside, in stock since 18 Sep 2025. The stock intro said "Recently added". Mercedes-Benz Trucks SA's current range lists neither Atego nor Axor.
- Secondary audiences: Afrikaans queries ("mercedes vragmotors gebruik", 52 impressions, position 16 to 17) and Boksburg queries (43 impressions, position about 10).

## Approved decisions
- Title: kept. Approved.
- "a popular choice for premium transport operations": cut. Approved.
- Axor in the About section, hero and FAQs: cut. Approved. Axor was also removed from the fallback meta description and the social description, for consistency with that approval.
- Why points: replaced with sourced or stock-based points. Approved.
- FAQ "Why buy…" and FAQ "long-distance": cut. Approved.
- stockIntro "Recently added…": fixed. Approved.
- "F-Series (FRR, FSR, FVR, FVZ)" was on the user's list, but that is Isuzu copy and does not appear on this page. No change was needed; the Isuzu page was already corrected in commit 63cbda2.
- The general "approved" covers the audit's other proposals, applied as proposed:
  - About heading "Mercedes-Benz Trucks: Used Atego Trucks in Gauteng" (the old one had an em dash).
  - "one of the world's most recognised… engineering excellence… advanced technology" cut.
  - Atego "7.5 to 16 tons" cut, because no Mercedes-Benz source states a weight range.
  - Spares FAQ softened.
  - The "Does A-Z sell…" FAQ merged into the models FAQ.
- Not done, because each needed an explicit yes that was not given:
  - the Afrikaans line
  - the "2012 models" pluralisation fix in `lib/brand-stock.ts` (later approved and done, see Known weaknesses)
  - the database fix to the listing name "2012 MERCEDES BENZ" (later approved and done)
- Experience details: none supplied. Only facts from A-Z's own listing and spares page were used.

## Size
- Words in `<main>`: 350 before, 401 after (+15%). Same method both times (rendered main text including the stock card).
- H2s: 6 before, 6 after (the about heading was renamed). FAQs: 5 before, 5 after.
- Capsule ratio: not applicable (service page). Each FAQ answer opens with a direct answer.

## Each change and what it closes
| Added or changed | Words (approx.) | Closes |
|---|---|---|
| Hero: "rigid trucks, including the Atego" (Axor removed) | about 0 net | Diagnosis 2 |
| About heading renamed | about 0 net | Em-dash rule; puffery; names what we sell |
| About paragraph 1: MB SA's current range (Actros, Arocs, Unimog), linked; Atego therefore a used purchase | about 0 net | Replaces the "most recognised brand" puffery; gives buyers a reason to choose a used-truck dealer (Diagnosis 1) |
| About paragraph 2: Atego for distribution haulage (linked), our 2012 Atego 1318 listing details | ~30 | Diagnosis 2; the Atego queries (10 impressions, 1 click); replaces the unsourced 7.5 to 16 ton claim |
| About paragraph 3, new: links to /tonnage/8-to-9-ton, /body-types/dropside-trucks, /spares and the export guide | ~35 | Internal links; the export offer is in the listing but was absent from the page |
| Why list rewritten (5 points, was 6) | about 0 net | Approved replacement |
| stockIntro "Every Mercedes-Benz truck currently in stock…" | about 0 net | Approved fix of a false claim |
| FAQ "What Mercedes-Benz truck models do you sell?" merged with "Does A-Z sell…?" | about 0 net | Diagnosis 2; keeps the branch detail and the body-type line |
| FAQ "Can I still buy a Mercedes-Benz Atego in South Africa?", new | ~40 | Atego queries; sourced market context |
| FAQ "How much does a used Mercedes-Benz truck cost?", new | ~35 | The "How much is a brand new Mercedes truck in South Africa?" People Also Ask question and the price queries (about 20 impressions); points to the live summary because MB SA shows no prices |
| FAQ "Where can I view Mercedes-Benz trucks in Gauteng?", new | ~30 | Boksburg queries (43 impressions) |
| FAQ spares rewritten | about 0 net | Cuts the unsourced "extensive network… good availability" claim |

## Removed
- FAQs "Why buy a used Mercedes-Benz truck from A-Z?" and "Are Mercedes-Benz trucks good for long-distance transport?"
- Why points: premium build, comfort, safety tech, long-distance, strong resale value, extensive dealer and parts network.
- All Axor references. The unsourced Atego weight range and the "refrigerated transport and municipal applications" uses.

## Preserved (equity lock)
- URL, H1, topic, intent, title, live stock summary, live meta description, model table, stock cards, buying guides, CTA, schema structure.
- "Every vehicle is available for viewing at our Alberton or Boksburg branch."
- The body-type line in the models FAQ.
- The house style of "Yes," openers and branch pointers in FAQ answers.

## Citation fixes
| Original claim | Fix |
|---|---|
| "one of the world's most recognised commercial vehicle brands, known for engineering excellence, driver comfort and advanced technology" | Cut; replaced with MB SA's current range, linked |
| "a popular choice for premium transport operations" | Cut (approved) |
| "The Atego range covers light- to medium-duty work from 7.5 to 16 tons" | Weight range cut, because neither MB SA nor MB international states one. Kept the sourced claim that MB markets the Atego for distribution haulage |
| "ideal for distribution, refrigerated transport and municipal applications" | Distribution kept (sourced); refrigerated and municipal cut |
| "The Axor range handles heavier work and long-distance routes" | Cut (approved) |
| "Strong resale value", "Extensive SA dealer and parts network", "Parts availability is good, especially Atego and Axor" | Cut or softened; the spares answer uses the spares page's own wording |

## Known weaknesses
- **Fixed after approval ("Fix both"):** `brandMetaDescription` in `lib/brand-stock.ts` always wrote "models", so the live meta read "1 used Mercedes-Benz truck for sale: 2012 models…". It now says "model" when all stock shares one year, matching the hero summary. Test added in `lib/brand-stock.test.ts`. This fixes every brand page whose stock is a single year. Live after deploy.
- **Fixed after approval ("Fix both"):** the listing's `name` field (id 68cbc57c82b2732b0ecc67b8, slug mercedes-benz-atego-1318-2012) changed from "2012 MERCEDES BENZ" to "2012 Mercedes-Benz Atego 1318" in the shared database. Before: updatedAt 2026-01-27 07:27:29.376. The stock card heading now names the model. Live within the 24 hour cache.
- The truck detail page title and H1 still read "Mercedes Benz" (no hyphen), because they are built from the make and model fields, not the name.
- With one unit in stock, the stock-specific lines ("Our recent Mercedes-Benz stock includes…") read as dated if the Atego sells and different models arrive. Review at the January recheck.
- The Atego "distribution haulage" source is MB's international site. MB SA no longer lists the Atego, so there is no SA page for it.
- The Afrikaans queries (52 impressions) are not served.
- The shared template heading "{Brand} Trucks — FAQ" still has an em dash (not approved for change).

## Sources (process record only; the page cites these inline)
- Mercedes-Benz Trucks South Africa, All Trucks: https://www.mercedes-benz-trucks.co.za/trucks/all-trucks (Actros, Arocs, Unimog only; Atego and Axor not listed)
- Mercedes-Benz Trucks International, Atego distribution: https://www.mercedes-benz-trucks.com/int/en/trucks/atego-distribution.html ("Made for distribution haulage"; no weight range stated)
- Mercedes-Benz Trucks International, Atego construction: https://www.mercedes-benz-trucks.com/int/en/trucks/atego-construction.html (checked for a weight range; none stated; not cited)
- A-Z's own listing mercedes-benz-atego-1318-2012 (8 ton, dropside, 308 000 km, refurbished, fully serviced, sold with COF, export paperwork) and the /spares FAQ ("We stock tested engines and gearboxes for various truck makes"; "we can source specific parts")

## Measure
- Baseline (18 Sep to 17 Dec): 1,487 impressions, 15 clicks, 1.01% CTR, position 9.9. "benz truck for sale" 42 impressions, position 7.8; "mercedes benz trucks for sale in south africa" 42, position 9.4; "mercedes trucks for sale" 37, position 9.8, all 0 clicks. Recheck in mid to late January 2027 with the other brand pages.
