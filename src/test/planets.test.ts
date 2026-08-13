import { describe, it, expect } from 'vitest'
import {
  PLANETS,
  SUN,
  DAYS_PER_SECOND,
  EARTH_DIAMETER,
  fmt,
  formatPeriod,
  getBodyById,
} from '../data/planets'

describe('planets.ts', () => {
  describe('PLANETS array', () => {
    it('should have 8 planets', () => {
      expect(PLANETS).toHaveLength(8)
    })

    it('should have all required properties for each planet', () => {
      PLANETS.forEach((planet) => {
        expect(planet).toHaveProperty('id')
        expect(planet).toHaveProperty('nameZh')
        expect(planet).toHaveProperty('nameEn')
        expect(planet).toHaveProperty('surface')
        expect(planet).toHaveProperty('glow')
        expect(planet).toHaveProperty('diameterKm')
        expect(planet).toHaveProperty('distanceMkm')
        expect(planet).toHaveProperty('distanceAU')
        expect(planet).toHaveProperty('periodDays')
        expect(planet).toHaveProperty('rotationText')
        expect(planet).toHaveProperty('orbitFrac')
        expect(planet).toHaveProperty('sizePx')
        expect(planet).toHaveProperty('initialAngle')
        expect(planet).toHaveProperty('fact')
        expect(planet).toHaveProperty('order')
      })
    })

    it('should have ordered planets from Mercury to Neptune', () => {
      const orders = PLANETS.map((p) => p.order)
      expect(orders).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
    })

    it('should have Earth as the 3rd planet', () => {
      const earth = PLANETS.find((p) => p.id === 'earth')
      expect(earth).toBeDefined()
      expect(earth?.order).toBe(3)
      expect(earth?.nameZh).toBe('地球')
    })
  })

  describe('SUN object', () => {
    it('should have required properties', () => {
      expect(SUN).toHaveProperty('id', 'sun')
      expect(SUN).toHaveProperty('nameZh', '太阳')
      expect(SUN).toHaveProperty('nameEn', 'The Sun')
      expect(SUN).toHaveProperty('surface')
      expect(SUN).toHaveProperty('glow')
      expect(SUN).toHaveProperty('diameterKm')
      expect(SUN).toHaveProperty('fact')
    })

    it('should have a larger diameter than any planet', () => {
      const maxPlanetDiameter = Math.max(...PLANETS.map((p) => p.diameterKm))
      expect(SUN.diameterKm).toBeGreaterThan(maxPlanetDiameter)
    })
  })

  describe('fmt function', () => {
    it('should format numbers with locale string', () => {
      expect(fmt(1000)).toBe('1,000')
      expect(fmt(1000000)).toBe('1,000,000')
    })

    it('should respect digits parameter', () => {
      expect(fmt(123.456, 0)).toBe('123')
      expect(fmt(123.456, 1)).toBe('123.5')
      expect(fmt(123.456, 2)).toBe('123.46')
    })
  })

  describe('formatPeriod function', () => {
    it('should format periods less than 1000 days', () => {
      expect(formatPeriod(365)).toBe('365 天')
      expect(formatPeriod(88)).toBe('88 天')
    })

    it('should format periods 1000 days or more in years and days', () => {
      expect(formatPeriod(4331)).toBe('11.9 年 · 4,331 天')
      expect(formatPeriod(10747)).toBe('29.4 年 · 10,747 天')
    })
  })

  describe('getBodyById function', () => {
    it('should return planet when id matches', () => {
      const earth = getBodyById('earth')
      expect(earth).toBeDefined()
      expect(earth?.id).toBe('earth')
      expect(earth?.nameZh).toBe('地球')
    })

    it('should return null when id does not match any planet', () => {
      expect(getBodyById('nonexistent')).toBeNull()
      expect(getBodyById(null)).toBeNull()
    })

    it('should return the correct planet for each id', () => {
      PLANETS.forEach((planet) => {
        const result = getBodyById(planet.id)
        expect(result).toEqual(planet)
      })
    })
  })

  describe('constants', () => {
    it('should have correct DAYS_PER_SECOND value', () => {
      expect(DAYS_PER_SECOND).toBe(10)
    })

    it('should have correct EARTH_DIAMETER value', () => {
      expect(EARTH_DIAMETER).toBe(12756)
    })
  })
})
