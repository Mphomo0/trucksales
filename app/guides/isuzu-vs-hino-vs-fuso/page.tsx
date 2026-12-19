export const revalidate = 86400

import JsonLd from '@/components/global/JsonLd'
import { listingPriceSelect } from '@/components/shared/ListingPrice'
import { CONTENT_DATES } from '@/lib/content-dates'
import { articleSchema } from '@/lib/articleSchema'
import { compareBrandStock, type BrandComparison } from '@/lib/brand-compare'
import { formatNumber } from '@/lib/format'
import { prisma } from '@/lib/prisma'
import { Metadata } from 'next'
import { unstable_cache } from 'next/cache'
import Link from 'next/link'
import type { ReactNode } from 'react'

const PAGE_URL = 'https://www.a-ztrucksales.com/guides/isuzu-vs-hino-vs-fuso'
const H1 = 'Isuzu vs Hino vs Fuso: Which Used Truck Is Right for Your Business?'
const DESCRIPTION =
  'Isuzu, Hino or Fuso? Compare used prices, parts support and who services each brand in South Africa, with live stock from our Gauteng yard.'

// Primary sources, linked inline where each claim is made.
const ARCHION_RELEASE = 'https://www.hino-global.com/corp/news/assets/20260401_EN.pdf'
const FUSO_SA = 'https://www.fuso.co.za/'

export const metadata: Metadata = {
  title: { absolute: 'Isuzu vs Hino vs Fuso: Which Used Truck to Buy in SA' },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Isuzu vs Hino vs Fuso: Which Used Truck to Buy in SA',
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'A-Z Truck Sales',
    images: [{ url: 'https://www.a-ztrucksales.com/og-image.webp', width: 1200, height: 630, alt: 'Isuzu vs Hino vs Fuso: used truck comparison' }],
    locale: 'en_ZA', type: 'website',
  },
}

const link = 'text-amber-600 hover:underline'

// Rendered as the visible FAQ block near the foot of the page and mirrored into
// FAQPage markup. Keep the two in sync: the schema must reflect what is on screen.
const faqs = [
  {
    question: 'Which is better: Isuzu, Hino or Fuso?',
    answer:
      'No brand wins outright. Isuzu leads on parts availability and resale value, Hino offers strong dealer support and comfortable long-distance cabs, and Fuso gives the lowest entry price for light-duty work. Choose on the job, budget and ownership period rather than brand alone.',
  },
  {
    question: 'Which Japanese truck brand has the best parts availability in South Africa?',
    answer:
      'Isuzu has excellent parts availability throughout South Africa, backed by its own dealer network. Hino parts come through Hino dealers, and Fuso parts through Daimler Truck Southern Africa’s service network.',
    body: (
      <>
        Isuzu has excellent parts availability throughout South Africa, backed by its own dealer
        network. Hino parts come through Hino dealers, and Fuso parts through{' '}
        <a href={FUSO_SA} className={link}>Daimler Truck Southern Africa&rsquo;s service network</a>.
      </>
    ),
  },
  {
    question: 'Which used truck brand holds its value best?',
    answer:
      'In our experience Isuzu holds its value best of the three, with Hino close behind on well-maintained 500-Series models. Fuso resale is moderate, but so is the price you pay going in.',
  },
  {
    question: 'Which of the three is cheapest to buy used?',
    answer:
      'Fuso generally has the lowest used entry price of the three, and our own stock bears that out. The Canter is a popular affordable option for light delivery and courier work.',
  },
  {
    question: 'Who services Hino and Fuso trucks in South Africa?',
    answer:
      'Hino trucks are serviced through the Hino dealer network, and Fuso trucks through Daimler Truck Southern Africa’s service centres. Isuzu has its own dealer network across Gauteng and the rest of the country.',
    body: (
      <>
        Hino trucks are serviced through the Hino dealer network, and Fuso trucks through{' '}
        <a href={FUSO_SA} className={link}>Daimler Truck Southern Africa&rsquo;s service centres</a>.
        Isuzu has its own dealer network across Gauteng and the rest of the country.
      </>
    ),
  },
]

type BrandKey = 'isuzu' | 'hino' | 'fuso'
const BRANDS: BrandKey[] = ['isuzu', 'hino', 'fuso']

// One cache entry for all three brands; same tag as the inventory pages, so a
// stock edit refreshes the comparison too.
const getComparisonStock = unstable_cache(
  async () => {
    const [vehicles, spares] = await Promise.all([
      Promise.all(
        BRANDS.map((make) =>
          prisma.inventory.findMany({
            where: { make: { contains: make, mode: 'insensitive' } },
            select: { model: true, year: true, truckSize: true, ...listingPriceSelect },
          })
        )
      ),
      Promise.all(
        BRANDS.map((make) =>
          prisma.spares.count({ where: { make: { contains: make, mode: 'insensitive' } } })
        )
      ),
    ])
    return { vehicles, spares }
  },
  ['isuzu-hino-fuso-stock'],
  { tags: ['inventory'], revalidate: 86400 }
)

const rand = (n: number | null) => (n == null ? 'None in stock' : `R${formatNumber(n)}`)
const years = (s: BrandComparison) =>
  s.minYear == null ? 'None in stock' : s.minYear === s.maxYear ? `${s.minYear}` : `${s.minYear} to ${s.maxYear}`
const loadClass = (s: BrandComparison) =>
  s.topBucket ? `${s.topBucket.label.toLowerCase()} (${s.topBucket.count})` : 'None in stock'

function stockDate(): string {
  return new Intl.DateTimeFormat('en-ZA', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Johannesburg',
  }).format(new Date())
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
      <div className="text-gray-600 leading-relaxed space-y-4">{children}</div>
    </div>
  )
}

const capsule = 'text-lg text-gray-900 font-medium'

export default async function IsuzuVsHinoVsFusoPage() {
  const now = new Date()
  const { vehicles, spares } = await getComparisonStock()
  const [isuzu, hino, fuso] = vehicles.map((v) => compareBrandStock(v, now))
  const [isuzuSpares, hinoSpares, fusoSpares] = spares

  const allFrom = [isuzu, hino, fuso].map((s) => s.fromPrice).filter((p): p is number => p != null)
  const lowestFrom = allFrom.length ? Math.min(...allFrom) : null
  const isuzuMostStocked = isuzu.count > 0 && isuzu.count >= hino.count && isuzu.count >= fuso.count
  const onlyIsuzuSpares = isuzuSpares > 0 && hinoSpares === 0 && fusoSpares === 0
  const fusoCheapest = fuso.fromPrice != null && fuso.fromPrice === lowestFrom
  const hinoHeavyAndDearer =
    hino.topBucket?.slug === '10-to-18-ton' &&
    hino.medianPrice != null &&
    [isuzu.medianPrice, fuso.medianPrice].every((m) => m == null || hino.medianPrice! > m)
  const hasStock = isuzu.count + hino.count + fuso.count > 0

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.a-ztrucksales.com' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.a-ztrucksales.com/guides' },
      { '@type': 'ListItem', position: 3, name: 'Isuzu vs Hino vs Fuso', item: PAGE_URL },
    ],
  }

  const rows: [string, (s: BrandComparison) => string][] = [
    ['Trucks in our stock', (s) => `${s.count}`],
    ['Cheapest in our stock (incl. VAT)', (s) => rand(s.fromPrice)],
    ['Median price in our stock (incl. VAT)', (s) => rand(s.medianPrice)],
    ['Model years in our stock', years],
    ['Main load class in our stock', loadClass],
  ]

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd
        data={articleSchema({
          headline: H1,
          description: DESCRIPTION,
          url: PAGE_URL,
          datePublished: CONTENT_DATES['/guides/isuzu-vs-hino-vs-fuso'].published,
          dateModified: CONTENT_DATES['/guides/isuzu-vs-hino-vs-fuso'].modified,
        })}
      />
      <JsonLd data={faqSchema} />

      <section className="bg-linear-to-r from-gray-900 to-gray-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{H1}</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            No brand wins outright. Choose Isuzu for the widest choice and parts that are easy to
            find, Hino for heavier and long-distance work, and Fuso for the cheapest way into a
            truck.
            {hasStock &&
              ` At A-Z Truck Sales we have ${isuzu.count} used Isuzu, ${hino.count} Hino and ${fuso.count} Fuso trucks in stock${lowestFrom != null ? `, with prices from R${formatNumber(lowestFrom)} including VAT` : ''}.`}{' '}
            Since April 2026 Hino and Fuso share a parent company, but they are still separate
            brands.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Section title="Is a used Isuzu a good buy in South Africa?">
            <p className={capsule}>
              Yes. A used Isuzu is the safe all-round choice:{' '}
              {isuzuMostStocked && 'it is the brand we stock most, '}parts are easy to find, and
              the N-Series and F-Series cover everything from light delivery to 10 ton-plus work.
            </p>
            <p>
              The N-Series (NPR, NLR, NQR) and F-Series (FRR, FSR, FVR) are the most common models
              in the used market.
              {isuzu.count > 0 && isuzu.topBucket &&
                ` Of the ${isuzu.count} Isuzu trucks in our stock, ${isuzu.topBucket.count} are ${isuzu.topBucket.label.toLowerCase()}, and they run from ${years(isuzu)} models.`}
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Parts availability:</strong> Excellent. Isuzu parts are available
                throughout South Africa
                {onlyIsuzuSpares
                  ? ', and Isuzu is the only one of the three brands we also carry in our spares stock.'
                  : '.'}
              </li>
              <li><strong>Resale value:</strong> Strong. In our experience Isuzu trucks hold value well compared to other brands.</li>
              <li><strong>Common uses:</strong> Delivery, distribution, refrigerated transport, dropside and box body work.</li>
              <li><strong>Service network:</strong> Isuzu has its own dealer network across Gauteng and South Africa.</li>
            </ul>
            <p>
              Browse our <Link href="/brands/isuzu" className={link}>used Isuzu trucks</Link> in Gauteng.
            </p>
          </Section>

          <Section title="Is a used Hino a good buy in South Africa?">
            <p className={capsule}>
              A used Hino is a strong choice for heavier and long-distance work
              {hinoHeavyAndDearer
                ? `, and that is where our Hino stock leans. Our Hinos cost more on average than our Isuzus or Fusos, because ${hino.topBucket!.count} of our ${hino.count} are 10 to 18 ton trucks.`
                : '.'}
            </p>
            <p>
              Hino trucks are respected for durability, comfortable cabs and strong dealer support.
              The 300-Series and 500-Series are common in the used market
              {hino.topBucket ? (
                <>
                  , and {hino.topBucket.count} of the {hino.count} Hinos we have in stock are{' '}
                  <Link href={`/tonnage/${hino.topBucket.slug}`} className={link}>
                    {hino.topBucket.label.toLowerCase()} trucks
                  </Link>
                  .
                </>
              ) : (
                '.'
              )}
            </p>
            <p>
              Older guides, including the first version of this one, call Hino a Toyota
              subsidiary. Since 1 April 2026 it has been part of the ARCHION Group, alongside
              Mitsubishi Fuso, according to the{' '}
              <a href={ARCHION_RELEASE} className={link}>ARCHION listing announcement</a>. The
              Hino brand and its trucks carry on as before.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Parts availability:</strong> Good to excellent. Hino parts are widely available through Hino dealers.</li>
              <li><strong>Resale value:</strong> Good, especially on well-maintained 500-Series models.</li>
              <li><strong>Common uses:</strong> Long-distance transport, refrigerated, box body and fleet operations.</li>
              <li><strong>Service network:</strong> Hino trucks are serviced through the Hino dealer network.</li>
            </ul>
            <p>
              Browse our <Link href="/brands/hino" className={link}>used Hino trucks</Link> in Gauteng.
            </p>
          </Section>

          <Section title="Is a used Fuso a good buy in South Africa?">
            <p className={capsule}>
              A used Fuso is {fusoCheapest ? 'the' : 'usually the'} cheapest way into a truck of
              the three, and the Canter is a sensible first truck for light delivery work.
              {fuso.fromPrice != null && isuzu.fromPrice != null &&
                ` Our cheapest Fuso is R${formatNumber(fuso.fromPrice)}, against R${formatNumber(isuzu.fromPrice)} for our cheapest Isuzu.`}
            </p>
            <p>
              Fuso (Mitsubishi Fuso) is a well-known Japanese brand in the light-to-medium truck
              segment.
              {fuso.count > 0 && fuso.topBucket &&
                ` ${fuso.topBucket.count} of the ${fuso.count} Fuso trucks in our stock are ${fuso.topBucket.label.toLowerCase()}, with ${years(fuso)} models.`}
            </p>
            <p>
              In South Africa,{' '}
              <a href={FUSO_SA} className={link}>Daimler Truck Southern Africa is the authorised Fuso distributor</a>{' '}
              and builds Fuso trucks at its plant in East London. Parts and servicing run through
              its network of service centres across Southern Africa.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Parts availability:</strong> Good, through the Daimler Truck Southern Africa dealer network.</li>
              <li><strong>Resale value:</strong> Moderate. Generally lower than Isuzu, but you pay less going in.</li>
              <li><strong>Common uses:</strong> Light delivery, courier work, municipality fleets and dropside work.</li>
              <li><strong>Service network:</strong> Fuso service centres across South Africa and neighbouring countries.</li>
            </ul>
            <p>
              Browse our <Link href="/brands/fuso" className={link}>used Fuso trucks</Link> in Gauteng.
            </p>
          </Section>

          <Section title="Are Hino and Fuso the same company now?">
            <p className={capsule}>
              Not quite. Since 1 April 2026 Hino and Fuso have shared a parent company, ARCHION,
              but they are still separate truck makers with their own brands and models.
            </p>
            <p>
              ARCHION is the holding company formed when Hino Motors and Mitsubishi Fuso Truck and
              Bus combined their businesses, and it listed on the Tokyo Stock Exchange on 1 April
              2026, as set out in the{' '}
              <a href={ARCHION_RELEASE} className={link}>joint ARCHION, Hino and Fuso press release</a>.
              Each truck maker still has its own chief executive inside the group.
            </p>
            <p>
              For a South African buyer, the day-to-day picture is what matters.{' '}
              <a href={FUSO_SA} className={link}>
                Fuso&rsquo;s South African site names Daimler Truck Southern Africa as its
                authorised distributor
              </a>
              , so Fuso parts and servicing go through that network. Check the service history of
              the exact truck you want, whichever badge it wears.
            </p>
          </Section>

          <Section title="How do Isuzu, Hino and Fuso compare?">
            <p className={capsule}>
              Fuso is the cheapest to buy, Isuzu gives you the widest choice and the easiest parts,
              and Hino is the pick for heavier work. No brand wins outright, so match the truck to
              the job.
            </p>
            <p>
              The prices and stock figures below come from our own yard. Median prices are not a
              like-for-like comparison, because our Hino stock leans towards heavier trucks.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <caption className="caption-bottom text-left text-xs text-gray-500 mt-2">
                  Our stock on {stockDate()}. Stock changes daily.
                </caption>
                <thead>
                  <tr className="bg-amber-50">
                    <th scope="col" className="text-left p-3 border font-semibold">Factor</th>
                    <th scope="col" className="text-left p-3 border font-semibold">Isuzu</th>
                    <th scope="col" className="text-left p-3 border font-semibold">Hino</th>
                    <th scope="col" className="text-left p-3 border font-semibold">Fuso</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" className="text-left p-3 border font-medium">Parts availability (our view)</th>
                    <td className="p-3 border">Excellent</td>
                    <td className="p-3 border">Good</td>
                    <td className="p-3 border">Good</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <th scope="row" className="text-left p-3 border font-medium">Resale value (our view)</th>
                    <td className="p-3 border">Strong</td>
                    <td className="p-3 border">Good</td>
                    <td className="p-3 border">Moderate</td>
                  </tr>
                  {rows.map(([label, value], i) => (
                    <tr key={label} className={i % 2 ? 'bg-gray-50' : undefined}>
                      <th scope="row" className="text-left p-3 border font-medium">{label}</th>
                      <td className="p-3 border">{value(isuzu)}</td>
                      <td className="p-3 border">{value(hino)}</td>
                      <td className="p-3 border">{value(fuso)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="Which Brand Should You Choose?">
            <p>
              Choose <strong>Isuzu</strong> if you prioritise parts availability, resale value and a proven track record in the South African market. Isuzu is ideal for businesses that plan to keep their trucks for 5+ years.
            </p>
            <p>
              Choose <strong>Hino</strong> if you want a comfortable long-distance truck with strong dealer support. Hino is a strong choice for fleet operators, refrigerated transport and heavier 10 ton-plus work.
            </p>
            <p>
              Choose <strong>Fuso</strong> if you need an affordable entry into the used truck market, especially for light-duty work. The Canter is an excellent light-delivery vehicle.
            </p>
            <p>
              Whichever brand you choose, always inspect the specific truck&rsquo;s condition, service history, body type and mileage rather than relying on brand reputation alone. See our <Link href="/guides/what-to-check-before-buying" className={link}>what to check before buying guide</Link> for inspection tips.
            </p>
          </Section>

          <Section title="Frequently Asked Questions About Isuzu, Hino and Fuso">
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p>{faq.body ?? faq.answer}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      <section className="py-20 bg-linear-to-r from-amber-600 to-yellow-300 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Compare in Person?</h2>
          <p className="text-xl mb-8">
            Visit our Alberton or Boksburg branch to view Isuzu, Hino and Fuso trucks side by side.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/inventory" className="inline-flex items-center justify-center px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition">Browse Inventory</Link>
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
