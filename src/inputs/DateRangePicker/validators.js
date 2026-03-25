import moment from 'moment'

import { DATE_FORMAT } from '@leveris/library-common/constants/general'
import { validateWith } from '@leveris/library-form'
import messages from './messages'

/**
 * Validate if the dates in range are valid dates
 *
 * @param {String} message
 *
 * @returns {Function}
 */
export const areRangeDatesValid = message => {
  return validateWith(
    range => {
      if (typeof range === 'object') {
        const from = moment(range.from, DATE_FORMAT, true)
        const to = moment(range.to, DATE_FORMAT, true)

        if (from.isValid() && to.isValid()) {
          return true
        }
      }
      return false
    },
    [],
    {},
    message || messages.invalidDatesInRange
  )
}

/**
 * Validate if the range end greater or equal to range start
 *
 * @param {String} message
 *
 * @returns {Function}
 */
export const isRangeStartBeforeRangeEnd = message => {
  return validateWith(
    range => {
      if (typeof range === 'object') {
        const from = moment(range.from, DATE_FORMAT, true)
        const to = moment(range.to, DATE_FORMAT, true)

        if (from.isValid() && to.isValid()) {
          return from <= to
        }
      }
      return false
    },
    [],
    {},
    message || messages.rangeStartMustBeBeforeRangeEnd
  )
}
