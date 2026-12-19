import { describe, it, expect } from 'vitest'
import { compareBrandStock } from './brand-compare'
import type { BrandStockVehicle } from './brand-stock'

const NOW = new Date('2026-12-19T12:00:00Z')

function truck(overrides: Partial<BrandStockVehicle>): BrandStockVehicle {
  return { model: 'npr', year: 2015, truckSize: '3 to 5 ton', vatPrice: 400000, ...overrides }
}

describe('compareBrandStock', () => {
  it('returns nulls for a brand with no stock', () => {
    expect(compareBrandStock([], NOW)).toEqual({
      count: 0,
      fromPrice: null,
      medianPrice: null,
      minYear: null,
      maxYear: null,
      topBucket: null,
    })
  })

  it('reports count, cheapest price, median, years and the main load class', () => {
    const s = compareBrandStock(
      [
        truck({ vatPrice: 300000, year: 2010 }),
        truck({ vatPrice: 500000, year: 2020, truckSize: '10 to 18 Ton' }),
        truck({ vatPrice: 450000 }),
      ],
      NOW
    )
    expect(s.count).toBe(3)
    expect(s.fromPrice).toBe(300000)
    expect(s.medianPrice).toBe(450000)
    expect(s.minYear).toBe(2010)
    expect(s.maxYear).toBe(2020)
    expect(s.topBucket).toMatchObject({ slug: '3-to-5-ton', label: '3 to 5 Ton', count: 2 })
  })

  it('averages the two middle prices for an even count', () => {
    const s = compareBrandStock(
      [truck({ vatPrice: 100 }), truck({ vatPrice: 200 }), truck({ vatPrice: 300 }), truck({ vatPrice: 400 })],
      NOW
    )
    expect(s.medianPrice).toBe(250)
  })

  it('prices by the live special, not the list price', () => {
    const s = compareBrandStock(
      [
        truck({
          vatPrice: 500000,
          specialPrice: 420000,
          specialValidFrom: '2026-12-01',
          specialValidTo: '2026-12-31',
        }),
      ],
      NOW
    )
    expect(s.fromPrice).toBe(420000)
    expect(s.medianPrice).toBe(420000)
  })

  it('breaks a load-class tie by payload order, lightest first', () => {
    const s = compareBrandStock(
      [truck({ truckSize: '10 to 18 ton' }), truck({ truckSize: '3 to 5 ton' })],
      NOW
    )
    expect(s.topBucket?.slug).toBe('3-to-5-ton')
  })
})
