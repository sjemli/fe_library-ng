import { trim as commonTrim } from './common'

/**
 * Create mask props for IBAN format
 *
 * @param  {boolean} [guide=false]
 * @param  {boolean} [unMask=true]
 * @return {Object}
 */
export const createIbanMask = (guide = false, unMask = true) => {
  return {
    guide,
    unMask: unMask ? value => { return value.replace(/\s/g, '') } : undefined,
    mask: rawValue => {
      const replaced = rawValue.replace(/\s/g, '').replace(/([a-zA-Z0-9]{4})(\s*)/g, '$1 ')
      const formattedIban = replaced.trim().split('')
      const formattedIbanPattern = formattedIban.map(item => {
        return item === ' ' ? ' ' : /[a-zA-Z0-9]/
      })

      return formattedIbanPattern
    },
  }
}

/**
 * Create mask for time HH:MM or HH:MM:SS format
 *
 * @param {boolean} guide
 * @param {boolean} withSeconds
 * @return {Object}
 */
export const createTimeMask = (guide = false, withSeconds = false) => {
  return {
    guide,
    mask: (value = '') => {

      const separator = ':'

      const hoursPattern = [
        /[0-2]/,
        value[0] === '2'
          ? /[0-3]/
          : /\d/,
      ]

      const minutesPattern = [
        /[0-5]/,
        /\d/,
      ]

      const secondsPattern = [
        /[0-5]/,
        /\d/,
      ]

      return [
        ...hoursPattern,
        separator,
        ...minutesPattern,
        ...(withSeconds
          ? [
            separator,
            ...secondsPattern,
          ]
          : []
        ),
      ]
    },
  }
}

/**
 * Trims the string value.
 * GOTCHAS:
 * - this trims on change, that means it's not appropriate for use
 *   with inputs that should allow spaces even in the middle of its value
 *
 * @param {string|undefined} value
 *
 * @return {Object}
 */
export const trim = value => {
  if (typeof value === 'string') {
    value = commonTrim(value)
  }

  return {
    actualValue: value,
    displayValue: value,
    caretPosition: undefined,
  }
}
