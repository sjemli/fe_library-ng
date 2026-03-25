import { validators } from '@leveris/form'

/**
 * Validate if provided value is number in range
 *
 * @param {number} from
 * @param {number} to
 * @param {Object} message - optional
 * @returns {Object}
 */
export const isNumberInRangeInclusive = (from, to, message) => {
  return validators.isNumberInRangeInclusive(
    from,
    to,
    message,
    validator => (value, ...args) => validator(value.amount, ...args)
  )
}

/**
 * Validate if provided value is positive
 *
 * @param {Object} message - optional
 * @returns {Object}
 */
export const isPositiveValue = message => {
  return validators.isPositiveValue(
    message,
    validator => (value, ...args) => validator(value.amount, ...args)
  )
}
