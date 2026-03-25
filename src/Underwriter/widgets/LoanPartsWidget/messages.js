import { defineMessages } from 'react-intl'

import { RATE_TYPES } from '@leveris/library-loan/rateSets'
import { UW_LOAN_PART_PROPS } from '../../common/constants'

export default defineMessages({
  widgetTitle: {
    id: 'uw.requesteLoanDetails.widget.loanParts.widgetTitle',
    description: 'Underwriting application requested loan parts widget title',
    defaultMessage: 'Loan parts',
  },
  [`rateType-${RATE_TYPES.FIXED_FOR_LOAN_DURATION}`]: {
    id: 'uw.rateSets.rateType.fixedForLoanDuration',
    description: 'Underwriting application loan versions rate type label',
    defaultMessage: 'Fixed for loan duration',
  },
  [`rateType-${RATE_TYPES.FIXED_RATE_PERIOD}`]: {
    id: 'uw.rateSets.rateType.fixedRatePeriod',
    description: 'Underwriting application loan versions rate type label',
    defaultMessage: 'Fixed rate period',
  },
  [`rateType-${RATE_TYPES.VARIABLE}`]: {
    id: 'uw.rateSets.rateType.variable',
    description: 'Underwriting application loan versions rate type label',
    defaultMessage: 'Variable',
  },
  [`header-${UW_LOAN_PART_PROPS.AMOUNT}`]: {
    id: 'uw.application.loanParts.tableHeader.amount',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'Amount',
  },
  [`header-${UW_LOAN_PART_PROPS.LOAN_PART_TYPE}`]: {
    id: 'uw.application.loanParts.tableHeader.loanPartType',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'Loan part type',
  },
  [`header-${UW_LOAN_PART_PROPS.FIRST_INSTALLMENT_DATE}`]: {
    id: 'uw.application.loanParts.tableHeader.firstInstallmentDate',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'First installment date',
  },
  [`header-${UW_LOAN_PART_PROPS.FIXED_RATE_PERIOD}`]: {
    id: 'uw.application.loanParts.tableHeader.fixedRatePeriod',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'Fixed rate period',
  },
  [`header-${UW_LOAN_PART_PROPS.MATURITY_DATE}`]: {
    id: 'uw.application.loanParts.tableHeader.maturityDate',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'Maturity date',
  },
  [`header-${UW_LOAN_PART_PROPS.REPAYMENT_PERIOD}`]: {
    id: 'uw.application.loanParts.tableHeader.repaymentPeriod',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'Repayment frequency',
  },
  [`header-${UW_LOAN_PART_PROPS.LOAN_TERM}`]: {
    id: 'uw.application.loanParts.tableHeader.loanTerm',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'Loan term',
  },
  [`header-${UW_LOAN_PART_PROPS.INSTALLMENT_AMOUNT}`]: {
    id: 'uw.application.loanParts.tableHeader.installmentAmount',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'Installment amount',
  },
  [`header-${UW_LOAN_PART_PROPS.RATE}`]: {
    id: 'uw.application.loanParts.tableHeader.rate',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'Rate',
  },
  [`header-${UW_LOAN_PART_PROPS.INTEREST_RATE}`]: {
    id: 'uw.application.loanParts.tableHeader.interestRate',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'Interest rate',
  },
  [`header-${UW_LOAN_PART_PROPS.SURCHARGE}`]: {
    id: 'uw.application.loanParts.tableHeader.surcharge',
    description: 'Underwriting application loan parts table header label',
    defaultMessage: 'Surcharge',
  },
})
