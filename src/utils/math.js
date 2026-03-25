import Decimal from 'decimal.js/decimal.min.js'

/**
 * Decimal adjust help function
 * @param  {string} type
 * @param  {number|sting} value
 * @param  {number|sting} precision
 * @return {BigNumber}
 */
const decimalAdjust = (type, value, precision = 0) => {
  let floatValue = new Decimal(value)
  let intPrecision = parseInt(precision)

  if (floatValue.isNaN()) {
    return value
  }

  if (Number.isNaN(intPrecision)) {
    intPrecision = 0
  }
  const decimalMove = Math.pow(10, intPrecision)

  floatValue = floatValue.times(decimalMove)
  floatValue = floatValue[type]()
  floatValue = floatValue.dividedBy(decimalMove)

  return floatValue
}

/**
 * Math floor function with decimal precision
 * @param  {number|string} value
 * @param  {number|string} [precision=0]
 * @return {number}
 */
export const floor = (value, precision = 0) => {
  return decimalAdjust('floor', value, precision).toNumber()
}

/**
 * Math round function with decimal precision
 * @param  {number|string} value
 * @param  {number|string} [precision=0]
 * @return {number}
 */
export const round = (value, precision = 0) => {
  return decimalAdjust('round', value, precision).toNumber()
}

/**
 * Math ceil function with decimal precision
 * @param  {number|string} value
 * @param  {number|string} [precision=0]
 * @return {number}
 */
export const ceil = (value, precision = 0) => {
  return decimalAdjust('ceil', value, precision).toNumber()
}

/**
 * Sum arguments with fixed JS precision error
 *
 * @param  {...[number]} args
 * @see http://stackoverflow.com/a/3644302
 * @example
 *   without fix: 0.2 + 0.1 => 0.30000000000000004
 *   with this: sum(0.2, 0.1) => 0.3
 *
 * @return {number}
 */
export const sum = (...args) => {
  const result = args.reduce((acc, value) => {
    if (isNumber(value)) {
      return acc.plus(value)
    }
    return acc
  }, new Decimal(0))
  return result.toNumber()
}

/**
 * Substract numbers
 *
 * @param {number} num1 - substracted from
 * @param {number} num2 - substracted value
 * @return {number}
 */
export const minus = (num1, num2) => {
  if (!isNumber(num1)) {
    num1 = 0
  }
  num1 = new Decimal(num1)

  if (!isNumber(num2)) {
    num2 = 0
  }

  const result = num1.minus(num2)
  return result.toNumber()
}

/**
 * Calculate median value from array of numbers
 *
 * @param {Array<number>} values
 *
 * @return {number} median value
 */
export const median = values => {
  values.sort((a, b) => Number(a) - Number(b))

  const half = ~~(values.length / 2)

  return (values.length % 2)
    ? values[half]
    : (new Decimal(sum(values[half - 1], values[half])).div(2).toNumber())
}

/**
 * Return closest number from array
 * @example closest(5, [4, 9, 15, 6, 2]) => 6
 * @param {number} num
 * @param {Array.<number>} arr
 * @return {number|undefined} Return undefined if array is empty
 */
export const closest = (num, arr) => {
  if (!(Array.isArray(arr) && arr.length > 0)) {
    return
  }
  const D = Decimal
  return arr.reduce((prev, curr) =>
    ((new D(minus(curr, num))).abs().lt((new D(minus(prev, num))).abs())
      ? Number(curr)
      : Number(prev)
    ))
}

/**
 * Checks if argument could be natural number
 *
 * @example '1' => false
 * @example 1 => true
 * @example -1 => false
 * @example 0 => false
 * @example null => false
 * @example undefined => false
 *
 * @param {number} n
 * @return {bool}
 */
export const isNatural = n =>
  n === +n && n === (n | 0) && n > 0 && floor(n) === +n

/**
 * Checks if argument is number
 * @see {https://github.com/jonschlinkert/is-number}
 *
 * @example '1' => true
 * @example 0 => true
 * @example -1 => true
 * @example 0 => true
 * @example null => false
 * @example undefined => false
 *
 * @param {number|string} n
 * @return {bool}
 */
export const isNumber = n => {
  if (typeof n === 'string') {
    if (!n.trim()) {
      return false
    }
  } else if (typeof n !== 'number' && (n instanceof Number) === false) {
    return false
  }
  // "-" coerses strings to numbers.
  return (n - n + 1) >= 0
}

/**
 * Normalize float for using after calculation
 *
 * @param  {number} num            Normalize number
 * @param  {number} [precision=14] Number of precision places
 * @return {number|*}              Normalize float number or in not number return num param
 */
export const normalizeFloat = (num, precision = 14) => {
  // Controls if "num" is usable number.
  if (isNumber(num)) {
    num = Number(num)
  } else {
    return num
  }

  return parseFloat(num.toPrecision(precision))
}

/**
 * Generate random(ish) unique(ish) id
 *
 * @return {string}
 */
export const generateKey = () =>
  'xxxx-xxxx-xxxx-xxxx'.replace(/x/g, c => {
    const r = Math.random() * 16 | 0
    const v = c === 'x'
      ? r
      : ((r & 0x3) | 0x8)

    return v.toString(16)
  })

/**
 * Hash key with MurmurHash algorithm
 *
 * @see https://en.wikipedia.org/wiki/MurmurHash
 *
 * @param {string} key
 * @param {number} seed number
 * @return {number} 32-bit integer hash
 */
export const hash = (key, seed) => {
  const remainder = key.length & 3
  const bytes = key.length - remainder
  const c1 = 0xcc9e2d51
  const c2 = 0x1b873593

  let h1 = Math.max(seed)
  let i = 0
  let k1 = 0
  let h1b = 0

  while (i < bytes) {
    k1 =
    ((key.charCodeAt(i) & 0xff)) |
    ((key.charCodeAt(++i) & 0xff) << 8) |
    ((key.charCodeAt(++i) & 0xff) << 16) |
    ((key.charCodeAt(++i) & 0xff) << 24)
    ++i

    k1 = ((((k1 & 0xffff) * c1) + ((((k1 >>> 16) * c1) & 0xffff) << 16))) & 0xffffffff
    k1 = (k1 << 15) | (k1 >>> 17)
    k1 = ((((k1 & 0xffff) * c2) + ((((k1 >>> 16) * c2) & 0xffff) << 16))) & 0xffffffff

    h1 ^= k1
    h1 = (h1 << 13) | (h1 >>> 19)
    h1b = ((((h1 & 0xffff) * 5) + ((((h1 >>> 16) * 5) & 0xffff) << 16))) & 0xffffffff
    h1 = (((h1b & 0xffff) + 0x6b64) + ((((h1b >>> 16) + 0xe654) & 0xffff) << 16))
  }

  k1 = 0

  switch (remainder) {
    case 3: {
      k1 ^= (key.charCodeAt(i + 2) & 0xff) << 16
      k1 ^= (key.charCodeAt(i + 1) & 0xff) << 8
      k1 ^= (key.charCodeAt(i) & 0xff)
      k1 = (((k1 & 0xffff) * c1) + ((((k1 >>> 16) * c1) & 0xffff) << 16)) & 0xffffffff
      k1 = (k1 << 15) | (k1 >>> 17)
      k1 = (((k1 & 0xffff) * c2) + ((((k1 >>> 16) * c2) & 0xffff) << 16)) & 0xffffffff
      h1 ^= k1
      break
    }
    case 2: {
      k1 ^= (key.charCodeAt(i + 1) & 0xff) << 8
      k1 ^= (key.charCodeAt(i) & 0xff)
      k1 = (((k1 & 0xffff) * c1) + ((((k1 >>> 16) * c1) & 0xffff) << 16)) & 0xffffffff
      k1 = (k1 << 15) | (k1 >>> 17)
      k1 = (((k1 & 0xffff) * c2) + ((((k1 >>> 16) * c2) & 0xffff) << 16)) & 0xffffffff
      h1 ^= k1
      break
    }
    case 1: {
      k1 ^= (key.charCodeAt(i) & 0xff)
      k1 = (((k1 & 0xffff) * c1) + ((((k1 >>> 16) * c1) & 0xffff) << 16)) & 0xffffffff
      k1 = (k1 << 15) | (k1 >>> 17)
      k1 = (((k1 & 0xffff) * c2) + ((((k1 >>> 16) * c2) & 0xffff) << 16)) & 0xffffffff
      h1 ^= k1
      break
    }
  }

  h1 ^= key.length

  h1 ^= h1 >>> 16
  h1 = (((h1 & 0xffff) * 0x85ebca6b) + (
    (((h1 >>> 16) * 0x85ebca6b) & 0xffff) << 16)) & 0xffffffff
  h1 ^= h1 >>> 13
  h1 = ((((h1 & 0xffff) * 0xc2b2ae35) + (
    (((h1 >>> 16) * 0xc2b2ae35) & 0xffff) << 16))) & 0xffffffff
  h1 ^= h1 >>> 16

  return h1 >>> 0
}
