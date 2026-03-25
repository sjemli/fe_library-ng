import moment from 'moment'

import { momentNow } from '@leveris/library-utils/time'

import {
  SERVER_DATE_TIME_PARSE_FORMATS,
} from '@leveris/library-common/constants/general'

/**
 * Get form value from date
 * @param {Object} props
 * @param {Moment} date
 * @param {string} outputFormat
 * @returns {string}
 */
export const getFormValueFromMoment = (props, date, outputFormat) => {
  const {
    showSecond,
  } = props

  if (!moment.isMoment(date)) {
    return undefined
  }

  if (!showSecond) {
    date.startOf('minute')
  }

  return date.format(outputFormat)
}

/**
 * Adjust value if needed
 * @param {Object} props
 * @param {string} value
 * @returns {?Moment}
 */
export const getMomentFromFormValue = (props, value) => {
  const {
    endOfDay,
  } = props

  const mValue = moment(value, SERVER_DATE_TIME_PARSE_FORMATS, true)

  if (!mValue.isValid()) {
    return undefined
  }

  return endOfDay === false || mValue.isSame(momentNow())
    ? mValue
    : mValue.subtract(1, 'days')
}
