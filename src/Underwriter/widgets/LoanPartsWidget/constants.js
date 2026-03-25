import React from 'react'

import FormattedMessage from '@leveris/library-formatted-message'
import FormattedCurrency from '@leveris/library-formatted-currency'
import { GeneratedTable } from '@leveris/library-table'
import commonMessages from '@leveris/library-common/messages/common'
import { showOrEmpty } from '@leveris/library-utils/components'

import { UW_LOAN_PART_PROPS } from '../../common/constants'
import messages from './messages'

export const UW_LOAN_PART_COLUMNS = [
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.LOAN_PART_TYPE}`],
    name: UW_LOAN_PART_PROPS.LOAN_PART_TYPE,
    prop: UW_LOAN_PART_PROPS.LOAN_PART_TYPE,
    width: GeneratedTable.COLUMN_WIDTH.XL,
  },
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.FIRST_INSTALLMENT_DATE}`],
    name: UW_LOAN_PART_PROPS.FIRST_INSTALLMENT_DATE,
    prop: UW_LOAN_PART_PROPS.FIRST_INSTALLMENT_DATE,
    type: GeneratedTable.COLUMN_TYPES.DATE,
  },
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.AMOUNT}`],
    name: UW_LOAN_PART_PROPS.AMOUNT,
    prop: UW_LOAN_PART_PROPS.AMOUNT,
    type: GeneratedTable.COLUMN_TYPES.CURRENCY,
    typeFormatterParams: [
      ['currencyCode'],
      [FormattedCurrency.SIZE_MODIFIERS.S],
      false,
    ],
    align: GeneratedTable.ALIGN.LEFT,
  },
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.RATE}`],
    name: UW_LOAN_PART_PROPS.RATE,
    prop: UW_LOAN_PART_PROPS.RATE,
    width: GeneratedTable.COLUMN_WIDTH.M,
    formatter: value => showOrEmpty(
      value,
      <FormattedMessage {...messages[`rateType-${value}`]} />
    ),
  },
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.FIXED_RATE_PERIOD}`],
    name: UW_LOAN_PART_PROPS.FIXED_RATE_PERIOD,
    prop: UW_LOAN_PART_PROPS.FIXED_RATE_PERIOD,
    align: GeneratedTable.ALIGN.RIGHT,
    formatter: value => showOrEmpty(
      value,
      <FormattedMessage {...commonMessages.monthsValue} values={{ value }} />
    ),
  },
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.INTEREST_RATE}`],
    name: UW_LOAN_PART_PROPS.INTEREST_RATE,
    prop: UW_LOAN_PART_PROPS.INTEREST_RATE,
    align: GeneratedTable.ALIGN.RIGHT,
    type: GeneratedTable.COLUMN_TYPES.PERCENTAGE,
  },
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.SURCHARGE}`],
    name: UW_LOAN_PART_PROPS.SURCHARGE,
    prop: UW_LOAN_PART_PROPS.SURCHARGE,
    align: GeneratedTable.ALIGN.RIGHT,
    type: GeneratedTable.COLUMN_TYPES.PERCENTAGE,
  },
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.REPAYMENT_PERIOD}`],
    name: UW_LOAN_PART_PROPS.REPAYMENT_PERIOD,
    prop: UW_LOAN_PART_PROPS.REPAYMENT_PERIOD,
    align: GeneratedTable.ALIGN.RIGHT,
  },
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.LOAN_TERM}`],
    name: UW_LOAN_PART_PROPS.LOAN_TERM,
    prop: UW_LOAN_PART_PROPS.LOAN_TERM,
    align: GeneratedTable.ALIGN.RIGHT,
  },
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.INSTALLMENT_AMOUNT}`],
    name: UW_LOAN_PART_PROPS.INSTALLMENT_AMOUNT,
    prop: UW_LOAN_PART_PROPS.INSTALLMENT_AMOUNT,
    type: GeneratedTable.COLUMN_TYPES.CURRENCY,
    typeFormatterParams: [
      ['currencyCode'],
      [ FormattedCurrency.SIZE_MODIFIERS.S ],
      false,
    ],
  },
  {
    headerMessage: messages[`header-${UW_LOAN_PART_PROPS.MATURITY_DATE}`],
    name: UW_LOAN_PART_PROPS.MATURITY_DATE,
    prop: UW_LOAN_PART_PROPS.MATURITY_DATE,
    type: GeneratedTable.COLUMN_TYPES.DATE,
  },
]
