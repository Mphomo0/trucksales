import { currentPrice, type BrandStockVehicle } from '@/lib/brand-stock'
import { getBrandRouteByMake } from '@/lib/brands'
import { formatDisplayName } from '@/lib/text'
import { getTonnageBucketBySize } from '@/lib/tonnage'

/** The inventory fields the homepage stock summary reads. */
export interface HomeStockVehicle extends BrandStockVehicle {
  make: string | null
}

/** Budget bands matching how buyers search ("trucks for sale under R200 000"). */
export const PRICE_BANDS = [
  { label: 'Under R200 000', min: 0, max: 200_000 },
  { label: 'R200 000 to R300 000', min: 200_000, max: 300_000 },
  { label: 'R300 000 to R500 000', min: 300_000, max: 500_000 },
  { label: 'R500 000 to R800 000', min: 500_000, max: 800_000 },
  { label: 'Over R800 000', min: 800_000, max: Infinity },
] as const

export interface Tally {
  label: string
  count: number
}

export interface PriceBandRow {
  label: string
  count: number
  minYear: number | null
  maxYear: number | null
  /** The load class with the most trucks in this band. */
  topBucket: Tally | null
  /** Up to three makes, most stocked first. */
  topMakes: { name: string; count: number }[]
}

export interface HomeStockSummary {
  total: number
  fromPrice: number | null
  toPrice: number | null
  topBucket: Tally | null
  bands: PriceBandRow[]
}

/** Stored makes vary in case ("UD", "ud"), so name them by brand page label. */
function makeName(make: string | null): string | null {
  if (!make) return null
  return getBrandRouteByMake(make)?.label ?? formatDisplayName(make)
}

function tally(values: (string | null | undefined)[]): Tally[] {
  const counts = new Map<string, number>()
  for (const v of values) if (v) counts.set(v, (counts.get(v) ?? 0) + 1)
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
}

function bucketLabel(v: HomeStockVehicle): string | undefined {
  return getTonnageBucketBySize(v.truckSize)?.label
}

export function buildPriceBands(
  vehicles: HomeStockVehicle[],
  now: Date = new Date()
): PriceBandRow[] {
  const priced = vehicles
    .map((v) => ({ v, price: currentPrice(v, now) }))
    .filter((p): p is { v: HomeStockVehicle; price: number } => p.price != null && p.price > 0)

  return PRICE_BANDS.map((band) => {
    const inBand = priced.filter((p) => p.price >= band.min && p.price < band.max).map((p) => p.v)
    const years = inBand.map((v) => v.year).filter((y): y is number => !!y)
    return {
      label: band.label,
      count: inBand.length,
      minYear: years.length ? Math.min(...years) : null,
      maxYear: years.length ? Math.max(...years) : null,
      topBucket: tally(inBand.map(bucketLabel))[0] ?? null,
      topMakes: tally(inBand.map((v) => makeName(v.make)))
        .slice(0, 3)
        .map(({ label, count }) => ({ name: label, count })),
    }
  })
}

export function summarizeHomeStock(
  vehicles: HomeStockVehicle[],
  now: Date = new Date()
): HomeStockSummary {
  const prices = vehicles
    .map((v) => currentPrice(v, now))
    .filter((p): p is number => p != null && p > 0)
  return {
    total: vehicles.length,
    fromPrice: prices.length ? Math.min(...prices) : null,
    toPrice: prices.length ? Math.max(...prices) : null,
    topBucket: tally(vehicles.map(bucketLabel))[0] ?? null,
    bands: buildPriceBands(vehicles, now),
  }
}
