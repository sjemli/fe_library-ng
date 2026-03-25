/* global expect */
import {
  floor,
  round,
  ceil,
  normalizeFloat,
  sum,
  minus,
  median,
  closest,
  isNumber,
  isNatural,
  generateKey,
  hash,
} from './math'

describe('@leveris/library-utils/math', () => {
  describe('floor', () => {
    it('should be use', () => {
      expect(floor(83431.61964)).toBe(83431)
      expect(floor(83431.61964, 1)).toBe(83431.6)
      expect(floor(83431.61964, 3)).toBe(83431.619)
    })
  })
  describe('round', () => {
    it('should be use', () => {
      expect(round(83431.61964)).toBe(83432)
      expect(round(83431.61964, 1)).toBe(83431.6)
      expect(round(83431.61964, 3)).toBe(83431.620)
    })
  })
  describe('ceil', () => {
    it('should be use', () => {
      expect(ceil(83431.61964)).toBe(83432)
      expect(ceil(83431.61964, 1)).toBe(83431.7)
      expect(ceil(83431.61964, 3)).toBe(83431.620)
    })
  })
  describe('sum', () => {
    it('normal math', () => {
      expect(sum('1', 2)).toBe(3)
      expect(sum(12, '2')).toBe(14)
    })
    it('test float number', () => {
      expect(sum(321.12, 232.5)).toBe(553.62)
      expect(sum(666.1, 333.5)).toBe(999.6)
    })
    it('more arguments', () => {
      expect(sum(333.1, 333.1, 333.1)).toBe(999.3)
    })
    it('problem sum ', () => {
      expect(sum(321.12, 232.56)).toBe(553.68)
      expect(sum(0.1, 0.2)).toBe(0.3)
    })
    it('big int', () => {
      expect(sum(10000000000000000000000000000, 10000000000000000000000000000))
        .toBe(20000000000000000000000000000)
    })
  })
  describe('minus', () => {
    it('normal math', () => {
      expect(minus('1', 2)).toBe(-1)
      expect(minus(12, '2')).toBe(10)
    })
    it('test float number', () => {
      expect(minus(321.12, 232.5)).toBe(88.62)
      expect(minus(666.1, 333.5)).toBe(332.6)
    })
    it('more arguments', () => {
      expect(minus(333.1, 333.1, 333.1)).toBe(0)
    })
    it('problem sum ', () => {
      expect(minus(321.12, 232.56)).toBe(88.56)
      expect(minus(0.1, 0.2)).toBe(-0.1)
    })
    it('big int', () => {
      expect(minus(10000000000000000000000000000, 10000000000000000000000000000))
        .toBe(0)
    })
  })
  describe('median', () => {
    const mockNumbers = [
      39, 11, 23, 36, 100,
      77, 100, '97', 57, 66,
    ]
    it('should find median in array of numbers', () => {
      expect(median(mockNumbers)).toBe(61.5)
    })
  })
  describe('closest', () => {
    const mockNumbers = [
      '17', 90, 95, 1, 36,
      82, '36', 17, 66, 76,
      26, 59, '6', 41, 98,
      53, 6, 36, 15, '36',
    ]
    it('should be find closest number', () => {
      expect(closest(10, mockNumbers)).toBe(6)
      expect(closest('100', mockNumbers)).toBe(98)
      expect(closest(1, mockNumbers)).toBe(1)
      expect(closest('40', mockNumbers)).toBe(41)
      expect(closest(40, [])).toBeUndefined()
      expect(closest(undefined, mockNumbers)).toBe(1)
      expect(closest()).toBeUndefined()
    })
  })
  describe('isNatural', () => {
    it('should by number', () => {
      expect(isNatural(1)).toBeTruthy()
      expect(isNatural(10)).toBeTruthy()

      expect(isNatural(-1)).toBeFalsy()
      expect(isNatural(0)).toBeFalsy()
      expect(isNatural('33')).toBeFalsy()
      expect(isNatural(null)).toBeFalsy()
      expect(isNatural(undefined)).toBeFalsy()
      expect(isNatural(void 0)).toBeFalsy()
      expect(isNatural()).toBeFalsy()
    })
  })
  describe('isNumber', () => {
    const shouldPass = [
      0xff,
      5e3,
      0,
      0.1,
      -0.1,
      -1.1,
      37,
      3.14,

      1,
      1.1,
      10,
      10.10,
      100,
      -100,

      '0.1',
      '-0.1',
      '-1.1',
      '0',
      '012',
      '0xff',
      '1',
      '1.1',
      '10',
      '10.10',
      '100',
      '5e3',
      '   56\r\n  ',

      Math.LN2,
      Number(1),
      new Number(1),

      parseInt('012'),
      parseFloat('012'),
      Math.abs(1),
      Math.acos(1),
      Math.asin(1),
      Math.atan(1),
      Math.atan2(1, 2),
      Math.ceil(1),
      Math.cos(1),
      Math.E,
      Math.exp(1),
      Math.floor(1),
      Math.LN10,
      Math.LN2,
      Math.log(1),
      Math.LOG10E,
      Math.LOG2E,
      Math.max(1, 2),
      Math.min(1, 2),
      Math.PI,
      Math.pow(1, 2),
      Math.pow(5, 5),
      Math.random(1),
      Math.round(1),
      Math.sin(1),
      Math.sqrt(1),
      Math.SQRT1_2,
      Math.SQRT2,
      Math.tan(1),

      Number.MAX_VALUE,
      Number.MIN_VALUE,

      '0.0',
      '0x0',
      '0e+5',
      '000',
      '0.0e-5',
      '0.0E5',

      +'',
      +1,
      +3.14,
      +37,
      +5,
      +[],
      +Boolean(true),
      +false,
      +Math.LN2,
      +String(100),
      +true,
      +null,
      +Number(1),
      +new Array(''),
      +new Array(0),
      +new Boolean(true),
      +new Buffer(''),
      +new Date,
      +new Date(),
      +new Number(1),
    ]
    shouldPass.forEach((value, i) =>
      it(`is a number (${value} #${i})`, () => {
        expect(isNumber(value)).toBeTruthy()
      })
    )
    const shouldFail = [
      '   ',
      '\r\n\t',
      '',
      '3a',
      'abc',
      'false',
      'null',
      'true',
      'undefined',
      +'abc',
      +/foo/,
      +[1, 2, 4],
      +function () {},
      +function() {},
      +function(){},
      +Infinity,
      +Math.sin,
      +NaN,
      +new Array('abc'),
      +new Array(2),
      +new RegExp('foo'),
      +new String('abc'),
      +String('foo'),
      +undefined,
      +{ a:1 },
      +{},
      // Symbol('foo'),
      // Symbol(),
      // Symbol.iterator,
      /foo/,
      [1, 2, 3],
      [1],
      [],
      Boolean(true),
      false,
      function () {},
      function() {},
      function(){},
      Infinity,
      Math.sin,
      NaN,
      new Array(''),
      new Array('abc'),
      new Array(0),
      new Boolean(true),
      new Buffer(''),
      new Buffer('abc'),
      new Date(),
      new RegExp('foo'),
      new String('abc'),
      null,
      String('abc'),
      true,
      undefined,
      { a:1 },
      { abc: 'abc' },
      {},
    ]
    shouldFail.forEach((value, i) =>
      it(`is not a number (${value} #${i})`, () => {
        expect(isNumber(value)).toBeFalsy()
      })
    )
  })
  describe('normalizeFloat', () => {
    it('normalize float after counting', () => {
      expect(normalizeFloat('2.5')).toBe(2.5, 'Tested: "2.5" => 2.5')
      expect(normalizeFloat(2.5)).toBe(2.5, 'Tested: 2.5 => 2.5')
      expect(normalizeFloat('2.500000000')).toBe(2.5, 'Tested: 2.500000000 => 2.5')
      expect(normalizeFloat((1200 / 100) * 1.9)).toBe(22.8, 'Tested: (1200 / 100) * 1.9) => 22.8')
      expect(normalizeFloat(0.1 + 0.2)).toBe(0.3, 'Tested: 0.1 + 0.2 => 0.3')
      expect(normalizeFloat('')).toBe('', 'Tested: "" => ""')
      expect(normalizeFloat('2.5aaa')).toBe('2.5aaa', 'Tested: "2.5aaa" => "2.5aaa"')
    })
  })
  describe('generateKey', () => {
    it('should generate key', () => {
      expect(generateKey()).toBeDefined()
      expect(generateKey().length).toBe(19)
      expect(generateKey()).not.toBe(generateKey())
    })
  })
  describe('hash', () => {
    it('should be hash', () => {
      const h = hash('Autem et quas rerum et delectus ducimus doloribus voluptas.', 75007)
      expect(h).toBeDefined()
    })
  })
})
