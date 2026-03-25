import { RATE_TYPES } from './constants'

/**
 * Get rate type
 *
 * @param {boolean} isVariable
 * @param {string} fixedRatePeriod
 * @return {string}
 */
export const getRateType = (isVariable, fixedRatePeriod = 0) => {
  if (isVariable) {
    return RATE_TYPES.VARIABLE
  }

  if (fixedRatePeriod > 0) {
    return RATE_TYPES.FIXED_RATE_PERIOD
  }

  return RATE_TYPES.FIXED_FOR_LOAN_DURATION
}
