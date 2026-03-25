import moment from 'moment'

import {
  formatDate,
} from '@leveris/library-date-picker/utils'

import {
  getMomentFromFormValue as dateRangeGetMomentFromFormValue,
} from '@leveris/library-date-range-picker/utils'

/**
 * Function reads range calendar values from formProps
 *
 * @param {Object} props
 * @param {Object} value
 * @param {string} outputFormat
 * @returns {Array}
 */
export const getMomentFromFormValue = (props, value = {}, outputFormat) => {
  const {
    showSecond,
  } = props

  const [momentFrom, momentTo] = dateRangeGetMomentFromFormValue(props, value, outputFormat)

  if (moment.isMoment(momentTo)) {
    // this is a correction from the getMomentFromFormValue
    // from DateRangePicker which subtracts 1 day
    momentTo.add(1, 'days')
    if (!showSecond) {
      momentTo.subtract(1, 'minutes')
    }
  }

  return [momentFrom, momentTo]
}

/**
 * Adjust time from when the precision is minutes
 * @param {Moment} date
 * @param {bool} showSecond
 * @returns {Moment}
 */
const adjustFrom = (date, showSecond) => date && !showSecond
  ? date.startOf('minute')
  : date

/**
 * Adjust time to when the precision is minutes
 * @param {Moment} date
 * @param {bool} showSecond
 * @returns {Moment}
 */
const adjustTo = (date, showSecond) => (date && !showSecond)
  ? date.add(1, 'minutes').startOf('minute')
  : date

/**
 * Get formatted date from the
 * @param {Object} props
 * @param {Array.<moment>} date
 * @param {string} outputFormat
 * @returns {Object}
 */
export const getFormValueFromMoment = (props, date, outputFormat) => {
  const {
    showSecond,
  } = props

  if (Array.isArray(date)) {
    return {
      from: moment.isMoment(date[0])
        ? formatDate(adjustFrom(date[0], showSecond), outputFormat)
        : date[0],
      upTo: moment.isMoment(date[1])
        ? formatDate(adjustTo(date[1], showSecond), outputFormat)
        : date[1],
    }
  }

  // this is a case when date is not valid so not parsed correctly
  // thus we want to keep the string value and validator should
  // trigger error as it's invalid value
  return date
}

/**
 * Gets from form value from moment adjusted
 * @param {Object} props
 * @param {Moment} date
 * @param {string} outputFormat
 * @returns {string}
 */
export const getRangeFirstFormValueFromMoment = (props, date, outputFormat) => formatDate(
  adjustFrom(date, props.showSecond),
  outputFormat
)

/**
 * Gets upTo form value from moment adjusted
 * @param {Object} props
 * @param {Moment} date
 * @param {string} outputFormat
 * @returns {string}
 */
export const getRangeSecondFormValueFromMoment = (props, date, outputFormat) => formatDate(
  adjustTo(date, props.showSecond),
  outputFormat
)

/**
 * Gets upTo moment value from form value
 * @param {Object} props
 * @param {string} value
 * @param {string} outputFormat
 * @returns {string}
 */
export const getRangeSecondMomentFromFormValue = (props, value, outputFormat) => {
  if (value) {
    const mValue = moment(value, outputFormat, true)

    if (!props.showSecond) {
      mValue.subtract(1, 'minute')
    }

    return mValue
  }

  return value
}
