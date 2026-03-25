import {
  isEmptyString,
  isFunction,
  isUndefined,
} from '@leveris/library-utils/common'
import { isPlainObject } from '@leveris/library-utils/object'

import { VALUE_KEYS } from './constants'
import messages from './validationMessages'

/**
 * Validates range value interval so the second value is higher than first.
 *
 * @param {Object} value to validate
 * @param {Array} options of range component
 *
 * @return {boolean}
 */
export const rangeSecondHigherThanFirstValidation  = (value = {}, options = []) => {
  return validateRangeInterval(value, options)
}

/**
 * Validates range value interval so the second value is higher than first.
 *
 * @param {Array} options of range component
 * @return {Object}
 */
export const rangeSecondHigherThanFirstValidator = options => ({
  validator: rangeSecondHigherThanFirstValidation,
  args: [options],
  messageArgs: {},
  message: messages.secondHigherThanFirst,
})

/**
 * Validates range value interval so the second value is higher or equal to first.
 *
 * @param {Object} value to validate
 * @param {Array} options of range component
 *
 * @return {boolean}
 */
export const rangeSecondHigherOrEqualToFirstValidation  = (value = {}, options = []) => {
  return validateRangeInterval(value, options, true)
}

/**
 * Validates range value interval so the second value is higher or equal to first.
 *
 * @param {Array} options of range component
 * @return {Object}
 */
export const rangeSecondHigherOrEqualToFirstValidator = options => ({
  validator: rangeSecondHigherOrEqualToFirstValidation,
  args: [options],
  messageArgs: {},
  message: messages.secondHigherOrEqualToFirst,
})

/**
 * Validates range interval so the second value is higher than first, or second value is higher
 * or equal to first when allowEquality parameter is true
 *
 * @param {Object} value to validate
 * @param {Array} options of range component
 * @param {boolean} allowEquality
 * @return {boolean}
 */
const validateRangeInterval = (value = {}, options = [], allowEquality) => {
  const [
    {
      valueKey: firstKey = VALUE_KEYS[0],
    } = {},
    {
      valueKey: secondKey = VALUE_KEYS[1],
    } = {},
  ] = options

  const {
    [firstKey]: firstValue = '',
    [secondKey]: secondValue = '',
  } = value

  if (isEmptyString(firstValue) || isEmptyString(secondValue)) {
    return true
  }

  if (allowEquality) {
    return Number(firstValue) <= Number(secondValue)
  }

  return Number(firstValue) < Number(secondValue)
}

/**
 * Validates one range input with any validator
 * if input value is undefined or empty, skip validation
 *
 * @param {Object} value to validate
 * @param {Object} args with the validator, validator arguments and value key
 *
 * @return {Object}
 */
const rangeValidator = (value = {}, args = {}) => {
  const {
    validator = () => {},
    validatorArgs = [],
    valueKey,
  } = args

  if (isUndefined(value[valueKey]) || value[valueKey] === '') {
    return true
  }

  return validator(value[valueKey], ...validatorArgs)
}

/**
 * Validates one range input with any validator
 *
 * @param {Object|Function} validation
 * @param {string} valueKey key of value to validate
 *
 * @return {Object|boolean}
 */
const validateSingleRange = (validation, valueKey) => {
  const validationData = isFunction(validation)
    ? validation()
    : validation

  if (isPlainObject(validationData)) {
    const {
      validator,
      args: validatorArgs,
      messageArgs,
      message,
    } = validationData
    const args = [{
      validator,
      validatorArgs,
      valueKey,
    }]

    return {
      validator: rangeValidator,
      args,
      messageArgs,
      message: {
        ...message,
        valueKey,
      },
    }
  }

  return false
}

/**
 * Validates first range input with any validator
 *
 * @param {Object|Function} validation
 * @param {Array} options of the Range, if empty use Range default keys
 *
 * @return {Object|boolean}
 */
export const firstRangeValidator  = (validation, options = []) => {
  const firstOption = options[0] || {}
  const valueKey = firstOption.valueKey || VALUE_KEYS[0]
  return validateSingleRange(validation, valueKey)
}

/**
 * Validates second range input with any validator
 *
 * @param {Object|Function} validation
 * @param {Array} options of the Range, if empty use Range default keys
 *
 * @return {Object|boolean}
 */
export const secondRangeValidator  = (validation, options = []) => {
  const secondOption = options[1] || {}
  const valueKey = secondOption.valueKey || VALUE_KEYS[1]
  return validateSingleRange(validation, valueKey)
}
