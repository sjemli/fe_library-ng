import { LIB_LEADER_TYPE } from '@leveris/library-leaders'

import { UW_LOAN_DETAILS_PROPS } from '../../common/constants'

export const UW_LOAN_DETAILS_LEADERS_CONFIG = [
  {
    id: UW_LOAN_DETAILS_PROPS.LOAN_TYPE,
    prop: UW_LOAN_DETAILS_PROPS.LOAN_TYPE,
  },
  {
    id: UW_LOAN_DETAILS_PROPS.TOTAL_LOAN_AMOUNT,
    prop: UW_LOAN_DETAILS_PROPS.TOTAL_LOAN_AMOUNT,
    type: LIB_LEADER_TYPE.CURRENCY,
    formatterParams: [
      ['currencyCode'],
    ],
  },
  {
    id: UW_LOAN_DETAILS_PROPS.TOTAL_AMOUNT_REPAYABLE,
    prop: UW_LOAN_DETAILS_PROPS.TOTAL_AMOUNT_REPAYABLE,
    type: LIB_LEADER_TYPE.CURRENCY,
    formatterParams: [
      ['currencyCode'],
    ],
  },
  {
    id: UW_LOAN_DETAILS_PROPS.INSTALLMENT_AMOUNT,
    prop: UW_LOAN_DETAILS_PROPS.INSTALLMENT_AMOUNT,
    type: LIB_LEADER_TYPE.CURRENCY,
    formatterParams: [
      ['currencyCode'],
    ],
  },
  {
    id: UW_LOAN_DETAILS_PROPS.LTV,
    prop: UW_LOAN_DETAILS_PROPS.LTV,
    type: LIB_LEADER_TYPE.PERCENTAGE,
  },
]
