/* author: A-Z Truck Sales */
/* datePublished: 2026-04-27 */
/* application/ld+json */

export const revalidate = 3600

import AboutSection from '@/components/sections/home/AboutSection'
import BrandsSection from '@/components/sections/home/BrandsSection'
import BuyingGuide from '@/components/sections/home/BuyingGuide'
import CTA from '@/components/sections/home/CTA'
import FAQSection from '@/components/sections/home/FAQSection'
import Featured from '@/components/sections/home/Featured'
import Features from '@/components/sections/home/Features'
import BlackFridayHero from '@/components/sections/home/BlackFridayHero'
import Hero from '@/components/sections/home/Hero'
import { getBlackFridayDeals } from '@/lib/black-friday-deals'
import { shouldShowBlackFriday } from '@/lib/black-friday'
import { summarizeHomeStock } from '@/lib/home-stock'
import { prisma } from '@/lib/prisma'
import { Metadata } from 'next'
import { unstable_cache } from 'next/cache'

export const metadata: Metadata = {
  title: {
    absolute: 'Used Trucks for Sale in Gauteng Since 1999 | A-Z Truck Sales',
  },
  description:
    'Browse 100+ used trucks for sale in Gauteng, 1 to 35 ton, priced incl. VAT. COF-ready and workshop-serviced in Alberton and Boksburg since 1999.',
  alternates: {
    canonical: 'https://www.a-ztrucksales.com/',
  },
  openGraph: {
    title: 'Used Trucks for Sale in Alberton & Boksburg | A-Z Truck Sales',
    description:
      'Browse quality used rigid trucks and truck spares from A-Z Truck Sales in Alberton and Boksburg. 25+ years serving Gauteng and South Africa.',
    url: 'https://www.a-ztrucksales.com/',
    siteName: 'A-Z Truck Sales',
    images: [
      {
        url: 'https://www.a-ztrucksales.com/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'A-Z Truck Sales - Used Commercial Vehicles',
      },
    ],
    locale: 'en_ZA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image' as const,
    title: 'Used Trucks for Sale in Alberton & Boksburg | A-Z Truck Sales',
    description:
      'Browse quality used rigid trucks and truck spares from A-Z Truck Sales in Alberton and Boksburg. 25+ years serving Gauteng and South Africa.',
    images: ['https://www.a-ztrucksales.com/og-image.webp'],
  },
}

// Price, year, load class and make for every listed vehicle, for the
// homepage price table and hero price range. Same tag as the inventory pages,
// so a stock edit refreshes it.
const getHomeStockVehicles = unstable_cache(
  () =>
    prisma.inventory.findMany({
      select: {
        make: true,
        model: true,
        year: true,
        truckSize: true,
        vatPrice: true,
        specialPrice: true,
        specialValidFrom: true,
        specialValidTo: true,
        specialCampaign: true,
      },
    }),
  ['home-stock'],
  { tags: ['inventory'], revalidate: 3600 }
)

// The business (#org) is defined in app/layout.tsx and each branch (#branch) on its
// /locations page, so the homepage no longer repeats them with different data.

export default async function Home() {
  const [deals, vehicles] = await Promise.all([
    getBlackFridayDeals(),
    getHomeStockVehicles(),
  ])
  const stock = summarizeHomeStock(vehicles)
  const priceRange =
    stock.fromPrice != null && stock.toPrice != null
      ? { from: stock.fromPrice, to: stock.toPrice }
      : null

  return (
    <>
      {shouldShowBlackFriday(deals) ? (
        <BlackFridayHero deals={deals} />
      ) : (
        <Hero priceRange={priceRange} />
      )}
      <Features />
      <Featured />
      <div className="cv-auto">
        <BrandsSection />
      </div>
      <div className="cv-auto">
        <BuyingGuide stock={stock} />
      </div>
      <div className="cv-auto">
        <AboutSection />
      </div>
      <div className="cv-auto">
        <FAQSection />
      </div>
      <div className="cv-auto">
        <CTA />
      </div>
    </>
  )
}
