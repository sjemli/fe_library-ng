import React from 'react'
import { Map } from 'immutable'

import FormattedDate from '@leveris/library-formatted-date'
import {
  isDefined,
  isEmptyString,
} from '@leveris/library-utils/common'

import {
  LIB_AUTH_DETAIL_TYPE,
  LIB_AUTH_VERIFY_STEP_ERROR_CODES,
  LIB_AUTH_PROCESS_ERROR_CODES,
} from '../enums'

import messages from './messages'

/**
   * Checks whether each key within keys has data within data
   * @param {Immutable.list} keys
   * @param {Immutable.Map} data
   * @returns {boolean}
   */
export const hasAllKeysData = (keys, data) => {
  return keys && data && keys.every(key => {
    const dataValue = data.get(key)
    return isDefined(dataValue) && !isEmptyString(dataValue)
  })
}

/**
 *
 * @param {Immutable.Map} data
 * @returns {Immutable.Map}
 */
export const enhanceScenarioData = data => {
  return data && data.reduce((reduct, value, key) => (
    reduct.set(key, Map({
      value,
    }))
  ), Map())
}

/**
 * Filter data which cannot be stored within app state
 * @param {Immutable.Map} data
 * @returns {Immutable.Map}
 */
export const sanitizeData = data => {
  const res = data && data.filter((value, key) => {
    return key !== LIB_AUTH_DETAIL_TYPE.PWD
  })
  return res
}

/**
 * Get message for given error
 * @param {Object} error
 * @returns {Object}
 */
export const getVerifyStepErrorMessage = error => {
  const {
    code,
    data: {
      errorCode,
      hints,
      securityDetailType,
      lockedUpTo,
    } = {},
  } = error || {}

  const message = messages[`auth-${code}-${securityDetailType}-${errorCode}`]
    || messages[`auth-${code}-${errorCode}`]
    || messages[`auth-${code}`]

  if (code === LIB_AUTH_PROCESS_ERROR_CODES.LOCKED_IDENTITY) {
    return [
      message,
      {
        permanentLock: isDefined(lockedUpTo)
          ? 'temporary'
          : 'permanent',
        time: (
          <FormattedDate
            value={lockedUpTo}
            time
          />
        ),
      },
    ]
  }

  if (hints.length > 0 && errorCode === LIB_AUTH_VERIFY_STEP_ERROR_CODES.IDENTITY_LOCKED) {
    return [
      message,
      {
        time: (
          <FormattedDate
            value={hints[0].value}
            time
          />
        ),
      },
    ]
  }

  return [ message ]
}
