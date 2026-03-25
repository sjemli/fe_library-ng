import { defineMessages } from 'react-intl'

import { UW_LOAN_DETAILS_PROPS } from '../../common/constants'

export default defineMessages({
  widgetTitle: {
    id: 'uw.requesteLoanDetails.widget.loanDetails.widgetTitle',
    description: 'Underwriting application requested loan details widget title',
    defaultMessage: 'Loan details',
  },
  [`leader-${UW_LOAN_DETAILS_PROPS.LOAN_TYPE}`]: {
    id: 'uw.requesteLoanDetails.widget.loanDetails.leader.loanType',
    description: 'Underwriting application requested loan provider leader',
    defaultMessage: 'Loan type',
  },
  [`leader-${UW_LOAN_DETAILS_PROPS.TOTAL_LOAN_AMOUNT}`]: {
    id: 'uw.requesteLoanDetails.widget.loanDetails.leader.totalLoanAmount',
    description: 'Underwriting application requested loan provider leader',
    defaultMessage: 'Total loan amount',
  },
  [`leader-${UW_LOAN_DETAILS_PROPS.TOTAL_AMOUNT_REPAYABLE}`]: {
    id: 'uw.requesteLoanDetails.widget.loanDetails.leader.totalAmountRepayable',
    description: 'Underwriting application requested loan provider leader',
    defaultMessage: 'Total amount repayable',
  },
  [`leader-${UW_LOAN_DETAILS_PROPS.INSTALLMENT_AMOUNT}`]: {
    id: 'uw.requesteLoanDetails.widget.loanDetails.leader.installmentAmount',
    description: 'Underwriting application requested loan provider leader',
    defaultMessage: 'Installment amount',
  },
  [`leader-${UW_LOAN_DETAILS_PROPS.LTV}`]: {
    id: 'uw.requesteLoanDetails.widget.loanDetails.leader.ltv',
    description: 'Underwriting application requested loan provider leader',
    defaultMessage: 'LTV',
  },
})
