import { callApi } from '@leveris/platform-api'

import {
  LIB_LOAN_RATESETS_GET_REQUEST,
  LIB_LOAN_RATESETS_GET_SUCCESS,
  LIB_LOAN_RATESETS_GET_ERROR,
  LIB_LOAN_RATESETS_RESET,
} from './constants'

const RATE_SET_SCHEME_CODE = 'STANDARD'

/**
 * Retrieve rate sets for loan type
 *
 * @param  {Object} loanType
 * @param  {Object} endpoint
 * @return {function}
 */
export const getRateSets = (loanType, endpoint) => {
  return callApi({
    endpoint,
    actions: {
      request: LIB_LOAN_RATESETS_GET_REQUEST,
      success: LIB_LOAN_RATESETS_GET_SUCCESS,
      error: LIB_LOAN_RATESETS_GET_ERROR,
    },
    body: {
      loanTypeCode: loanType,
      rateSetSchemeCode: RATE_SET_SCHEME_CODE,
    },
  }, {
    loanType,
  })
}

/**
 * Reset rate sets
 * @param {string} loanType
 * @return {Object}
 */
export const resetRateSets = loanType => ({
  type: LIB_LOAN_RATESETS_RESET,
  loanType,
})

/**
 * Reload rate sets
 * @param {Object} loanType
 * @param {Object} endpoint
 * @returns {function}
 */
export const reloadRateSets = (loanType, endpoint) => ([
  resetRateSets(loanType),
  getRateSets(loanType, endpoint),
])
