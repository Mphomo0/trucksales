import { formatNumber } from '@/lib/format'
import { getCurrentPrice } from '@/lib/pricing'
import { formatDisplayName } from '@/lib/text'
import {
  TONNAGE_BUCKETS,
  getTonnageBucketBySize,
  type TonnageBucket,
} from '@/lib/tonnage'

/** The inventory fields the brand-page stock helpers read. */
export interface BrandStockVehicle {
  model: string | null
  year: number | null
  truckSize: string | null
  vatPrice: number | null
  specialPrice?: number | null
  specialValidFrom?: Date | string | null
  specialValidTo?: Date | string | null
  specialCampaign?: string | null
}

export interface BrandStockSummary {
  count: number
  minYear: number | null
  maxYear: number | null
  /** Lowest price a buyer can pay today, live specials included. */
  fromPrice: number | null
}

export interface BrandModelRow {
  model: string
  count: number
  minYear: number | null
  maxYear: number | null
  /** Load classes this model is listed under, in payload order. */
  buckets: TonnageBucket[]
}

/**
 * Collapses the free-text model column into one row per model. Staff type
 * the tonnage into the model field inconsistently ("1626", "1626 12ton",
 * "1626 16TON"), so a trailing tonnage is dropped before grouping.
 */
export function baseModel(model: string | null | undefined): string {
  if (!model) return ''
  return formatDisplayName(model.replace(/\s*\d+(\.\d+)?\s*tons?\b/gi, ' '))
}

export function currentPrice(v: BrandStockVehicle, now: Date): number | null {
  if (!v.vatPrice) return null
  return getCurrentPrice(
    v.vatPrice,
    v.specialPrice ?? null,
    v.specialValidFrom ?? null,
    v.specialValidTo ?? null,
    v.specialCampaign ?? null,
    now
  ).currentPrice
}

function minMax(values: number[]): [number | null, number | null] {
  if (values.length === 0) return [null, null]
  return [Math.min(...values), Math.max(...values)]
}

export function summarizeBrandStock(
  vehicles: BrandStockVehicle[],
  now: Date = new Date()
): BrandStockSummary {
  const years = vehicles.map((v) => v.year).filter((y): y is number => !!y)
  const prices = vehicles
    .map((v) => currentPrice(v, now))
    .filter((p): p is number => p != null && p > 0)
  const [minYear, maxYear] = minMax(years)
  return {
    count: vehicles.length,
    minYear,
    maxYear,
    fromPrice: prices.length > 0 ? Math.min(...prices) : null,
  }
}

const BUCKET_ORDER = new Map(TONNAGE_BUCKETS.map((b, i) => [b.slug, i]))

/** One row per model, lightest load class first, then by model name. */
export function buildModelGuide(vehicles: BrandStockVehicle[]): BrandModelRow[] {
  const groups = new Map<
    string,
    { count: number; years: number[]; buckets: Map<string, TonnageBucket> }
  >()

  for (const v of vehicles) {
    const model = baseModel(v.model)
    if (!model) continue
    let group = groups.get(model)
    if (!group) {
      group = { count: 0, years: [], buckets: new Map() }
      groups.set(model, group)
    }
    group.count += 1
    if (v.year) group.years.push(v.year)
    const bucket = getTonnageBucketBySize(v.truckSize)
    if (bucket) group.buckets.set(bucket.slug, bucket)
  }

  const rows = [...groups.entries()].map(([model, g]) => {
    const [minYear, maxYear] = minMax(g.years)
    const buckets = [...g.buckets.values()].sort(
      (a, b) => BUCKET_ORDER.get(a.slug)! - BUCKET_ORDER.get(b.slug)!
    )
    return { model, count: g.count, minYear, maxYear, buckets }
  })

  const firstBucket = (r: BrandModelRow) =>
    r.buckets.length > 0 ? BUCKET_ORDER.get(r.buckets[0].slug)! : Infinity

  return rows.sort(
    (a, b) =>
      firstBucket(a) - firstBucket(b) ||
      a.model.localeCompare(b.model, 'en', { numeric: true })
  )
}

/** "2007–2019", or "2019" when every truck is the same year. */
export function formatYearRange(
  minYear: number | null,
  maxYear: number | null
): string | null {
  if (minYear == null || maxYear == null) return null
  return minYear === maxYear ? `${minYear}` : `${minYear}–${maxYear}`
}

/**
 * Stock facts as short phrases, e.g.
 * ["17 used Hino trucks in stock", "2007–2019 models", "from R362,250 incl. VAT"].
 * Empty when nothing is in stock, so callers fall back to static copy.
 */
export function stockSummaryParts(
  label: string,
  summary: BrandStockSummary
): string[] {
  if (summary.count === 0) return []
  const parts = [
    `${summary.count} used ${label} ${summary.count === 1 ? 'truck' : 'trucks'} in stock`,
  ]
  const years = formatYearRange(summary.minYear, summary.maxYear)
  if (years) parts.push(`${years} ${summary.minYear === summary.maxYear ? 'model' : 'models'}`)
  if (summary.fromPrice != null) {
    parts.push(`from R${formatNumber(summary.fromPrice)} incl. VAT`)
  }
  return parts
}

/**
 * Meta description built from live stock, so the search snippet carries the
 * count, model years and starting price. Falls back to the static copy when
 * the brand has no stock.
 */
export function brandMetaDescription(
  label: string,
  summary: BrandStockSummary,
  fallback: string
): string {
  if (summary.count === 0) return fallback
  const trucks = summary.count === 1 ? 'truck' : 'trucks'
  const years = formatYearRange(summary.minYear, summary.maxYear)
  const price =
    summary.fromPrice != null
      ? ` from R${formatNumber(summary.fromPrice)} incl. VAT`
      : ''
  const models = summary.minYear === summary.maxYear ? 'model' : 'models'
  const detail = years ? `: ${years} ${models}${price}` : price ? `${price}` : ''
  return `${summary.count} used ${label} ${trucks} for sale${detail}. View at our Alberton or Boksburg branch in Gauteng.`
}
