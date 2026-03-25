import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'

import {
  UW_CREDIT_HISTORY_PROVIDER_PROPS,
  UW_EXPREIAN_FULL_INFO,
  UW_PREVIOUS_SEARCHERS_PROPS,
  UW_CREDIT_ACCOUNT_INFORMATION_SUMMARY_PROPS,
  UW_CREDIT_ACCOUNT_PROPS,
  UW_CREDIT_ACCOUNT_BALANCE_PROPS,
  UW_CREDIT_ACCOUNT_LIMIT_HISTORY,
  UW_RISK_BASED_PRICING_PROPS,
} from './constants'

export const businessNamePropType = ImmutablePropTypes.mapContains({
  name: PropTypes.string,
})

export const partyIdentBusinessPropType = ImmutablePropTypes.mapContains({
  name: PropTypes.string,
  organizationLegalForm: PropTypes.string,
})

export const individualNamePropType = ImmutablePropTypes.mapContains({
  fullName: PropTypes.string,
  firstName: PropTypes.string,
  initials: PropTypes.string,
  inserts: PropTypes.string,
  middleName: PropTypes.string,
  salutation: PropTypes.string,
  surName: PropTypes.string,
  verificationStatus: PropTypes.string,
})

export const partyIdentIndividualPropType = ImmutablePropTypes.mapContains({
  birthCountry: PropTypes.string,
  birthDate: PropTypes.string,
  birthName: PropTypes.string,
  birthNameInsert: PropTypes.string,
  birthPlace: PropTypes.string,
  maritalStatus: PropTypes.string,
  nationality: PropTypes.string,
  residency: PropTypes.string,
  gender: PropTypes.string,
})

export const drawdownPropType = ImmutablePropTypes.mapContains({
  date: PropTypes.string,
  totalLoanAmount: PropTypes.number,
})

export const bankAccountDetailsPropType = ImmutablePropTypes.mapContains({
  drawdowns: ImmutablePropTypes.listOf(ImmutablePropTypes.mapContains({
    accountNumber: PropTypes.string,
    amount: PropTypes.number,
    bankCode: PropTypes.string,
  })),
  constructionDepotInternalAccount: PropTypes.number,
})

export const collateralPropType = ImmutablePropTypes.mapContains({
  city: PropTypes.string,
  countryCode: PropTypes.string,
  name: PropTypes.string,
  propertyStatus: PropTypes.string,
  propertyType: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.number,
})

export const calculationPropType = ImmutablePropTypes.mapContains({
  name: PropTypes.string,
  data: PropTypes.node,
})

export const calculationsPropType = ImmutablePropTypes.listOf(calculationPropType)

export const collateralsPropType = ImmutablePropTypes.listOf(collateralPropType)

export const incomePropType = ImmutablePropTypes.mapContains({
  periodicity: PropTypes.number,
  periodicityUnit: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.number,
})

export const expensesPropType = ImmutablePropTypes.mapContains({
  periodicity: PropTypes.number,
  periodicityUnit: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.number,
})

export const savingsPropType = ImmutablePropTypes.mapContains({
  description: PropTypes.string,
  value: PropTypes.number,
})

export const commitmentsPropType = ImmutablePropTypes.mapContains({
  description: PropTypes.string,
  value: PropTypes.number,
})

export const loanDetailsPropType = ImmutablePropTypes.mapContains({
  instalmentAmount: PropTypes.number,
  loanType: PropTypes.string,
  ltv: PropTypes.number,
  totalAmountRepayable: PropTypes.number,
  totalLoanAmount: PropTypes.number,
  totalCostOfCredit: PropTypes.number,
})

export const loanPartPropType = ImmutablePropTypes.mapContains({
  amount: PropTypes.number,
  fixedRatePeriod: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  firstInstalmentDate: PropTypes.string,
  installmentAmount: PropTypes.number,
  loanPartType: PropTypes.string,
  loanTerm: PropTypes.number,
  maturityDate: PropTypes.string,
  repaymentPeriod: PropTypes.string,
})

export const paymentPropType = ImmutablePropTypes.mapContains({
  repaymentMethod: PropTypes.string,
})

export const applicantFinancialsPropType = ImmutablePropTypes.mapContains({
  incomes: ImmutablePropTypes.listOf(incomePropType),
  expenses: ImmutablePropTypes.listOf(expensesPropType),
  assets: ImmutablePropTypes.listOf(savingsPropType),
  liabilities: ImmutablePropTypes.listOf(commitmentsPropType),
})

export const requestedLoanPropType = ImmutablePropTypes.mapContains({
  bankAccountDetails: bankAccountDetailsPropType,
  drawdown: drawdownPropType,
  loanDetails: loanDetailsPropType,
  loanParts: ImmutablePropTypes.listOf(loanPartPropType),
  payment: paymentPropType,
})

export const applicantProfilePropType = ImmutablePropTypes.mapContains({
  address: PropTypes.string,
  caseId: PropTypes.string,
  email: PropTypes.string,
  id: PropTypes.string,
  idCif: PropTypes.string,
  businessName: businessNamePropType,
  individualName: individualNamePropType,
  legalType: PropTypes.string,
  partyIdentBusiness: partyIdentBusinessPropType,
  partyIdentIndividual: partyIdentIndividualPropType,
  phone: PropTypes.string,
  updatedTime: PropTypes.string,
})

export const documentLoanApplicationPropType = ImmutablePropTypes.mapContains({
  id: PropTypes.string,
  documentGroup: PropTypes.string,
  documentId: PropTypes.string,
  documentType: PropTypes.string,
  files: PropTypes.number,
})

export const documentsLoanApplicationPropType = ImmutablePropTypes.listOf(
  documentLoanApplicationPropType
)

export const loanVersionsPropType = ImmutablePropTypes.mapContains({
  createdDate: PropTypes.string,
  id: PropTypes.string,
  status: PropTypes.string,
  totalLoanAmount: PropTypes.number,
})

export const counterOfferHistoryPropType = ImmutablePropTypes.mapContains({
  counterOfferEnabled: PropTypes.bool,
  versions: ImmutablePropTypes.listOf(loanVersionsPropType),
})

export const experianAccountCredLimitHistoryPropType = ImmutablePropTypes.mapContains({
  [UW_CREDIT_ACCOUNT_LIMIT_HISTORY.CREDIT_LIMIT_DATE]: ImmutablePropTypes.mapContains({
    creditLimitDateMM: PropTypes.string,
    creditLimitDateYY: PropTypes.string,
  }),
  [UW_CREDIT_ACCOUNT_LIMIT_HISTORY.CREDIT_LIMIT_CHANGE]: PropTypes.string,
})

export const experianAccountBalancePropType = ImmutablePropTypes.mapContains({
  [UW_CREDIT_ACCOUNT_BALANCE_PROPS.ACCOUNT_BALANCE]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_BALANCE_PROPS.STATUS]: PropTypes.string,
})

export const experianCreditAccountPropType = ImmutablePropTypes.mapContains({
  [UW_CREDIT_ACCOUNT_PROPS.ACCOUNT_BALANCES]:
    ImmutablePropTypes.listOf(experianAccountBalancePropType),
  [UW_CREDIT_ACCOUNT_PROPS.ACCOUNT_NUMBER]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.BALANCE]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.ACCOUNT_START_DATE]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.CURRENT_STATUS]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.LAST_UPDATED_DATE]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.OUTSTANDING_BALANCE]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.PAYMENT_FREQUENCY]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.REPAYMENT_PERIOD_IN_MONTHS]: PropTypes.number,
  [UW_CREDIT_ACCOUNT_PROPS.SETTLEMENT_DATE]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.SUPPLY_COMPANY_NAME]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.WORST_ACCOUNT_STATUS]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.CREDIT_LIMIT]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.CREDIT_LIMIT_DESCRIPTION]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_PROPS.CRED_LIMIT_HISTORIES]:
    ImmutablePropTypes.listOf(experianAccountCredLimitHistoryPropType),
})

export const experianAccountInformationSummaryPropType = ImmutablePropTypes.mapContains({
  [UW_CREDIT_ACCOUNT_INFORMATION_SUMMARY_PROPS.NUMBER]: PropTypes.number,
  [UW_CREDIT_ACCOUNT_INFORMATION_SUMMARY_PROPS.TOTAL_BALANCE]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_INFORMATION_SUMMARY_PROPS.WORST_CURRENT]: PropTypes.string,
  [UW_CREDIT_ACCOUNT_INFORMATION_SUMMARY_PROPS.WORST_HISTORICAL]: PropTypes.string,
})

export const experianPreviousSearchersPropType = ImmutablePropTypes.mapContains({
  [UW_PREVIOUS_SEARCHERS_PROPS.NUMBER_UP_TO_3_MONTHS]: PropTypes.number,
  [UW_PREVIOUS_SEARCHERS_PROPS.NUM_3_TO_6_MONTHS]: PropTypes.number,
  [UW_PREVIOUS_SEARCHERS_PROPS.NUM_6_TO_12_MONTHS]: PropTypes.number,
  [UW_PREVIOUS_SEARCHERS_PROPS.TOTAL_NUMBER]: PropTypes.number,
})

export const experianFullInfoPropType = ImmutablePropTypes.mapContains({
  [UW_EXPREIAN_FULL_INFO.CREDIT_ACCOUNT_INFORMATION_SUMMARY_WIDGET]:
  experianAccountInformationSummaryPropType,
  [UW_EXPREIAN_FULL_INFO.CREDIT_ACCOUNTS_WIDGETS]:
    ImmutablePropTypes.listOf(experianCreditAccountPropType),
  [UW_EXPREIAN_FULL_INFO.PREVIOUS_SEARCHERS_WIDGET]: experianPreviousSearchersPropType,
  [UW_EXPREIAN_FULL_INFO.CREDIT_SCORE]: PropTypes.number,
})

export const creditHistoryPropType = ImmutablePropTypes.mapContains({
  [UW_CREDIT_HISTORY_PROVIDER_PROPS.PROVIDER]: PropTypes.string,
  [UW_CREDIT_HISTORY_PROVIDER_PROPS.VALID_FROM]: PropTypes.string,
  [UW_CREDIT_HISTORY_PROVIDER_PROPS.EXPERIAN_FULL_INFO]: experianFullInfoPropType,
})

export const riskBasedPricingPropType = ImmutablePropTypes.mapContains({
  [UW_RISK_BASED_PRICING_PROPS.COUNTER_OFFER_ENABLED]: PropTypes.bool,
  [UW_RISK_BASED_PRICING_PROPS.CREDIT_SCORE]: PropTypes.number,
  [UW_RISK_BASED_PRICING_PROPS.LOAN_PARTS]: ImmutablePropTypes.listOf(loanPartPropType),
  [UW_RISK_BASED_PRICING_PROPS.RECOMMENDED_SURCHARGE]: PropTypes.number,
})
