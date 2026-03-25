/* eslint-disable no-underscore-dangle */
import {
  isUndefined,
} from './common'
import { isPlainObject } from './object'

/**
 * Check if val has some value
 * @param {*} val
 * @param {string} propName
 * @returns {string?}
 */
export const required = (val, propName) =>
  (isUndefined(val)
    || val === null
    || val === ''
    || (typeof val === 'number' && isNaN(val)))
    && `'${propName}' is required`

/**
 * Check if val is in enum
 * @param {*} val
 * @param {string} propName
 * @param {Array} options
 * @returns {string?}
 */
export const enumValues = (val, propName, options) =>
  options.indexOf(val) === -1
  && `'${propName}' must have one of following values: ${options.join(', ')}`

/**
 * Check if val string or file has a minimum length
 * @param {*} val
 * @param {string} propName
 * @param {number} length
 * @returns {string?}
 */
export const minLength = (val, propName, length) =>
  ((
    typeof val !== 'string'
    && !(val instanceof Blob)
  ) || (
    typeof val === 'string'
    && val.length < length
  ) || (
    val instanceof Blob
    && val.size < length
  ))
    && `'${propName}' should have a minimum length of ${length}`

/**
 * Check if val string or file is not longer than a provided number
 * @param {*} val
 * @param {string} propName
 * @param {number} length
 * @returns {string?}
 */
export const maxLength = (val, propName, length) =>
  ((
    typeof val !== 'string'
    && !(val instanceof Blob)
  ) || (
    typeof val === 'string'
    && val.length > length
  ) || (
    val instanceof Blob
    && val.size > length
  ))
    && `'${propName}' should have a maximum length of ${length}`

/**
 * Check if val string matches the pattern
 * @param {*} val
 * @param {string} propName
 * @param {string} pattern
 * @returns {string?}
 */
export const pattern = (val, propName, pattern) =>
  (typeof val !== 'string'
    || !val.match(pattern))
    && `'${propName}' should follow pattern ${pattern}`

/**
 * Check if val number is greater than
 * @param {*} val
 * @param {string} propName
 * @param {number} min
 * @returns {string?}
 */
export const minimum = (val, propName, min) =>
  (typeof val !== 'number'
    || val < min)
    && `'${propName}' should have a maximum value of ${min}`

/**
 * Check if val number is less than
 * @param {*} val
 * @param {string} propName
 * @param {number} max
 * @returns {string?}
 */
export const maximum = (val, propName, max) =>
  (typeof val !== 'number'
    || val > max)
    && `'${propName}' should have a minimum value of ${max}`

/**
 * Check if val number is a multiple of
 * @param {*} val
 * @param {string} propName
 * @param {number} denominator
 * @returns {string?}
 */
export const multipleOf = (val, propName, denominator) =>
  (typeof val !== 'number'
    || Math.abs(val % denominator) !== 0)
    && `'${propName}' should be divisible by ${denominator}`

/**
 * Check if val file is of type
 * @param {*} val
 * @param {string} propName
 * @param {number} types
 * @returns {string?}
 */
export const fileTypes = (val, propName, types) =>
  (!(val instanceof Blob)
    || types.indexOf(val.type) === -1)
    && `'${propName}' should be a file of one of the following types: ${types.join(', ')}`

/**
 * Check if val object has at least that many own properties
 * @param {*} val
 * @param {string} propName
 * @param {number} min
 * @returns {string?}
 */
export const minProperties = (val, propName, min) =>
  (!isPlainObject(val)
    || Object.entries(val).length < min)
    && `'${propName}' should have at least ${min} properties`

/**
 * Check if val object has less than max own properties
 * @param {*} val
 * @param {string} propName
 * @param {number} max
 * @returns {string?}
 */
export const maxProperties = (val, propName, max) =>
  (!isPlainObject(val)
    || Object.entries(val).length > max)
    && `'${propName}' should have less than ${max} properties`

/**
 * Check if val array has at least that many items
 * @param {*} val
 * @param {string} propName
 * @param {number} min
 * @returns {string?}
 */
export const minItems = (val, propName, min) =>
  (!Array.isArray(val)
    || val.length < min)
    && `'${propName}' should have at least ${min} items`

/**
 * Check if val object has less than max items
 * @param {*} val
 * @param {string} propName
 * @param {number} max
 * @returns {string?}
 */
export const maxItems = (val, propName, max) =>
  (!Array.isArray(val)
    || val.length > max)
    && `'${propName}' should have less than ${max} items`

/**
 * Check if val array contains only unique items
 * @param {*} val
 * @param {string} propName
 * @returns {string?}
 */
export const uniqueItems = (val, propName) =>
  (!Array.isArray(val)
    || new Set(val).size !== val.length)
    && `No items in '${propName}' should repeat`

