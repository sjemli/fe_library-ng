import moment from 'moment'

import { momentNow } from '@leveris/library-utils/time'
import {
  isAfterDate,
  isBeforeDate,
  isTodayOrAfter,
  isUpToToday,
} from '@leveris/library-utils/validations'

/**
 * Calendar disable date before today
 * @example date < now
 * @example Use
 * calendarProps={{
 *   disabledDate: disableDateBeforeToday,
 * }}
 * @param {moment} date
 * @return {boolean}
 */
export const disableDateBeforeToday = date => {
  if (moment.isMoment(date) === false) {
    return false
  }

  return isBeforeDate(date, momentNow())
}

/**
 * Calendar disable date today or before today
 * @example date <= now
 * @example Use
 * calendarProps={{
 *   disabledDate: disableDateTodayOrBefore,
 * }}
 * @param {moment} date
 * @return {boolean}
 */
export const disableDateTodayOrBefore = date => {
  if (moment.isMoment(date) === false) {
    return false
  }

  return isUpToToday(date)
}

/**
 * Calendar disable date after today
 * @example date > now
 * @example Use
 * calendarProps={{
 *   disabledDate: disableDateAfterToday,
 * }}
 * @param {moment} date
 * @return {boolean}
 */
export const disableDateAfterToday = date => {
  if (moment.isMoment(date) === false) {
    return false
  }

  return isAfterDate(date, momentNow())
}

/**
 * Calendar disable date today or after today
 * @example date >= now
 * @example Use
 * calendarProps={{
 *   disabledDate: disableDateTodayOrAfter,
 * }}
 * @param {moment} date
 * @return {boolean}
 */
export const disableDateTodayOrAfter = date => {
  if (moment.isMoment(date) === false) {
    return false
  }

  return isTodayOrAfter(date, momentNow())
}

/**
 * Format date
 * @param {date|string|Object} date
 * @param {string|function} format
 * @returns {string}
 */
export const formatDate = (date, format) => {
  const mDate = moment.isMoment(date)
    ? date
    : moment(date)

  // This is because of https://github.com/moment/moment/issues/3019
  if (format === moment.ISO_8601) {
    return mDate.toISOString()
  }

  if (typeof format === 'string') {
    return mDate.format(format)
  }

  return mDate.format()
}

/**
  * This should return the output value which is stored in the form
  * @param {Object} props
  * @param {Moment} date
  * @param {string} outputFormat
  * @returns {string}
  */
export const getFormValueFromMoment = (props, date, outputFormat) => {
  const { endOfDay } = props

  return formatDate(
    endOfDay
      ? date.add(1, 'days').startOf('day')
      : date,
    outputFormat
  )
}

/**
 * Get value from the input's value and propage to calendar
 * @param {string} elementValue
 * @param {string} momentFormat - display moment format (input moment format)
 * @returns {Moment?}
 */
export const getDateValueOnChange = (elementValue, momentFormat) => {
  const mValue = moment(elementValue, momentFormat, true)
  /*
  * Moment JS treats A or P as valid meridiem, but when formatted as output
  * it returns whole AM or PM. We have to test if input value equals formatted
  * value otherwise user could not backspace from behind AP/PM.
  */
  if (mValue.isValid() && elementValue === formatDate(mValue, momentFormat)) {
    return mValue
  }

  return
}

/**
 * Function prepares value to render in calendar input control
 *
 * @param {Object} props
 * @param {string} value
 * @param {string} outputMomentFormat
 * @param {string} displayMomentFormat
 * @returns {string}
 */
export const getFormattedInputValue = (props, value, outputMomentFormat, displayMomentFormat) => {
  if (!value) {
    return ''
  }

  const {
    getMomentFromFormValue,
  } = props

  const mOutputValue = getMomentFromFormValue(props, value, outputMomentFormat)

  if (mOutputValue && mOutputValue.isValid()) {
    return formatDate(mOutputValue, displayMomentFormat)
  }

  return value
}

/**
 * Adjust value if needed
 * @param {Object} props
 * @param {string} value
 * @param {string} outputMomentFormat
 * @returns {?Moment}
 */
export const getMomentFromFormValue = (props, value, outputMomentFormat) => {
  const {
    endOfDay,
  } = props

  const mValue = moment(value, outputMomentFormat, true)

  if (!mValue.isValid()) {
    return undefined
  }

  return endOfDay === false || mValue.isSame(momentNow())
    ? mValue
    : mValue.subtract(1, 'days')
}

