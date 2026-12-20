export const revalidate = 86400
export const dynamicParams = false

import JsonLd from '@/components/global/JsonLd'
import { formatNumber } from '@/lib/format'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { unstable_cache } from 'next/cache'
import { prisma } from '@/lib/prisma'
import ListingPrice, { listingPriceSelect } from '@/components/shared/ListingPrice'
import RelatedGuides from '@/components/sections/shared/RelatedGuides'
import { BRAND_ROUTES } from '@/lib/brands'
import { getBrandPage } from '@/lib/brand-pages'
import { parseInlineLinks } from '@/lib/inline-links'
import {
  brandMetaDescription,
  buildModelGuide,
  formatYearRange,
  stockSummaryParts,
  summarizeBrandStock,
} from '@/lib/brand-stock'

const SITE = 'https://www.a-ztrucksales.com'

interface Props {
  params: Promise<{ brand: string }>
}

export function generateStaticParams() {
  return BRAND_ROUTES.map((b) => ({ brand: b.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand: slug } = await params
  const brand = getBrandPage(slug)
  if (!brand) return {}

  const title = `Used ${brand.label} Trucks for Sale | A-Z Truck Sales`
  const url = `${SITE}/brands/${brand.slug}`
  const vehicles = await getBrandVehicles(brand.match)
  const description = brandMetaDescription(
    brand.label,
    summarizeBrandStock(vehicles),
    brand.metaDescription
  )
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: brand.socialDescription,
      url,
      siteName: 'A-Z Truck Sales',
      images: [
        {
          url: `${SITE}/og-image.webp`,
          width: 1200,
          height: 630,
          alt: `Used ${brand.label} Trucks for Sale - A-Z Truck Sales`,
        },
      ],
      locale: 'en_ZA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: brand.socialDescription,
      images: [`${SITE}/og-image.webp`],
    },
  }
}

// `match` is part of the cache key, so each brand keeps its own entry.
const getBrandVehicles = unstable_cache(
  (match: string) =>
    prisma.inventory.findMany({
      where: { make: { contains: match, mode: 'insensitive' } },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        model: true,
        year: true,
        ...listingPriceSelect,
        mileage: true,
        fuelType: true,
        transmission: true,
        truckSize: true,
        images: true,
        slug: true,
      },
    }),
  ['brand-vehicles'],
  { tags: ['inventory'], revalidate: 86400 }
)

export default async function BrandPage({ params }: Props) {
  const { brand: slug } = await params
  const brand = getBrandPage(slug)
  if (!brand) notFound()

  const { label } = brand
  const pageUrl = `${SITE}/brands/${brand.slug}`
  const vehicles = await getBrandVehicles(brand.match)

  const summaryParts = stockSummaryParts(label, summarizeBrandStock(vehicles))
  const modelGuide = buildModelGuide(vehicles)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: `Used ${label} Trucks`,
        item: pageUrl,
      },
    ],
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: brand.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${pageUrl}#inventory`,
    name: `Used ${label} Trucks in Stock`,
    itemListElement: vehicles.map((truck, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE}/inventory/${truck.slug}`,
      item: {
        '@type': ['Vehicle', 'Product'],
        '@id': `${SITE}/inventory/${truck.slug}#product`,
        name: truck.name,
        description: `Used ${truck.name} for sale at A-Z Truck Sales in Gauteng${truck.mileage != null ? `, ${formatNumber(truck.mileage)} km` : ''}${truck.fuelType ? `, ${truck.fuelType.toLowerCase()} engine` : ''}${truck.transmission ? `, ${truck.transmission.toLowerCase()} transmission` : ''}.`,
        url: `${SITE}/inventory/${truck.slug}`,
        image: (truck.images as any[])?.[0]?.url,
        brand: { '@type': 'Brand', name: brand.schemaBrandName ?? label },
        ...(truck.mileage != null && {
          mileageFromOdometer: {
            '@type': 'QuantitativeValue',
            value: truck.mileage,
            unitCode: 'KMT',
          },
        }),
        ...(truck.transmission && { vehicleTransmission: truck.transmission }),
        ...(truck.fuelType && { fuelType: truck.fuelType }),
        offers: {
          '@type': 'Offer',
          url: `${SITE}/inventory/${truck.slug}`,
          priceCurrency: 'ZAR',
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/UsedCondition',
          seller: { '@id': `${SITE}/#org` },
          ...(truck.vatPrice != null && { price: truck.vatPrice }),
        },
      },
    })),
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      {vehicles.length > 0 && <JsonLd data={itemListSchema} />}

      <section className="bg-linear-to-r from-gray-900 to-gray-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {`Used ${label} Trucks for Sale in Gauteng, South Africa`}
          </h1>
          {summaryParts.length > 0 && (
            <p className="text-lg font-semibold text-amber-400 mb-4">
              {summaryParts.join(' · ')}
            </p>
          )}
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            {brand.heroIntro}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/inventory?make=${brand.match}`}
              className="inline-flex items-center justify-center px-8 py-3 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 transition"
            >
              {`View All ${label} Trucks`}
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {brand.aboutHeading}
              </h2>
              <div className="text-lg text-gray-600 space-y-4">
                {brand.about.map((paragraph) => (
                  <p key={paragraph}>
                    {parseInlineLinks(paragraph).map((segment, i) =>
                      segment.type === 'link' && !segment.external ? (
                        <Link
                          key={i}
                          href={segment.href}
                          className="text-amber-600 hover:underline"
                        >
                          {segment.text}
                        </Link>
                      ) : segment.type === 'link' ? (
                        <a
                          key={i}
                          href={segment.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-600 hover:underline"
                        >
                          {segment.text}
                        </a>
                      ) : (
                        segment.text
                      )
                    )}
                  </p>
                ))}
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {brand.whyHeading}
              </h3>
              <ul className="space-y-3 text-gray-600">
                {brand.whyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">-</span>
                    {` ${point}`}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Model guide */}
      {modelGuide.length > 0 && (
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {`${label} Models in Stock by Load Class`}
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl">
              {`Every ${label} model we have in stock right now, with its model years and load class. Pick a load class to compare it with other brands of the same size.`}
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full text-left text-sm sm:text-base">
                <thead className="bg-gray-50 text-gray-700">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Model</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Years</th>
                    <th scope="col" className="px-4 py-3 font-semibold">In stock</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Load class</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {modelGuide.map((row) => (
                    <tr key={row.model}>
                      <th scope="row" className="px-4 py-3 font-medium text-gray-900">
                        {`${label} ${row.model}`}
                      </th>
                      <td className="px-4 py-3 text-gray-600 tabular-nums">
                        {formatYearRange(row.minYear, row.maxYear) ?? '-'}
                      </td>
                      <td className="px-4 py-3 text-gray-600 tabular-nums">
                        {row.count}
                      </td>
                      <td className="px-4 py-3">
                        {row.buckets.length > 0 ? (
                          <span className="flex flex-wrap gap-x-3 gap-y-1">
                            {row.buckets.map((bucket) => (
                              <Link
                                key={bucket.slug}
                                href={`/tonnage/${bucket.slug}`}
                                className="text-amber-600 hover:underline"
                              >
                                {`${bucket.label} trucks`}
                              </Link>
                            ))}
                          </span>
                        ) : (
                          <span className="text-gray-500">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Stock */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {`Used ${label} Trucks in Stock`}
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            {brand.stockIntro ??
              `Every ${label} truck currently in stock at our Gauteng branches.`}
          </p>
          {vehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehicles.map((truck, i) => (
                <Link
                  key={truck.id}
                  href={`/inventory/${truck.slug}`}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition"
                >
                  <div className="aspect-video bg-gray-200 relative overflow-hidden">
                    {(truck.images as any[])?.[0]?.url && (
                      <Image
                        src={(truck.images as any[])[0].url}
                        alt={truck.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                        priority={i === 0}
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900">
                      {truck.name}
                    </h3>
                    <ListingPrice truck={truck} className="text-lg" />
                    <div className="flex gap-2 mt-2 text-sm text-gray-500">
                      <span>{formatNumber(truck.mileage) ?? '-'} km</span>
                      <span>|</span>
                      <span>{truck.fuelType ?? '-'}</span>
                      <span>|</span>
                      <span>{truck.transmission ?? '-'}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              {`No ${label} trucks currently in stock. Check back soon or contact us.`}
            </p>
          )}
          <div className="text-center mt-8">
            <Link
              href={`/inventory?make=${brand.match}`}
              className="inline-flex items-center justify-center px-6 py-3 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 transition"
            >
              {`View All ${label} Trucks`}
            </Link>
          </div>
        </div>
      </section>

      <RelatedGuides guides={brand.guides} />

      {/* FAQ */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              {`${label} Trucks — FAQ`}
            </h2>
            <p className="text-lg text-gray-600 mb-8 text-center">
              {brand.faqIntro ??
                `Common questions about buying used ${label} trucks from A-Z Truck Sales.`}
            </p>
            {brand.faqs.map((faq, i) => (
              <details
                key={i}
                className="bg-white rounded-lg mb-4 border border-neutral-200 p-6"
              >
                <summary className="font-semibold text-gray-900 cursor-pointer">
                  {faq.question}
                </summary>
                <p className="mt-4 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-linear-to-r from-amber-600 to-yellow-300 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {`Looking for a Used ${label} Truck?`}
          </h2>
          <p className="text-xl mb-8">
            {`Contact our team to discuss your ${label} truck needs or book a viewing.`}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </>
  )
}
