/* author: A-Z Truck Sales */
/* datePublished: 2026-04-27 */
/* application/ld+json */

import { preload } from 'react-dom'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { formatNumber } from '@/lib/format'

/* <h1>A-Z Truck Sales Components</h1> */ export default function Hero({
  priceRange,
}: {
  /** Live lowest and highest price incl. VAT; omitted when stock is empty. */
  priceRange?: { from: number; to: number } | null
}) {
  // Start the hero download from the document head, matched to the srcset above
  preload('/images/truckBg.webp', {
    as: 'image',
    imageSrcSet:
      '/images/truckBg-1280.webp 1280w, /images/truckBg.webp 1920w',
    imageSizes: '100vw',
    fetchPriority: 'high',
  })

  return (
    <section
      className="relative flex items-center text-white overflow-hidden min-h-125 md:min-h-175"
      aria-label="Hero section with promotional message"
    >
      {/* Plain <img> with a 1280w variant for phones and tablets (~45KB vs ~84KB).
          next/image can't do this here: images are unoptimized to save Vercel
          optimisation credits, so it would only ever serve the 1920w file. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/truckBg.webp"
        srcSet="/images/truckBg-1280.webp 1280w, /images/truckBg.webp 1920w"
        sizes="100vw"
        width={1920}
        height={765}
        alt="Used trucks parked at A-Z Truck Sales dealership in Gauteng"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-amber-600 to-yellow-600 opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-4 md:mb-6 leading-tight">
            Used Trucks for Sale in Gauteng
          </h1>

          <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 text-blue-100 max-w-3xl mx-auto">
            A-Z Truck Sales has sold used rigid trucks from two Gauteng
            branches, in Alberton and Boksburg, since 1999. We keep more than
            100 trucks in stock, from 1 to 35 tons, mostly Isuzu, UD, Hino and
            Fuso
            {priceRange
              ? `, with stock priced from R${formatNumber(priceRange.from)} to R${formatNumber(priceRange.to)} including VAT`
              : ''}
            . Every truck is serviced in our own workshop and prepared to pass
            its roadworthy test (COF) before it leaves the yard. We deliver
            across South Africa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
            <Button
              asChild
              size="lg"
              className="bg-white text-black text-lg hover:bg-gray-100 transition p-6 w-full sm:w-auto"
            >
              <Link href="/inventory">Browse our Inventory</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-white hover:bg-white hover:text-black text-lg transition p-6 w-full sm:w-auto"
            >
              <Link href="/contact">Contact A-Z Truck Sales</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
