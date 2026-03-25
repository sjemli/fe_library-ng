/**
 * Pad number or string with zero or any other char up to total len
 *
 * @param {string|number} value
 * @param {number} len
 * @param {string|number} char
 * @returns {string}
 */
export const padNumber = (value, len, char = '0') => {
  const str = String(value)

  if (str.length >= len) {
    return str
  }

  return str.padStart(len, char)
}

/**
 * Pad end number or string with zero or any other char up to total len
 *
 * @param {string|number} value
 * @param {number} len
 * @param {string} char
 * @return {string}
 */
export const padEndNumber = (value, len, char = '0') => {
  const str = String(value)

  if (str.length >= len) {
    return str
  }

  return str.padEnd(len, char)
}

/**
 * Normalize decimals to fixed len
 *
 * @param {string|number} number
 * @param {number} fixedDecimals
 * @return {string}
 */
export const normalizeDecimals = (number, fixedDecimals = 2) => {
  const [ value, decimal = '0' ] = String(number).split('.')

  return `${value}.${padEndNumber(decimal, fixedDecimals, '0')}`
}
