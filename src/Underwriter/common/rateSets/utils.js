import { getRateType } from '@leveris/library-loan/rateSets'

import { UW_LOAN_PART_PROPS } from '../constants'

/**
 * Obtains loan part rate type
 *
 * @param {Immutable.Map} loanPart
 *
 * @returns {string}
 */
export const getLoanPartRateType = loanPart => {
  const isVariable = loanPart.get(UW_LOAN_PART_PROPS.VARIABLE, false)
  const fixedRatePeriod = loanPart.get(UW_LOAN_PART_PROPS.FIXED_RATE_PERIOD)
  return getRateType(isVariable, fixedRatePeriod)
}

/**
 * Obtains interest rate value
 *
 * @param {Immutable.Map} loanPart
 * @param {Object} rateSets
 * @param {number} ltv
 * @param {string} rateType
 *
 * @returns {number|undefined}
 */
export const getInterestRate = (
  loanPart,
  rateSets,
  ltv,
  rateType = getLoanPartRateType(loanPart)
) => {
  const { calculateRate } = rateSets

  const loanPartType = loanPart.get(UW_LOAN_PART_PROPS.LOAN_PART_TYPE)
  const fixedRatePeriod = loanPart.get(UW_LOAN_PART_PROPS.FIXED_RATE_PERIOD)
  const interestRate = calculateRate(loanPartType, rateType, ltv, fixedRatePeriod)

  return interestRate.get('rateValue')
}

