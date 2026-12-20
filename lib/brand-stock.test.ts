import { describe, it, expect } from 'vitest'
import { formatNumber } from './format'
import {
  baseModel,
  brandMetaDescription,
  buildModelGuide,
  formatYearRange,
  stockSummaryParts,
  summarizeBrandStock,
  type BrandStockVehicle,
} from './brand-stock'

const NOW = new Date('2026-12-18T12:00:00Z')

function truck(overrides: Partial<BrandStockVehicle>): BrandStockVehicle {
  return {
    model: '1626',
    year: 2016,
    truckSize: '10 to 18 Ton',
    vatPrice: 900000,
    ...overrides,
  }
}

describe('baseModel', () => {
  // Real Hino model values from the inventory table.
  it('drops a tonnage typed into the model field', () => {
    expect(baseModel('1626')).toBe('1626')
    expect(baseModel('1626 12ton')).toBe('1626')
    expect(baseModel('1626 16TON')).toBe('1626')
    expect(baseModel('1626 16 ton')).toBe('1626')
    expect(baseModel('15-258 12ton')).toBe('15-258')
  })

  it('keeps multi-word and hyphenated model codes intact', () => {
    expect(baseModel('kuzer rke150')).toBe('Kuzer RKE150')
    expect(baseModel('dyna 7-145')).toBe('Dyna 7-145')
    expect(baseModel('fe7-136')).toBe('FE7-136')
  })

  it('returns an empty string for missing models', () => {
    expect(baseModel(null)).toBe('')
    expect(baseModel('  ')).toBe('')
  })
})

describe('summarizeBrandStock', () => {
  it('reports count, year span and the lowest current price', () => {
    const summary = summarizeBrandStock(
      [
        truck({ year: 2007, vatPrice: 661250 }),
        truck({ year: 2019, vatPrice: 436885 }),
        truck({ year: 2011, vatPrice: 362250 }),
      ],
      NOW
    )
    expect(summary).toEqual({
      count: 3,
      minYear: 2007,
      maxYear: 2019,
      fromPrice: 362250,
    })
  })

  it('uses a live special price but ignores an expired one', () => {
    const live = truck({
      vatPrice: 471500,
      specialPrice: 299000,
      specialValidFrom: '2026-12-01T00:00:00Z',
      specialValidTo: '2026-12-31T00:00:00Z',
    })
    const expired = truck({
      vatPrice: 400000,
      specialPrice: 100000,
      specialValidFrom: '2026-11-01T00:00:00Z',
      specialValidTo: '2026-12-01T00:00:00Z',
    })
    expect(summarizeBrandStock([live], NOW).fromPrice).toBe(299000)
    expect(summarizeBrandStock([expired], NOW).fromPrice).toBe(400000)
  })

  it('leaves the price empty when every truck is call-for-price', () => {
    const summary = summarizeBrandStock([truck({ vatPrice: null })], NOW)
    expect(summary.fromPrice).toBeNull()
    expect(summary.count).toBe(1)
  })
})

describe('buildModelGuide', () => {
  it('groups tonnage variants of one model and orders rows by load class', () => {
    const rows = buildModelGuide([
      truck({ model: '1626 16TON', year: 2016, truckSize: '10 to 18 Ton' }),
      truck({ model: '1626', year: 2013, truckSize: '8 to 9 Ton' }),
      truck({ model: '611', year: 2011, truckSize: '1 to 2.5 Ton' }),
      truck({ model: '815', year: 2018, truckSize: '3 to 5 ton' }),
    ])

    expect(rows.map((r) => r.model)).toEqual(['611', '815', '1626'])
    const hino1626 = rows[2]
    expect(hino1626.count).toBe(2)
    expect(hino1626.minYear).toBe(2013)
    expect(hino1626.maxYear).toBe(2016)
    expect(hino1626.buckets.map((b) => b.slug)).toEqual([
      '8-to-9-ton',
      '10-to-18-ton',
    ])
  })

  it('puts models with no known load class last', () => {
    const rows = buildModelGuide([
      truck({ model: 'Mystery', truckSize: null }),
      truck({ model: '611', truckSize: '1 to 2.5 Ton' }),
    ])
    expect(rows.map((r) => r.model)).toEqual(['611', 'Mystery'])
    expect(rows[1].buckets).toEqual([])
  })
})

describe('formatYearRange', () => {
  it('formats a span or a single year', () => {
    expect(formatYearRange(2007, 2019)).toBe('2007–2019')
    expect(formatYearRange(2019, 2019)).toBe('2019')
    expect(formatYearRange(null, null)).toBeNull()
  })
})

describe('stock copy', () => {
  const summary = { count: 17, minYear: 2007, maxYear: 2019, fromPrice: 362250 }

  it('builds the hero summary phrases', () => {
    expect(stockSummaryParts('Hino', summary)).toEqual([
      '17 used Hino trucks in stock',
      '2007–2019 models',
      `from R${formatNumber(362250)} incl. VAT`,
    ])
    expect(
      stockSummaryParts('Hino', { count: 1, minYear: 2019, maxYear: 2019, fromPrice: null })
    ).toEqual(['1 used Hino truck in stock', '2019 model'])
    expect(
      stockSummaryParts('Hino', { count: 0, minYear: null, maxYear: null, fromPrice: null })
    ).toEqual([])
  })

  it('builds a meta description that fits a search snippet', () => {
    const description = brandMetaDescription('Hino', summary, 'fallback')
    expect(description).toBe(
      `17 used Hino trucks for sale: 2007–2019 models from R${formatNumber(362250)} incl. VAT. View at our Alberton or Boksburg branch in Gauteng.`
    )
    expect(description.length).toBeLessThanOrEqual(160)
  })

  it('says "model" when all stock shares one year, like the hero summary', () => {
    const description = brandMetaDescription(
      'Mercedes-Benz',
      { count: 1, minYear: 2012, maxYear: 2012, fromPrice: 511750 },
      'fallback'
    )
    expect(description).toBe(
      `1 used Mercedes-Benz truck for sale: 2012 model from R${formatNumber(511750)} incl. VAT. View at our Alberton or Boksburg branch in Gauteng.`
    )
  })

  it('falls back to static copy when nothing is in stock', () => {
    expect(
      brandMetaDescription(
        'Hino',
        { count: 0, minYear: null, maxYear: null, fromPrice: null },
        'fallback'
      )
    ).toBe('fallback')
  })
})
