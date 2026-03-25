/* eslint-disable react/display-name */
import React from 'react'

import { isDefined } from '@leveris/library-utils/common'
import { useRateSets } from '@leveris/library-loan/rateSets'

import { UW_CURRENCY, UW_APPLICATION_PROPS } from '../constants'

/**
 * Rate sets HOC
 *
 * @param {Array} pathToData
 * @param {Object} endpoint
 *
 * @returns {React.Node}
 */
export default (
  pathToData = [UW_APPLICATION_PROPS.LOAN_TYPE],
  endpoint,
) => Component =>
  ({
    data,
    keepRateSets,
    currencyCode = UW_CURRENCY,
    ...props
  }) => {
    const loanType = data.getIn(pathToData)

    if (!isDefined(endpoint)) {
      return (
        <Component
          data={data}
          {...props}
        />
      )
    }

    const {
      rateSets,
    } = useRateSets(loanType, currencyCode, endpoint, keepRateSets)

    return (
      <Component
        data={data}
        rateSets={rateSets}
        {...props}
      />
    )
  }
