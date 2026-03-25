import React from 'react'
import { Map } from 'immutable'

import FormattedMessage from '@leveris/library-formatted-message'
import { LIB_LEADER_TYPE } from '@leveris/library-leaders'

import {
  UW_DRAWDOWN_PROPS,
  UW_BANK_ACCOUNT_DETAILS_PROPS,
  UW_PAYMENT_PROPS,
} from './constants'

export const UW_DRAWDOWN_DATE_LEADERS_CONFIG = [
  {
    id: UW_DRAWDOWN_PROPS.DATE,
    prop: UW_DRAWDOWN_PROPS.DATE,
    type: LIB_LEADER_TYPE.DATE,
  },
]

export const UW_DRAWDOWN_LEADERS_CONFIG = [
  ...UW_DRAWDOWN_DATE_LEADERS_CONFIG,
  {
    id: UW_DRAWDOWN_PROPS.TOTAL_LOAN_AMOUNT,
    prop: UW_DRAWDOWN_PROPS.TOTAL_LOAN_AMOUNT,
    type: LIB_LEADER_TYPE.CURRENCY,
    formatterParams: [
      ['currencyCode'],
    ],
  },
]

export const UW_BANK_ACCOUNT_DETAILS_CONFIG = [
  {
    id: UW_BANK_ACCOUNT_DETAILS_PROPS.CONSTRUCTION_DEPOT_INTERNAL_ACCOUNT,
    prop: UW_BANK_ACCOUNT_DETAILS_PROPS.CONSTRUCTION_DEPOT_INTERNAL_ACCOUNT,
    type: LIB_LEADER_TYPE.CURRENCY,
    formatterParams: [
      ['currencyCode'],
    ],
    hideEmpty: true,
  },
]

export const UW_PAYMENT_LEADERS_CONFIG = [
  {
    id: UW_PAYMENT_PROPS.REPAYMENT_METHOD,
    prop: UW_PAYMENT_PROPS.REPAYMENT_METHOD,
  },
]

/**
 * Retrieves account details leaders config
 *
 * @param {Immutable.List} drawdowns
 * @param {Object} message
 *
 * @returns {Immutable.List}
 */
export const getAccountDetailsLeadersConfig = (drawdowns, message) =>
  drawdowns.map((drawdown = Map()) => {
    const bankCode = drawdown.getIn(
      ['account', UW_DRAWDOWN_PROPS.BANK_CODE],
      drawdown.get(UW_DRAWDOWN_PROPS.BANK_CODE)
    )
    const accountNumber = drawdown.getIn(
      ['account', UW_DRAWDOWN_PROPS.ACCOUNT_NUMBER],
      drawdown.get(UW_DRAWDOWN_PROPS.ACCOUNT_NUMBER)
    )
    return {
      id: `${bankCode} ${accountNumber}`,
      prop: `${bankCode} ${accountNumber}`,
      label: (
        <FormattedMessage
          {...message}
          values={{
            bankCode,
            accountNumber,
          }}
        />
      ),
      type: LIB_LEADER_TYPE.CURRENCY,
      formatterParams: [
        ['currencyCode'],
      ],
    }
  })
