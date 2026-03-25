import moment from 'moment'
import Decimal from 'decimal.js'

import { isPlainObject } from './object'

/**
 * Check if val is of type boolean
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const boolean = (val, propName) =>
  typeof val !== 'boolean'
    && `'${propName}' should be a boolean`

/**
 * Check if val is of type string
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const string = (val, propName) =>
  typeof val !== 'string'
    && `'${propName}' should be a string`

/**
 * Check if val is of type number
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const number = (val, propName) => {
  if (typeof val === 'string' || typeof val === 'number') {
    try {
      const value = new Decimal(val)
      return !value.isFinite() && `'${propName}' should be a number`
    } catch (e) {
      return `'${propName}' should be a number`
    }
  } else {
    return `'${propName}' should be a number`
  }
}

/**
 * Check if val is of type object
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const object = (val, propName) =>
  !isPlainObject(val)
    && `'${propName}' should be an object`

/**
 * Check if val is of type array
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const array = (val, propName) =>
  !Array.isArray(val)
    && `'${propName}' should be an array`

/**
 * Check if val is of type integer
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const integer = (val, propName) =>
  !Number.isInteger(val)
    && `'${propName}' should be an integer`

/**
 * Check if val is of type date-only
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const dateonly = (val, propName) =>
  !moment(val, 'YYYY-MM-DD', true).isValid()
    && `'${propName}' should be a date-only string`

/**
 * Check if val is of type time-only
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const timeonly = (val, propName) =>
  !moment(val, 'HH:mm:ss', true).isValid()
    && `'${propName}' should be a time-only string`

/**
 * Check if val is of type datetime
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const datetime = (val, propName) =>
  !moment(val, [
    'YYYY-MM-DDTHHZ',
    'YYYY-MM-DDTHH:mmZ',
    'YYYY-MM-DDTHH:mm:ssZ',
    'YYYY-MM-DDTHH:mm:ss.SSSZ'], true).isValid()
    && `'${propName}' should be a datetime string`

/**
 * Check if val is of type union
 * (we use unions only for objects)
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const union = (val, propName) =>
  object(val, propName)

/**
 * Check if val is of type any
 * (type "any" can be whatever)
 * @returns {string|boolean} Return false if is type
 */
export const any = () =>
  void 0

/**
 * Check if val is of type file
 * @param {*} val
 * @param {string} propName
 * @returns {string|boolean} Return false if is type
 */
export const file = (val, propName) =>
  !(val instanceof Blob)
    && `'${propName}' should be a file`

