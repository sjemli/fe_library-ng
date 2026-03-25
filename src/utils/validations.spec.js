/* global expect */
import {
  required,
  isNumber,
  isDate,
  minLength,
} from './validations'

describe('@leveris/library-utils/validations', () => {
  describe('required', () => {
    it('invalid values shoud be false', () => {
      [
        undefined,
        '',
        NaN,
        null,
        [],
        {},
        { key: '', key2: null, key3: undefined },
      ].forEach(value => expect(required(value)).toBe(false))
    })

    it('valid values shoud be true', () => {
      [
        0,
        123312,
        0.1,
        -123,
        -112312.213,
        'Hello',
        { key: 'value' },
        [1, 2, 3, 4],
        [1],
        [-1],
        false,
        true,
        new File([], 'two'),
      ].forEach(value => expect(required(value)).toBe(true))
    })
  })

  describe('isNumber', () => {
    it('valid number should be true', () => {
      [
        0,
        123,
        1.0,
        -12,
        -0.1,
        3 / 4,
        Number.MAX_SAFE_INTEGER,
        '123',
        '-1',
        '0',
        '0.123',
      ].forEach(value => expect(isNumber(value)).toBe(true))
    })

    it('invalid number should be false', () => {
      [
        '',
        {},
        [],
        null,
        undefined,
        NaN,
        Infinity,
        -Infinity,
        'hello',
      ].forEach(value => expect(isNumber(value)).toBe(false))
    })
  })

  describe('isDate', () => {
    it('2019-01-01 format should be valid', () => {
      expect(isDate('2019-01-01')).toBe(true)
    })

    it('2019-01-01T02:03:12Z format should be valid', () => {
      expect(isDate('2019-01-01T02:03:12Z', 'YYYY-MM-DDTHH:MM:SSZ')).toBe(true)
    })

    it('Jan 1st, 2019 format should be valid', () => {
      expect(isDate('Jan 1st, 2019', 'MMM Do, YYYY')).toBe(true)
    })

    it('Some non-date value is not a valid date', () => {
      expect(isDate('Hello')).toBe(false)
      expect(isDate('')).toBe(false)
      expect(isDate(null)).toBe(false)
    })
  })

  describe('minLength', () => {
    it('should match value', () => {
      expect(minLength('Hello', 3)).toBe(true)
      expect(minLength('Hello', 10)).toBe(false)
      expect(minLength('', 0)).toBe(true)
      expect(minLength(null, 0)).toBe(false)
      expect(minLength(123, 3)).toBe(true)
      expect(minLength(123, 0)).toBe(true)
      expect(minLength(123, 5)).toBe(false)
    })
  })
})
