import { describe, it, expect } from 'vitest'
import {
  PRICE_BANDS,
  buildPriceBands,
  summarizeHomeStock,
  type HomeStockVehicle,
} from './home-stock'

const NOW = new Date('2026-12-19T12:00:00Z')

function truck(overrides: Partial<HomeStockVehicle>): HomeStockVehicle {
  return {
    make: 'isuzu',
    model: 'npr 400',
    year: 2015,
    truckSize: '3 to 5 ton',
    vatPrice: 400000,
    ...overrides,
  }
}

describe('buildPriceBands', () => {
  it('returns every band in order, empty ones included', () => {
    const rows = buildPriceBands([], NOW)
    expect(rows.map((r) => r.label)).toEqual(PRICE_BANDS.map((b) => b.label))
    expect(rows.every((r) => r.count === 0 && r.topBucket === null)).toBe(true)
  })

  it('puts a price on a band edge into the higher band', () => {
    const rows = buildPriceBands([truck({ vatPrice: 300000 })], NOW)
    expect(rows.find((r) => r.label === 'R300 000 to R500 000')!.count).toBe(1)
    expect(rows.find((r) => r.label === 'R200 000 to R300 000')!.count).toBe(0)
  })

  it('bands by the live special price, not the list price', () => {
    const rows = buildPriceBands(
      [
        truck({
          vatPrice: 520000,
          specialPrice: 480000,
          specialValidFrom: '2026-12-01',
          specialValidTo: '2026-12-31',
        }),
      ],
      NOW
    )
    expect(rows.find((r) => r.label === 'R300 000 to R500 000')!.count).toBe(1)
  })

  it('reports year range, main load class and brands with merged make spellings', () => {
    const rows = buildPriceBands(
      [
        truck({ make: 'UD', year: 2010 }),
        truck({ make: 'ud', year: 2020 }),
        truck({ make: 'isuzu', truckSize: '8 to 9 Ton' }),
      ],
      NOW
    )
    const band = rows.find((r) => r.label === 'R300 000 to R500 000')!
    expect(band.count).toBe(3)
    expect(band.minYear).toBe(2010)
    expect(band.maxYear).toBe(2020)
    expect(band.topBucket).toEqual({ label: '3 to 5 Ton', count: 2 })
    expect(band.topMakes).toEqual([
      { name: 'UD', count: 2 },
      { name: 'Isuzu', count: 1 },
    ])
  })

  it('names makes without a brand page in display case', () => {
    const rows = buildPriceBands([truck({ make: 'nissan', vatPrice: 250000 })], NOW)
    expect(rows[1].topMakes).toEqual([{ name: 'Nissan', count: 1 }])
  })
})

describe('summarizeHomeStock', () => {
  it('counts stock, price range and the biggest load class', () => {
    const s = summarizeHomeStock(
      [
        truck({ vatPrice: 201250 }),
        truck({ vatPrice: 1282250, truckSize: '10 to 18 ton' }),
        truck({ vatPrice: 450000 }),
      ],
      NOW
    )
    expect(s.total).toBe(3)
    expect(s.fromPrice).toBe(201250)
    expect(s.toPrice).toBe(1282250)
    expect(s.topBucket).toEqual({ label: '3 to 5 Ton', count: 2 })
    expect(s.bands).toHaveLength(PRICE_BANDS.length)
  })

  it('handles an empty inventory', () => {
    const s = summarizeHomeStock([], NOW)
    expect(s.total).toBe(0)
    expect(s.fromPrice).toBeNull()
    expect(s.toPrice).toBeNull()
    expect(s.topBucket).toBeNull()
  })
})
