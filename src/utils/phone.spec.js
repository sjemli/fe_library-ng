/* global expect */
import {
  parsePhoneNumber,
  formatPhoneNumber,
} from './phone'

describe('@levers/library-utils/phone', () => {
  describe('parsePhoneNumber', () => {
    it('should parse phone number', () => {
      expect(parsePhoneNumber('+420123456789')).toEqual({
        prefix: '+',
        code: '420',
        number: '123456789',
      })
      expect(parsePhoneNumber('+429123456789')).toEqual({
        prefix: '+',
        code: '',
        number: '429123456789',
      })
      expect(parsePhoneNumber('420123456789')).toEqual({
        prefix: '',
        code: '',
        number: '420123456789',
      })
      expect(parsePhoneNumber('')).toEqual({
        prefix: '',
        code: '',
        number: '',
      })
      expect(parsePhoneNumber()).toEqual({
        prefix: '',
        code: '',
        number: undefined,
      })
    })
  })
  describe('formatPhoneNumber', () => {
    it('should be formated phone number', () => {
      expect(formatPhoneNumber('+420123456789')).toEqual('+420 123 456 789')
      expect(formatPhoneNumber('+429123456789')).toEqual('+429 123 456 789')
      expect(formatPhoneNumber('429123456789')).toEqual('429123456789')
      expect(formatPhoneNumber('')).toEqual('')
      expect(formatPhoneNumber()).toBeUndefined()
    })
  })
})

