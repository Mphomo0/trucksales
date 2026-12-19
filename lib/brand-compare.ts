import { currentPrice, type BrandStockVehicle } from '@/lib/brand-stock'
import { TONNAGE_BUCKETS, getTonnageBucketBySize } from '@/lib/tonnage'

/** Stock facts for one brand, as compared side by side on the brand guide. */
export interface BrandComparison {
  count: number
  /** Lowest price a buyer can pay today, live specials included. */
  fromPrice: number | null
  medianPrice: number | null
  minYear: number | null
  maxYear: number | null
  /** The load class with the most trucks, lightest first on a tie. */
  topBucket: { slug: string; label: string; count: number } | null
}

const BUCKET_ORDER = new Map(TONNAGE_BUCKETS.map((b, i) => [b.slug, i]))

function median(sorted: number[]): number | null {
  if (sorted.length === 0) return null
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

export function compareBrandStock(
  vehicles: BrandStockVehicle[],
  now: Date = new Date()
): BrandComparison {
  const prices = vehicles
    .map((v) => currentPrice(v, now))
    .filter((p): p is number => p != null && p > 0)
    .sort((a, b) => a - b)
  const years = vehicles.map((v) => v.year).filter((y): y is number => !!y)

  const buckets = new Map<string, { slug: string; label: string; count: number }>()
  for (const v of vehicles) {
    const b = getTonnageBucketBySize(v.truckSize)
    if (!b) continue
    const entry = buckets.get(b.slug) ?? { slug: b.slug, label: b.label, count: 0 }
    entry.count += 1
    buckets.set(b.slug, entry)
  }
  const topBucket =
    [...buckets.values()].sort(
      (a, b) => b.count - a.count || BUCKET_ORDER.get(a.slug)! - BUCKET_ORDER.get(b.slug)!
    )[0] ?? null

  return {
    count: vehicles.length,
    fromPrice: prices[0] ?? null,
    medianPrice: median(prices),
    minYear: years.length ? Math.min(...years) : null,
    maxYear: years.length ? Math.max(...years) : null,
    topBucket,
  }
}
