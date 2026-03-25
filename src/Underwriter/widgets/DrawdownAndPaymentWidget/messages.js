import { defineMessages } from 'react-intl'

import {
  UW_DRAWDOWN_PROPS,
  UW_BANK_ACCOUNT_DETAILS_PROPS,
  UW_PAYMENT_PROPS,
} from '../../common/constants'

export default defineMessages({
  widgetTitle: {
    id: 'uw.requesteLoanDetails.widget.drawdownAndPayment.widgetTitle',
    description: 'Underwriting application requested loan drawdown and payment widget title',
    defaultMessage: 'Drawdown and payment',
  },
  drawdown: {
    id: 'uw.requesteLoanDetails.widget.drawdownAndPayment.widgetSubtitle.drawdown',
    description: 'Underwriting application requested loan drawdown and payment widget subtitle',
    defaultMessage: 'Drawdown',
  },
  bankAccountDetails: {
    id: 'uw.requesteLoanDetails.widget.drawdownAndPayment.widgetSubtitle.bankAccountDetails',
    description: 'Underwriting application requested loan drawdown and payment widget subtitle',
    defaultMessage: 'Bank account details',
  },
  payment: {
    id: 'uw.requesteLoanDetails.widget.drawdownAndPayment.widgetSubtitle.payment',
    description: 'Underwriting application requested loan drawdown and payment widget subtitle',
    defaultMessage: 'Payment',
  },
  [`leader-${UW_DRAWDOWN_PROPS.DATE}`]: {
    id: 'uw.requesteLoanDetails.widget.drawdownAnPayment.leader.date',
    description: 'Underwriting application requested loan drawdown and payment leader',
    defaultMessage: 'Date',
  },
  [`leader-${UW_DRAWDOWN_PROPS.TOTAL_LOAN_AMOUNT}`]: {
    id: 'uw.requesteLoanDetails.widget.drawdownAnPayment.leader.totalLoanAmount',
    description: 'Underwriting application requested loan drawdown and payment leader',
    defaultMessage: 'Total loan amount',
  },
  [`leader-${UW_DRAWDOWN_PROPS.ACCOUNT_NUMBER}`]: {
    id: 'uw.requesteLoanDetails.widget.drawdownAnPayment.leader.account',
    description: 'Underwriting application requested loan drawdown and payment leader',
    defaultMessage: '{bankCode} {accountNumber}',
  },
  [`leader-${UW_PAYMENT_PROPS.REPAYMENT_METHOD}`]: {
    id: 'uw.requesteLoanDetails.widget.drawdownAnPayment.leader.repaymentMethod',
    description: 'Underwriting application requested loan drawdown and payment leader',
    defaultMessage: 'Repayment method',
  },
  [`leader-${UW_BANK_ACCOUNT_DETAILS_PROPS.CONSTRUCTION_DEPOT_INTERNAL_ACCOUNT}`]: {
    id: 'uw.requesteLoanDetails.widget.drawdownAnPayment.leader.constructionDepotInternalAccount',
    description: 'Underwriting application requested loan drawdown and payment leader',
    defaultMessage: 'Construction depot internal account',
  },
})
