import moment from 'moment'

import { SEPARATOR } from './constants'

/**
  * This should return the output value which is stored in the form
  * @param {Moment} mTime
  * @param {string} outputFormat
  * @returns {string}
  */
export const getFormValueFromMoment = (mTime, outputFormat) => {
  return moment.isMoment(mTime)
    ? mTime.format(outputFormat)
    : undefined
}

/**
 * Adjust value if needed
 * @param {string} value
 * @param {string} outputMomentFormat
 * @returns {Object|undefined}
 */
export const getMomentFromFormValue = (value, outputMomentFormat) => {
  const mValue = moment(value, outputMomentFormat)

  if (!mValue.isValid()) {
    return undefined
  }

  return mValue
}

/**
 * Decides if time string correct
 * @param {string} time
 * @returns {boolean}
 */
export const isTimeStringCorrect = time => {
  const regexString = [
    '[0-2]',
    time[0] === '2'
      ? '[0-3]'
      : '\\d',
    SEPARATOR,
    '[0-5]',
    '\\d',
    SEPARATOR,
    '[0-5]',
    '\\d',
  ]
    .slice(0, time.length)
    .join('')
  const regex = new RegExp(`^${regexString}$`)

  return regex.test(time)
}

