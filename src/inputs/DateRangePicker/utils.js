import moment from 'moment'

import {
  formatDate,
  getFormValueFromMoment as getSingleFormValueFromMoment,
} from '@leveris/library-date-picker/utils'

import {
  RANGE_DISPLAY_SEPARATOR,
} from './constants'

/**
 * Adjust from moment date
 * @param {Moment} momentDate
 * @returns {Moment}
 */
const adjustToDate = momentDate => momentDate.startOf('day')

/**
 * Adjust from moment date
 * @param {Moment} momentDate
 * @returns {Moment}
 */
const adjustFromDate = momentDate => momentDate.add(1, 'days').startOf('day')

/**
 * Function reads range calendar values from formProps
 *
 * @param {Object} props
 * @param {Object} value
 * @param {string} outputFormat
 * @returns {Array}
 */
export const getMomentFromFormValue = (props, value = {}, outputFormat) => {
  if (typeof value !== 'object') {
    return []
  }

  const {
    from,
    upTo,
  } = value

  const momentFrom = moment(from, outputFormat, true)
  const momentTo = moment(upTo, outputFormat, true).subtract(1, 'days')

  if (momentFrom.isValid() && momentTo.isValid()) {
    return [momentFrom, momentTo]
  }

  return []
}

/**
 * Get formatted date from the
 * @param {Object} props
 * @param {Array.<moment>|string} date
 * @param {string} outputFormat
 * @returns {Object}
 */
export const getFormValueFromMoment = (props, date, outputFormat) => {
  if (Array.isArray(date)) {
    return {
      from: moment.isMoment(date[0])
        ? formatDate(adjustToDate(date[0]), outputFormat)
        : date[0],
      upTo: moment.isMoment(date[1])
        ? formatDate(adjustFromDate(date[1]), outputFormat)
        : date[1],
    }
  }

  // this is a case when date is not valid so not parsed correctly
  // thus we want to keep the string value and validator should
  // trigger error as it's invalid value
  return date
}

/**
 * Function prepares value to render in range calendar input control
 *
 * @param {Obejct} props
 * @param {Object} value
 * @param {string} outputMomentFormat
 * @param {string} displayMomentFormat
 * @returns {String}
 */
export const getFormattedInputValue = (props, value, outputMomentFormat, displayMomentFormat) => {
  const {
    getMomentFromFormValue = getMomentFromFormValue,
  } = props

  if (typeof value === 'object') {
    const [
      dateFromValue,
      dateToValue,
    ] = getMomentFromFormValue(props, value, outputMomentFormat)

    if (
      moment.isMoment(dateFromValue)
      && dateFromValue.isValid()
      && moment.isMoment(dateToValue)
      && dateToValue.isValid()
    ) {
      const fromFormatted = formatDate(dateFromValue, displayMomentFormat)
      const toFormatted = formatDate(dateToValue, displayMomentFormat)

      return `${fromFormatted} ${RANGE_DISPLAY_SEPARATOR} ${toFormatted}`
    }

    return ''
  }

  // this is a case when date is not valid so not parsed correctly
  // thus we want to keep the string value and validator should
  // trigger error as it's invalid value
  return value
}

/**
 * @param {string} elementValue
 * @param {string} momentFormat
 * @returns {Array.<moment>}
 */
export const getDateValueOnChange = (elementValue, momentFormat) => {
  if (!elementValue) {
    return []
  }

  const parts = String(elementValue)
    .split(RANGE_DISPLAY_SEPARATOR)
    .map(p => p.trim())

  if (parts.length === 2) {
    const from = moment(parts[0], momentFormat, true)
    const to = moment(parts[1], momentFormat, true)

    if (from.isValid() && to.isValid()) {
      return [from, to]
    }
  }

  return elementValue
}

/**
 * Gets form value from moment adjusted to beggining of the day for the range date picker
 * @param {Object} props
 * @param {Moment} date
 * @param {string} outputFormat
 * @returns {string}
 */
export const getRangeFirstFormValueFromMoment = (props, date, outputFormat) => {

  if (date) {
    date.startOf('day')
  }

  return getSingleFormValueFromMoment(props, date, outputFormat)
}

/**
 * Gets form value from moment adjusted to beggining of the day for the range date picker
 * @param {Object} props
 * @param {Moment} date
 * @param {string} outputFormat
 * @returns {string}
 */
export const getRangeSecondFormValueFromMoment = (props, date, outputFormat) => {

  if (date) {
    date.add(1, 'day').startOf('day')
  }

  return getSingleFormValueFromMoment(props, date, outputFormat)
}

/**
 * Function reads range calendar values from formProps
 *
 * @param {Object} props
 * @param {Moment} date
 * @param {string} outputFormat
 * @returns {Array}
 */
export const getRangeSecondMomentFromFormValue = (props, date, outputFormat) => {
  const mValue = moment(date, outputFormat, true).subtract(1, 'days')

  if (mValue.isValid()) {
    return mValue
  }

  return
}
