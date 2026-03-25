/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Map, List } from 'immutable'

import { isDefined } from '@leveris/library-utils/common'

import {
  RATE_TYPES,
  RATESET_PROPS,
  RATE_SET_DIMENSIONS,
  DEFAULT_DIMENSIONS,
  LIMIT_TYPES,
} from './constants'
import mapStateToProps from './selectors'
import { getRateSets, resetRateSets } from './actions'

export const findLimits = {
  [LIMIT_TYPES.GREATER]: (limits, dimension) =>
    limits.findLast(limit => parseFloat(dimension) > limit),
  [LIMIT_TYPES.GREATER_OR_EQUAL]: (limits, dimension) =>
    limits.findLast(limit => parseFloat(dimension) >= limit),
  [LIMIT_TYPES.LESS]: (limits, dimension) =>
    limits.find(limit => parseFloat(dimension) < limit),
  [LIMIT_TYPES.LESS_OR_EQUAL]: (limits, dimension) =>
    limits.find(limit => parseFloat(dimension) <= limit),
}

/**
 * Is rate correct
 * @param {Immutable.map} dimensionLimit
 * @param {Object} dimensions
 * @return {Object}
 */
const getValidLimit = (dimensionLimit, dimensions) => {
  const dimensionType = dimensionLimit.get(RATESET_PROPS.DIMENSION_TYPE)
  const limitType = dimensionLimit.get(RATESET_PROPS.LIMIT_TYPE)
  const limits = dimensionLimit.get(RATESET_PROPS.LIMITS)

  return findLimits[limitType](limits, dimensions[dimensionType])
}

/**
 * Get dimensions
 *
 * @param {Immutable.map} loanRateSets
 * @param {string} loanPartType
 * @param {string} rateType
 * @param {string} currency
 *
 * @returns {Immutable.List}
 */
const getDimensionsList = (loanRateSets, loanPartType, rateType, currency) => {
  const rateSet = getRateTypeRateSet(loanRateSets, loanPartType, rateType, currency)
  return rateSet.get(RATESET_PROPS.DIMENSIONS, List())
}

/**
 * Get valid limits
 *
 * @param {Immutable.Map} loanRateSets
 * @param {string} loanPartType
 * @param {string} rateType
 * @param {string} ltv
 * @param {string} currency
 * @param {string} fixedRatePeriod
 * @returns {Immutable.List}
 */
const getValidLimits =
  (loanRateSets, loanPartType, rateType, ltv, currency, fixedRatePeriod = 0) => {
    const rateSet = getRateTypeRateSet(loanRateSets, loanPartType, rateType, currency)
    const dimensions = rateSet.get(RATESET_PROPS.DIMENSIONS, List())

    const maxFrp = dimensions
      .find(
        dimension =>
          dimension.get(RATESET_PROPS.DIMENSION_TYPE) === RATE_SET_DIMENSIONS.FIXED_PERIOD,
        undefined,
        Map(),
      )
      .get(RATESET_PROPS.LIMITS, List())
      .max() || 0

    const mappedDimensions = {
      [RATE_SET_DIMENSIONS.LTV]: ltv,
      [RATE_SET_DIMENSIONS.OUTSTANDING_DEBT]:
        DEFAULT_DIMENSIONS[RATE_SET_DIMENSIONS.OUTSTANDING_DEBT],
      [RATE_SET_DIMENSIONS.FIXED_PERIOD]: fixedRatePeriod > maxFrp
        ? maxFrp
        : fixedRatePeriod,
    }

    return dimensions.map(dimension => Map({
      dimensionType: dimension.get(RATESET_PROPS.DIMENSION_TYPE),
      value: getValidLimit(dimension, mappedDimensions),
    }))
  }

/**
 * Get loan part rate sets
 *
 * @param {String} partTypeCode
 * @param {Immutable.List} rateSets
 * @returns {Immutable.Map}
 */
export const getLoanPartRateSets = (partTypeCode, rateSets = Map()) => rateSets.find(
  rateSets => rateSets.get(RATESET_PROPS.LOAN_PART_TYPE_CODE) === partTypeCode,
  undefined,
  Map(),
)

/**
 * Get supported rate types from the interest rate set
 *
 * @param {String} loanPartType
 * @param {Immutable.Map} rateSets
 * @returns {Array.<string>}
 */
export const getLoanPartRateTypes = (loanPartType, rateSets = Map()) => {
  const rateTypes = []

  const loanPartRateSets = getLoanPartRateSets(loanPartType, rateSets)

  if (loanPartRateSets.has(RATESET_PROPS.FIXED_RATE_SET)) {
    rateTypes.push(RATE_TYPES.FIXED_FOR_LOAN_DURATION)
  }
  if (loanPartRateSets.has(RATESET_PROPS.VARIABLE_RATE_SET)) {
    rateTypes.push(RATE_TYPES.VARIABLE)
  }
  if (loanPartRateSets.has(RATESET_PROPS.INTEREST_RATE_SET)) {
    rateTypes.push(RATE_TYPES.FIXED_RATE_PERIOD)
  }

  return rateTypes
}

/**
 * Find rateset for given loan part and rate type
 *
 * @param {Immutable.Map} loanRateSet
 * @param {string} loanPartType
 * @param {string} rateType
 * @param {string} currency
 *
 * @returns {Immutable.Map}
 */
export const getRateTypeRateSet = (loanRateSet, loanPartType, rateType, currency) => {
  const loanPartRateSet = getLoanPartRateSets(loanPartType, loanRateSet)

  return loanPartRateSet
    .getIn([rateType, RATESET_PROPS.RATESET_DETAILS], List())
    .find(
      rateSetDetails => rateSetDetails.get(RATESET_PROPS.CURRENCY) === currency,
      undefined,
      Map(),
    )
}

/**
 * Calculate rate for given loan parameters
 *
 * @param {Immutable.Map} loanRateSets
 * @param {string} loanPartType
 * @param {string} rateType
 * @param {string} currency
 * @param {string} ltv
 * @param {string} fixedRatePeriod
 *
 * @returns {string}
 */
export const getRate = (loanRateSets, loanPartType, rateType, currency, ltv, fixedRatePeriod) => {
  const rateSet = getRateTypeRateSet(loanRateSets, loanPartType, rateType, currency)
  const dimensions = rateSet.get(RATESET_PROPS.DIMENSIONS, List())

  const rates = rateSet
    .get(RATESET_PROPS.RATES, List())
    .map(rate => rate.update(RATESET_PROPS.DIMENSION_LIMITS, (limits = List()) => {
      return limits && limits.map(limit => {
        const foundDimension = dimensions
          .find(dimension => dimension.get(RATESET_PROPS.ORDER) === limit.get(RATESET_PROPS.ORDER))
        return limit.mergeDeep(foundDimension)
      })
    }))

  const validLimits =
    getValidLimits(loanRateSets, loanPartType, rateType, ltv, currency, fixedRatePeriod)

  const rate = rates.find(rate =>
    validLimits.every(validLimit =>
      rate.get('dimensionLimits', List()).find(
        dimensionLimit => dimensionLimit.get('dimensionType') === validLimit.get('dimensionType'),
        undefined,
        Map()
      ).get('value') === validLimit.get('value')
    )
  )

  const rateInfo = Map()
    .set('dimensions', dimensions)
    .set('rates', rates)
    .set('validLimits', validLimits)

  return isDefined(rate)
    ? rateInfo.merge(rate)
    : Map()
}

/**
 * Use rate sets hook
 *
 * @param {string} loanType
 * @param {string} currency
 * @param {Object} getEndpoint
 * @param {boolean} keepState
 * @returns {Array}
 */
export const useRateSets = (loanType, currency, getEndpoint, keepState = false) => {
  const dispatch = useDispatch()
  const {
    rateSets,
    apiState,
  } = useSelector(mapStateToProps)

  useEffect(() => {
    if (!rateSets.has(loanType)) {
      dispatch(getRateSets(loanType, getEndpoint))
    }
    return function cleanup() {
      if (!keepState) {
        dispatch(resetRateSets(loanType))
      }
    }
  }, [])

  const loanRateSet = rateSets.get(loanType, Map())

  const getRateTypes = useCallback(
    loanPartType => getLoanPartRateTypes(loanPartType, loanRateSet),
    [loanRateSet]
  )
  const calculateRate = useCallback(
    (loanPartType, rateType, ltv, fixedRatePeriod) =>
      getRate(loanRateSet, loanPartType, rateType, currency, ltv, fixedRatePeriod),
    [loanRateSet, currency]
  )
  const getDimensions = useCallback(
    (loanPartType, rateType) => getDimensionsList(loanRateSet, loanPartType, rateType, currency),
    [loanRateSet, currency],
  )

  return {
    rateSets: {
      apiState,
      getRateTypes,
      calculateRate,
      getDimensions,
    },
  }
}
