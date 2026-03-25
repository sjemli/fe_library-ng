/* global expect */
import {
  padNumber,
  padEndNumber,
  normalizeDecimals,
} from './formatting'

describe('@leveris/library-utils/formatting', () => {
  describe('padNumber', () => {
    it('should be padNumber value string or number', () => {
      expect(padNumber(123, 3)).toEqual('123')
      expect(padNumber('123', 3)).toEqual('123')
    })
    it('should be pad default char', () => {
      expect(padNumber(123, 10)).toEqual('0000000123')
      expect(padNumber('123', 20)).toEqual('00000000000000000123')
    })
    it('should be pad random char', () => {
      expect(padNumber(123, 10, 'a')).toEqual('aaaaaaa123')
      expect(padNumber('123', 10, 9)).toEqual('9999999123')
    })
  })
  describe('padEndNumber', () => {
    it('should be padEndNumber value string or number', () => {
      expect(padEndNumber(123, 3)).toEqual('123')
      expect(padEndNumber('123', 3)).toEqual('123')
    })
    it('should be pad default char', () => {
      expect(padEndNumber(123, 10)).toEqual('1230000000')
      expect(padEndNumber('123', 20)).toEqual('12300000000000000000')
    })
    it('should be pad random char', () => {
      expect(padEndNumber(123, 10, 'a')).toEqual('123aaaaaaa')
      expect(padEndNumber('123', 10, 9)).toEqual('1239999999')
    })
  })
  describe('normalizeDecimals', () => {
    it('should be normalizeDecimals default setting', () => {
      expect(normalizeDecimals(123.3)).toEqual('123.30')
      expect(normalizeDecimals('123.3')).toEqual('123.30')
      expect(normalizeDecimals('a123.3')).toEqual('a123.30')
    })
    it('should be normalizeDecimals be string or number', () => {
      expect(normalizeDecimals(123.3, 3)).toEqual('123.300')
      expect(normalizeDecimals(123.33201, 3)).toEqual('123.33201')
      expect(normalizeDecimals('123.3', 3)).toEqual('123.300')
      expect(normalizeDecimals('a123.3', 3)).toEqual('a123.300')
    })
  })
})
