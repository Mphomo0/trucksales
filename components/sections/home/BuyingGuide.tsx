/* author: A-Z Truck Sales */
/* datePublished: 2026-12-19 */

import Link from 'next/link'
import { formatNumber } from '@/lib/format'
import type { HomeStockSummary, PriceBandRow } from '@/lib/home-stock'
import { REVIEW_COUNT, REVIEW_RATING } from '@/lib/reviews'

// Primary sources, linked in the paragraph each claim lives in.
const SARS_VAT = 'https://www.sars.gov.za/types-of-tax/value-added-tax/'
const PRDP =
  'https://www.capetown.gov.za/City-Connect/Apply/Licences-and-permits/Driving-and-vehicles/Apply-for-a-professional-driving-permit'
const RWC_REG_142 =
  'https://www.gov.za/sites/default/files/gcis_document/201409/gg31183nn701pg2-50a.pdf'
const CPA_RULING =
  'https://thencc.org.za/wp-content/uploads/2024/07/NATIONAL-CONSUMER-COMMISSION-v-WINGFIELD-MOTORS-PTY-LTD-TA-BEST-PRICE-FOR-MY-CAR-ANOTHER-NCT-241194-2022-732b.pdf'

const h2 = 'text-3xl font-bold text-gray-900 mb-4'
const capsule = 'text-xl text-gray-900 font-medium mb-4'
const body = 'text-lg text-gray-600 mb-4'
const link = 'font-semibold text-gray-900 underline underline-offset-2 hover:text-amber-700'

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many)

function yearRange(row: PriceBandRow): string {
  if (row.minYear == null || row.maxYear == null) return 'Not applicable'
  return row.minYear === row.maxYear ? `${row.minYear}` : `${row.minYear} to ${row.maxYear}`
}

function makeList(row: PriceBandRow): string {
  const names = row.topMakes.map((m) => m.name)
  if (names.length <= 1) return names.join('')
  return `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`
}

/** Two-sentence answer to the price question, written from live stock. */
function priceCapsule(s: HomeStockSummary): string {
  const [under, low] = s.bands
  const first =
    under.count === 0
      ? 'Nothing in our stock costs under R200 000 right now'
      : `Only ${under.count} of our ${s.total} vehicles ${plural(under.count, 'costs', 'cost')} under R200 000 right now`
  const second =
    low.count === 0
      ? 'and we have nothing between R200 000 and R300 000 today'
      : `and R200 000 to R300 000 buys one of ${low.count} older ${plural(low.count, 'vehicle', 'vehicles')}${low.minYear ? ` from ${yearRange(low)}` : ''}`
  const widest = [...s.bands].sort((a, b) => b.count - a.count)[0]
  const detail = [widest.topBucket?.label.toLowerCase(), makeList(widest)]
    .filter(Boolean)
    .join(' ')
  return `${first}, ${second}. The biggest choice is ${widest.label.replace(/^Over/, 'over').replace(/^Under/, 'under')}, with ${widest.count} vehicles${detail ? `, mostly ${detail}` : ''}.`
}

function stockDate(): string {
  return new Intl.DateTimeFormat('en-ZA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Africa/Johannesburg',
  }).format(new Date())
}

export default function BuyingGuide({ stock }: { stock: HomeStockSummary }) {
  const hasStock = stock.total > 0

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <h2 className={h2}>
            What used truck can I buy for R150 000, R200 000 or R300 000?
          </h2>
          {hasStock && <p className={capsule}>{priceCapsule(stock)}</p>}
          {hasStock && (
            <p className={body}>
              On {stockDate()} we have {stock.total} vehicles in stock, priced
              from R{formatNumber(stock.fromPrice)} to R
              {formatNumber(stock.toPrice)} including VAT. The table below
              shows what each budget buys today.
            </p>
          )}
          <p className={body}>
            Every price on our site includes VAT, and each listing also shows
            the price without it. That matters when you compare dealers,
            because{' '}
            <a href={SARS_VAT} className={link}>
              SARS charges VAT at the standard rate of 15%
            </a>{' '}
            on goods sold by registered vendors. A truck advertised elsewhere
            at R180 000 + VAT really costs R207 000.
          </p>
          <p className={body}>
            If your business is a registered VAT vendor, the VAT on a work
            truck is usually not a final cost.{' '}
            <a href={SARS_VAT} className={link}>
              SARS lets registered vendors deduct the VAT they pay as input tax
            </a>{' '}
            when the purchase is used to make taxable supplies. You can{' '}
            <Link href="/inventory" className={link}>
              browse every used truck in stock
            </Link>{' '}
            with both prices shown.
          </p>

          {hasStock && (
            <div className="overflow-x-auto mt-6">
              <table className="w-full text-left text-sm sm:text-base border border-gray-200">
                <caption className="caption-bottom text-sm text-gray-500 mt-2 text-left">
                  Stock on {stockDate()}. Stock changes daily.
                </caption>
                <thead className="bg-gray-100 text-gray-900">
                  <tr>
                    <th scope="col" className="p-3">Budget (incl. VAT)</th>
                    <th scope="col" className="p-3">In stock</th>
                    <th scope="col" className="p-3">Years</th>
                    <th scope="col" className="p-3">Main load class</th>
                    <th scope="col" className="p-3">Main brands</th>
                  </tr>
                </thead>
                <tbody>
                  {stock.bands.map((row) => (
                    <tr key={row.label} className="border-t border-gray-200">
                      <th scope="row" className="p-3 font-semibold text-gray-900">
                        {row.label}
                      </th>
                      <td className="p-3 text-gray-700">{row.count}</td>
                      <td className="p-3 text-gray-700">{yearRange(row)}</td>
                      <td className="p-3 text-gray-700">
                        {row.topBucket
                          ? `${row.topBucket.label} (${row.topBucket.count})`
                          : 'Not applicable'}
                      </td>
                      <td className="p-3 text-gray-700">
                        {row.topMakes.length
                          ? row.topMakes.map((m) => `${m.name} (${m.count})`).join(', ')
                          : 'Not applicable'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div>
          <h2 className={h2}>What size truck do I need: 4 ton, 8 ton or 14 ton?</h2>
          <p className={capsule}>
            Choose the truck by the heaviest load you carry, because the ton
            figure dealers quote is payload, not the truck&apos;s own weight.
            Any truck from 3 tons up weighs far more than 3 500 kg when loaded,
            so its driver needs a professional driving permit.
          </p>
          <p className={body}>
            The weight that counts in law is the gross vehicle mass (GVM): the
            truck, its body and its maximum load together. You will find it on
            the vehicle&apos;s plate and licence disc. A &ldquo;4 ton&rdquo;
            truck carries about 4 000 kg of cargo on its own, before you add
            the chassis, cab and body.
          </p>
          <p className={body}>
            The 3 500 kg line matters because the{' '}
            <a href={PRDP} className={link}>
              City of Cape Town&apos;s permit rules
            </a>{' '}
            require a professional driving permit (PrDP) for any goods vehicle
            weighing more than 3 500 kg. Plan for that before you buy,
            especially if you will hire a new driver.
          </p>
          <p className={body}>
            {stock.topBucket &&
              `The ${stock.topBucket.label.toLowerCase()} class is the biggest part of our stock, at ${stock.topBucket.count} of ${stock.total} vehicles. `}
            You can{' '}
            <Link href="/tonnage" className={link}>
              compare used trucks by load class
            </Link>
            , from 1 to 2.5 ton city trucks up to 18 to 35 ton heavy rigids.
          </p>
        </div>

        <div>
          <h2 className={h2}>
            Do I need a PrDP and a COF to run a used truck in South Africa?
          </h2>
          <p className={capsule}>
            Yes, for any goods vehicle over 3 500 kg gross vehicle mass. The
            driver needs a professional driving permit (PrDP) on top of a truck
            licence, and the truck needs a roadworthy certificate, known in the
            trade as a COF.
          </p>
          <p className={body}>
            The{' '}
            <a href={PRDP} className={link}>
              City of Cape Town&apos;s PrDP page
            </a>{' '}
            applies the permit to goods vehicles over 3 500 kg and sets the
            minimum age at 18 for a goods-vehicle PrDP. The permit is issued at
            a driving licence testing centre, so build the wait into your start
            date.
          </p>
          <p className={body}>
            The truck side is just as strict. South Africa&apos;s road traffic
            regulations list{' '}
            <a href={RWC_REG_142} className={link}>
              operating a vehicle with a GVM over 3 500 kg without the required
              roadworthy certificate
            </a>{' '}
            as an offence under regulation 142(1).
          </p>
          <p className={body}>
            That is why every truck we sell is prepared to the COF standard in
            our own workshop before it leaves the yard, so it is either
            COF-current or ready to submit for testing. Ask for the COF status
            of the exact truck you want, and read{' '}
            <Link href="/guides/cof-ready-trucks" className={link}>
              what COF-ready means when you buy
            </Link>
            .
          </p>
        </div>

        <div>
          <h2 className={h2}>
            What protection do I get when I buy a used truck from a dealer?
          </h2>
          <p className={capsule}>
            If the Consumer Protection Act covers your purchase, a used truck
            from a dealer carries a six-month implied warranty of quality. You
            can return a defective truck within six months of delivery and
            choose a repair, a replacement or a refund.
          </p>
          <p className={body}>
            The National Consumer Tribunal set this out in its{' '}
            <a href={CPA_RULING} className={link}>
              2024 ruling in National Consumer Commission v Wingfield Motors
            </a>
            . Section 56(2) lets a buyer return goods within six months if they
            fail the standards in section 55, and the supplier must repair,
            replace or refund at the buyer&apos;s direction.
          </p>
          <p className={body}>
            Section 55 is the standard itself. The{' '}
            <a href={CPA_RULING} className={link}>
              same Tribunal ruling
            </a>{' '}
            describes it as goods of good quality, in good working order, free
            of defects and usable for a reasonable time. If you are buying
            through a larger company, ask whether the Act applies to your deal.
          </p>
          <p className={body}>
            Our part happens before the sale. Our own technicians inspect,
            service and restore each truck in-house, and customers rate us
            {REVIEW_RATING} out of 5 across {REVIEW_COUNT} reviews.
          </p>
        </div>
      </div>
    </section>
  )
}
