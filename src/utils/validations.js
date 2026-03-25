import moment from 'moment'
import Decimal from 'decimal.js'

import {
  MIN_BIRTH_DATE,
  DATE_FORMAT,
  SERVER_DATE_FORMAT,
  SERVER_DATE_TIME_FORMAT,
  DATE_COMPONENT_FORMAT,
  LONG_STRING_MIN,
  LONG_STRING_MAX,
  EMAIL_MIN_LENGTH,
  EMAIL_MAX_LENGTH,
  SERVER_INTEGER_MIN,
  SERVER_INTEGER_MAX,
} from '@leveris/library-common/constants/general'

import {
  isEmptyString,
  trim,
  isFunction,
  isDefined,
} from './common'
import { momentNow } from './time'
import {
  isPlainObject,
} from './object'
import { floor, isNumber as mathIsNumber } from './math'

/**
 * Object is used to define variables that are passed
 * to the validator function localization messages
 */
export const messageArgs = {
  isAfterMinDate: {
    minDate: moment(MIN_BIRTH_DATE, DATE_FORMAT)
      .format(DATE_COMPONENT_FORMAT, true),
  },
}

/**
 * Required field, not undefined, null or empty string
 *
 * @param {*} value - value to be checked
 * @return {boolean}
 */
export const required = value => {
  return isDefined(value) &&
    value !== null && (
    (
      (
        typeof value === 'string' ||
        typeof value === 'boolean' ||
        (typeof value === 'number' && !isNaN(value))
      ) && !isEmptyString(trim(value))) ||
    (Array.isArray(value) && value.length > 0) ||
    (value instanceof File) ||
    (typeof value === 'object' && Object.keys(value).length > 0 &&
      Object.keys(value).every(key => required(value[key])))
  )
}

/**
 * Check if provided value is number
 *
 * @param  {*} value validation value
 * @return {boolean}
 */
export const isNumber = value =>
  mathIsNumber(value)

/**
 * Validate if provide value is integer number
 *
 * @param  {*}  value
 * @return {boolean}
 */
export const isInteger = value => {
  if (mathIsNumber(value) === false) {
    return false
  }
  value = parseFloat(value)

  if (isFunction(Number.isInteger) && !Number.isInteger(value)) {
    return false
  }

  if (!isFinite(value) || floor(value) !== value) {
    return false
  }

  // check that javascript integer fits java-side integer type
  return value >= SERVER_INTEGER_MIN && value <= SERVER_INTEGER_MAX
}

/**
 * Validate if all properties in object are numbers
 *
 * @param {Object} value to validate
 *
 * @return {boolean}
 */
export const isNumberObject = value => {
  return (typeof value === 'object' &&
    Object.keys(value).length > 0 &&
    Object.keys(value).every(key => isEmptyString(value[key]) || isNumber(value[key])))
}

/**
 * Validate if all properties in object are integer numbers
 *
 * @param {Object} value to validate
 *
 * @return {boolean}
 */
export const isIntegerObject = value => {
  return (typeof value === 'object' &&
    Object.keys(value).length > 0 &&
    Object.keys(value).every(key => isEmptyString(value[key]) || isInteger(value[key])))
}

/**
 * Validates provided date string.
 * Uses momentJS validation to validate that date string
 * is in the format set in the constants.
 * Remark: validation is skipped if the input value is undefined
 *
 * @param {string} value to validate
 * @param {string} [format] date format
 *
 * @return {boolean}
 */
export const isDate = (value, format = DATE_FORMAT) => {
  return moment(value, format, true).isValid()
}

/**
 * Validates provided date object.
 * Uses momentJS validation to validate that date string
 * is in the format set in the constants.
 * Remark: validation is skipped if the input value is undefined
 *
 * @param {string} value to validate
 * @param {string} [format] date format
 *
 * @return {boolean}
 */
export const isDateObject = (value, format = DATE_FORMAT) => {
  return (typeof value === 'object' &&
    Object.keys(value).length > 0 &&
    Object.keys(value).every(key => isDate(value[key], format)))
}

/**
 * Validates date range
 * @param {Object} value
 * @param {string} [format] date format
 * @return {boolean}
 */
export const isDateRange = (value, format = SERVER_DATE_TIME_FORMAT) => {
  if (typeof value !== 'object') {
    return false
  }

  if (value.from && !isDate(value.from, format)) {
    return false
  }

  if (value.upTo && !isDate(value.upTo, format)) {
    return false
  }

  if (value.from && value.upTo) {
    return isBeforeOrSameDate(value.from, value.upTo, format, 'second')
  }

  return true
}

/**
 * Validates provided date object.
 * Uses momentJS validation to validate that date string
 * is in the format set in the constants.
 * Remark: validation is skipped if the input value is undefined
 *
 * @param {string} value to validate
 * @param {string} [format] date format
 *
 * @return {boolean}
 */
export const isDateRangeOptional = (value, format = SERVER_DATE_TIME_FORMAT) => {
  return (typeof value === 'object' &&
    Object.keys(value).length > 0 &&
    Object.keys(value).every(key => value[key] === '' || isDate(value[key], format)))
}

/**
 * Validates date range, both dates in range are required
 * @param {Object} value
 * @param {string} [format] date format
 * @return {boolean}
 */
export const isDateRangeRequired = (value, format = SERVER_DATE_TIME_FORMAT) => {
  if (isDateRange(value, format)) {
    if (!value.from || !value.upTo) {
      return false
    }
    return true
  }
  return false
}

/**
 * Checkbox has to be checked (true)
 *
 * @param {*} value - value to be checked
 *
 * @return {boolean}
 */
export const isChecked = value =>
  typeof value === 'boolean' && value

/**
 * String of minimal length
 *
 * @param {string|number} value - value to be checked
 * @param {number} len - minimal length
 *
 * @return {boolean}
 */
export const minLength = (value, len) =>
  typeof value === 'number'
    ? value.toString().length >= len
    : typeof value === 'string' && value.length >= len

/**
 * String of maximal length
 *
 * @param {string|number} value - value to be checked
 * @param {number} len - maximal length
 *
 * @return {boolean}
 */
export const maxLength = (value, len) =>
  typeof value === 'number'
    ? value.toString().length <= len
    : typeof value === 'string' && value.length <= len

/**
 * String of to length
 *
 * @param {string|number} value - value to be checked
 * @param {number} len -  length
 *
 * @return {boolean}
 */
export const exactLength = (value, len) =>
  typeof value === 'number'
    ? value.toString().length === len
    : typeof value === 'string' && value.length === len

/**
 * String of minimal length
 *
 * @param {string} value - value to be checked
 * @return {boolean}
 */
export const longString = value =>
  typeof value === 'string' && value.length >= LONG_STRING_MIN && value.length <= LONG_STRING_MAX

/**
 * Validates the provided phone number.
 *
 * Phone number must comply following requirements:
 *
 * - Phone number starts with + and international code
 * - Then followed by numbers that can be separated by space
 * - Number can has at most 15 digits including international code
 *
 * @param {string} value to validate
 *
 * @return {boolean}
 */
export const isPhoneNumber = value =>
  /^\+[0-9]{1,15}$/.test(value)

/**
 * Validates the provided email address.
 *
 * Email must comply with the following requirements:
 * - can have between 3 and 254 characters
 * - has only one "at" (@) sign
 * - has at least one sign on either side of "at"
 * - "at" is followed by any number of characters not including a dot (.)
 * - and ends with any number of patterns starting with a dot followed by at least
 *   one character
 *
 * @param {string} value to validate
 *
 * @return {boolean}
 */
export const isEmail = value =>
  /* eslint-disable max-len */
  typeof value === 'string'
  && value.length > EMAIL_MIN_LENGTH
  && value.length <= EMAIL_MAX_LENGTH
  && !!value.match(/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)+$/i)
/* eslint-enable max-len */

/**
 * Checks if the provided string is Irish IBAN.
 * This is a basic check, real validation is done in the MW.
 * TODO: make this validation better
 *
 * @param {string} value to validate
 *
 * @return {boolean}
 */
export const isIrishIBAN = value =>
  !!value && typeof value === 'string' && value.indexOf('IE') !== -1

/**
 * Validates if provided date string is in past or is today.
 * Uses momentJS validation.
 *
 * @param {string} value to validate
 * @param {string} [format] date format
 *
 * @return {boolean}
 */
export const isUpToToday = (value, format = DATE_FORMAT) =>
  !value || moment(value, format).isSameOrBefore(momentNow())

/**
 * Validates if provided date string is in future or today.
 * Uses momentJS validation.
 *
 * @param {string} value to validate
 * @param {string} [format] date format
 * @param {string} [precision=day] date compare precision
 *
 * @return {boolean}
 */
export const isTodayOrAfter = (value, format = DATE_FORMAT, precision = 'day') =>
  !value || moment(value, format).isSameOrAfter(momentNow(), precision)

/**
 * Validates if provided date string is after min date
 *
 * @param {string} value to validate
 * @param {string} minDate
 * @param {string} [format] date format
 * @param {string} [precision=day] date compare precision
 *
 * @return {boolean}
 */
export const isAfterDate = (value, minDate, format = DATE_FORMAT, precision = 'day') => {
  const minDateMoment = moment(minDate, DATE_FORMAT)
  return !value || moment(value, format).isAfter(minDateMoment, precision)
}

/**
 * Validates if provided date string is after or same as min date.
 *
 * @param {string} value to validate
 * @param {string} minDate
 * @param {string} [format] date format
 * @param {string} [precision=day] date compare precision
 *
 * @return {boolean}
 */
export const isAfterOrSameDate = (value, minDate, format = DATE_FORMAT, precision = 'day') => {
  const minDateMoment = moment(minDate, format)
  return !value || moment(value, format).isSameOrAfter(minDateMoment, precision)
}

/**
 * Validates if provided date string is after max date.
 *
 * @param {string} value to validate
 * @param {string} maxDate
 * @param {string} [format] date format
 * @param {string} [precision=day] date compare precision
 *
 * @return {boolean}
 */
export const isBeforeDate = (value, maxDate, format = DATE_FORMAT, precision = 'day') => {
  const maxDateMoment = moment(maxDate, format)
  return !value || moment(value, format).isBefore(maxDateMoment, precision)
}

/**
 * Validates if provided date string is after max date.
 *
 * @param {string} value to validate
 * @param {string} maxDate
 * @param {string} [format] date format
 * @param {string} [precision=day] date compare precision
 *
 * @return {boolean}
 */
export const isBeforeOrSameDate = (value, maxDate, format = DATE_FORMAT, precision = 'day') => {
  const maxDateMoment = moment(maxDate, format)
  return !value || moment(value, format).isSameOrBefore(maxDateMoment, precision)
}

/**
 * Validates if provided date strings of date range are before max date
 * @param {Object} value
 * @param {string} maxDate
 * @param {string} [format] date format
 * @param {string} [precision] date compare precision
 * @return {boolean}
 */
export const isDateRangeBeforeDate = (
  value,
  maxDate,
  format = SERVER_DATE_TIME_FORMAT,
  precision
) => isDateRange(value, format, precision)
  && isBeforeDate(value.from, maxDate, format, precision)
  && isBeforeDate(value.upTo, maxDate, format, precision)

/**
 * Validates if provided date strings of date range are before or equal max date
 * @param {Object} value
 * @param {string} maxDate
 * @param {string} [format] date format
 * @param {string} [precision] date compare precision
 * @return {boolean}
 */
export const isDateRangeBeforeOrSameDate = (
  value,
  maxDate,
  format = SERVER_DATE_TIME_FORMAT,
  precision
) => {
  return isDateRange(value, format, precision)
    && isBeforeDate(value.from, maxDate, format, precision)
    && isBeforeOrSameDate(value.upTo, maxDate, format, precision)
}

/**
 * Validates if provided date strings of date range are after min date
 *
 * @param {string} value to validate
 * @param {string} minDate
 * @param {string} [format] date format
 * @param {string} [precision] date compare precision
 *
 * @return {boolean}
 */
export const isDateRangeAfterDate = (
  value,
  minDate,
  format = SERVER_DATE_TIME_FORMAT,
  precision
) => isDateRange(value, format, precision)
  && isAfterDate(value.from, minDate, format, precision)
  && isAfterDate(value.upTo, minDate, format, precision)

/**
 * Validates if provided date strings of date range are after or same as min date.
 *
 * @param {string} value to validate
 * @param {string} minDate
 * @param {string} [format] date format
 * @param {string} [precision] date compare precision
 *
 * @return {boolean}
 */
export const isDateRangeAfterOrSameDate = (
  value,
  minDate,
  format = SERVER_DATE_TIME_FORMAT,
  precision
) => {
  return isDateRange(value, format, precision)
    && isAfterOrSameDate(value.from, minDate, format, precision)
    && isAfterDate(value.upTo, minDate, format, precision)
}

/**
 * Validate if provided date string is same like tested date string
 *
 * @param {string} value to validate
 * @param {string} date date to test
 * @param {string} [format] used date format
 * @param {string} [precision=day] date compare precision
 *
 * @return {boolean}
 */
export const isSameDate = (value, date, format = DATE_FORMAT, precision = 'day') => {
  const dateMoment = moment(date, SERVER_DATE_FORMAT)
  return !value || !moment(value, format).isSame(dateMoment, precision)
}

/**
 * Validate if provided date string is today
 *
 * @param {string} value to validate
 * @param {string} format date format
 * @return {boolean}
 */
export const isToday = (value, format = DATE_FORMAT) => {
  return !value || moment(value, format).isSame(momentNow(), 'day')
}

/**
 * Validate if provided date string is same like tested list of dates
 *
 * @param {string} value to validate
 * @param {array} [dates] list of dates
 * @param {string} [format] used date format
 * @param {string} [precision] date compare precision
 *
 * @return {boolean}
 */
export const isSameAsOneOfDates = (
  value,
  dates = [],
  format = DATE_FORMAT,
  precision
) => dates.reduce(
  (valid, date) => {
    if (valid === false) {
      return false
    }

    return isSameDate(value, date, format, precision)
  }, true)

/**
 * Validates if provided date string is after 1900-01-01.
 *
 * @param {string} value to validate
 * @param {string} [format] date format
 * @param {string} [precision] date compare precision
 *
 * @return {boolean}
 */
export const isAfterMinDate = (value, format = DATE_FORMAT, precision) => {
  return isAfterDate(value, MIN_BIRTH_DATE, format, precision)
}

/**
 * Validate if provided value is date in range
 *
 * @param {string} value to validate
 * @param {moment} from
 * @param {moment} to
 * @param {string} [format]
 * @param {string} [precision=day] date compare precision
 *
 * @return {boolean}
 */
export const isDateInRangeInclusive = (
  value,
  from,
  to,
  format = DATE_FORMAT,
  precision = 'day'
) => {
  const dateValue = moment(value, format)
  // Used moment.isBetween @see https://momentjs.com/docs/#/query/is-between/
  return dateValue.isBetween(from, to, precision, '[]')
}

/**
 * Validate if provided value is number in range
 *
 * @param {string} value to validate
 * @param {number} from
 * @param {number} to
 * @return {boolean}
 */
export const isNumberInRangeInclusive = (value, from, to) => {
  var floatValue = parseFloat(value)
  var floatFrom = parseFloat(from)
  var floatTo = parseFloat(to)

  return (!isNaN(floatValue) && !isNaN(floatFrom) && !isNaN(floatTo)
    && floatValue >= floatFrom && floatValue <= floatTo)
}

/**
 * Validate if provided value is number one of the ranges
 *
 * @param {string} value to validate
 * @param {...Array.<Array>} args
 * @return {boolean}
 */
export const isNumberInMultipleRangesInclusive = (value, ...args) => {
  const floatValue = parseFloat(value)
  return args.some(arg => {
    const floatFrom = parseFloat(arg[0])
    const floatTo = parseFloat(arg[1])

    return (!isNaN(floatValue) && !isNaN(floatFrom) && !isNaN(floatTo)
      && floatValue >= floatFrom && floatValue <= floatTo)
  })
}

/**
 * A value should not be greater than a maximum value
 *
 * @param {String} value - value to be checked
 * @param {String} maxValue - maximum value
 *
 * @return {boolean} true if a value is not exceeded the maximum value,
 *  otherwise - false
 */
export const maxValue = (value, maxValue) => {
  const floatValue = parseFloat(value)
  const floatMax = parseFloat(maxValue)

  return !isNaN(floatValue) && !isNaN(floatMax) && floatValue <= floatMax
  //return !isNaN(floatValue) && !isNaN(floatMax) && floatValue <= floatMax
}

/**
 * A value should be greater than a minimum value
 *
 * @param {String} value - value to be checked
 * @param {String} minValue - minimum value
 *
 * @return {boolean} true if a value is greater than min value,
 *  otherwise - false
 */
export const minValue = (value, minValue) => {
  const floatValue = parseFloat(value)
  const floatMin = parseFloat(minValue)

  return !isNaN(floatValue) && !isNaN(floatMin) && floatMin <= floatValue
}

/**
 * A value should be greated then zero
 *
 * @param {string} value - value to be checked
 *
 * @return {boolean} true if a value is greater then zero
 */
export const isPositiveValue = value => value > 0

/**
 * Allowed special character in alfanumeric string
 *
 * @param {string} value
 * @param {...string} characters
 *
 * @return {boolean}
 */
export const allowedSpecialCharacters = (value, ...characters) => {
  const charactersString = characters.join('')
  const testRegexp = new RegExp('^[A-Za-z0-9' + charactersString + ']+$')
  return testRegexp.test(value)
}

/**
 * Phone number, returned by PhoneSelect component, has both
 * number and countryCode, neither is empty, and it contains no invalid characters
 *
 * @param {Object} value
 *
 * @return {boolean}
 */
export const isFullPhoneNumber = value => {
  const number = value.number

  return typeof value === 'object'
    && number !== ''
    && value.countryCode !== ''
    && isNumber(number)
    && number.indexOf('+') === -1
    && number.indexOf('-') === -1
}

/**
 * Passed value is in time format of HH:MM
 * @param {string} value
 * @return {boolean}
 */
export const isTime = value => {
  return /^([01]\d|2[0-3])(:[0-5]\d){1,2}$/.test(value)
}

/**
 * Validates provided file from upload component.
 * Checks if file name is not longer than a limit provided
 * Remark: validation is skipped if the input value is not an object
 * with name attribute which is a string
 *
 * @param {Object} value
 * @param {number} limit
 *
 * @return {boolean}
 */
export const isFileNameLongerThan = (value, limit) => {
  return isPlainObject(value)
    && typeof value.name === 'string'
    && value.name.length <= limit
}

/**
 * Validates provided files array from upload component.
 * Checks if size of files array is not more than a limit
 *
 * @param {Object} value
 * @param {number} limit
 *
 * @return {boolean}
 */
export const isFilesAmountGreaterThan = (value, limit) => {
  return !value.length || value.length <= limit
}

/**
 * Validates maximal number of allowed decimals
 * @param {string|number} value
 * @param {number} allowedDecimals
 * @returns {boolean}
 */
export const maxAllowedDecimals = (value, allowedDecimals) => {
  const decimalValue = new Decimal(value)

  if (decimalValue.decimalPlaces() <= allowedDecimals) {
    return true
  }
  return false
}

/**
 * Validates value by RegExp
 * @param {string} value
 * @param {string} pattern
 * @param {string} flags
 * @returns {boolean}
 */
export const validateByRegExp = (value, pattern, flags) => {
  const testRegexp = new RegExp(pattern, flags)
  return testRegexp.test(value)
}

/**
 * A value should not be greater than a maximum value for big values
 *
 * @param {String} value - value to be checked
 * @param {String} maxValue - maximum value
 *
 * @return {boolean} true if a value is not exceeded the maximum value,
 *  otherwise - false
 */
export const maxBigValue = (value, maxValue) => {
  const decimalValue = new Decimal(value)
  const decimalMaxValue = new Decimal(maxValue)

  return !decimalValue.isNaN()
    && !decimalMaxValue.isNaN()
    && decimalValue.lessThanOrEqualTo(decimalMaxValue)
}
