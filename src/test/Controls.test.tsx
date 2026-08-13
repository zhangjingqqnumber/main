import { describe, it, expect } from 'vitest'
import { formatSpeed } from '../components/Controls'

describe('Controls.tsx', () => {
  describe('formatSpeed function', () => {
    it('should format speeds less than 1 with 2 decimal places', () => {
      expect(formatSpeed(0.5)).toBe('0.50')
      expect(formatSpeed(0.1)).toBe('0.10')
      expect(formatSpeed(0.99)).toBe('0.99')
    })

    it('should format speeds between 1 and 10 with 1 decimal place', () => {
      expect(formatSpeed(1)).toBe('1.0')
      expect(formatSpeed(5.5)).toBe('5.5')
      expect(formatSpeed(9.9)).toBe('9.9')
    })

    it('should format speeds 10 or greater as rounded integers', () => {
      expect(formatSpeed(10)).toBe('10')
      expect(formatSpeed(50.4)).toBe('50')
      expect(formatSpeed(100.7)).toBe('101')
    })
  })
})
