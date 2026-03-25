export const UW_GET_CREDIT_HISTORY_REQUEST = 'UW_GET_CREDIT_HISTORY_REQUEST'
export const UW_GET_CREDIT_HISTORY_SUCCESS = 'UW_GET_CREDIT_HISTORY_SUCCESS'
export const UW_GET_CREDIT_HISTORY_ERROR = 'UW_GET_CREDIT_HISTORY_ERROR'
export const UW_CREDIT_HISTORY_RESET = 'UW_CREDIT_HISTORY_RESET'

export const UW_UPDATE_CREDIT_HISTORY_CONFIRMATION_MODAL =
  'UW_UPDATE_CREDIT_HISTORY_CONFIRMATION_MODAL'

export const UW_PROVIDER_PROPS = {
  PROVIDER_NAME: 'name',
  CHECKLIST: 'checkList',
  DATA: 'data',
}

export const UW_APPLICANT_PROFILE_PROVIDER_PROPS = {
  ID: 'id',
  ID_CIF: 'idCif',
  ADDRESS: 'address',
  CASE_ID: 'caseId',
  EMAIL: 'email',
  BUSINESS_NAME: 'businessName',
  INDIVIDUAL_NAME: 'individualName',
  LEGAL_TYPE: 'legalType',
  PARTY_IDENT_INDIVIDUAL: 'partyIdentIndividual',
  PARTY_IDENT_BUSINESS: 'partyIdentBusiness',
  PHONE: 'phone',
  UPDATED_TIME: 'updatedTime',
}

export const UW_COLLATERAL_PROFILE_PROVIDER_PROPS = {
  COLLATERALS: 'collaterals',
  NAME: 'name',
  TYPE: 'type',
  VALUE: 'value',
  DESCRIPTION: 'description',
}

export const UW_PROPERTY_COLLATERAL_PROPS = {
  PROPERTY_TYPE: 'propertyType',
  PROPERTY_STATUS: 'propertyStatus',
  COUNTRY: 'countryCode',
  CITY: 'city',
}

export const UW_POLICY_COLLATERAL_PROPS = {
  POLICY_TYPE: 'policyType',
  POLICY_NUMBER: 'policyNumber',
  EXPIRY_DATE: 'expiryDate',
  TERM: 'termInMonths',
  INSURANCE_COMPANY: 'insuranceCompanyCode',
  PREMIUM_AMMOUNT: 'premium',
}

export const UW_COLLATERAL_TYPE = {
  PROPERTY: 'PROPERTY',
  POLICY: 'POLICY',
}

export const UW_APPLICANT_BUSINESS_NAME_PROPS = {
  NAME: 'name',
}

export const UW_APPLICANT_INDIVIDUAL_NAME_PROPS = {
  FULL_NAME: 'fullName',
  FIRST_NAME: 'firstName',
  INITIALS: 'initials',
  INSERTS: 'inserts',
  MIDDLE_NAME: 'middleName',
  SALUTATION: 'salutation',
  SURNAME: 'surName',
  VERIFICATION_STATUS: 'verificationStatus',
}

export const UW_APPLICANT_PARTY_INDIVIDUAL_PROPS = {
  BIRTH_COUNTRY: 'birthCountry',
  BIRTH_DATE: 'birthDate',
  BIRTH_NAME: 'birthName',
  BIRTH_NAME_INSERT: 'birthNameInsert',
  BIRTH_PLACE: 'birthPlace',
  MARITAL_STATUS: 'maritalStatus',
  NATIONALITY: 'nationality',
  RESIDENCY: 'residency',
  GENDER: 'gender',
}

export const UW_APPLICANT_PARTY_BUSINESS_PROPS = {
  NAME: 'name',
  ORGANIZATION_LEGAL_FORM: 'organizationLegalForm',
}

export const UW_APPLICANT_LEGAL_TYPES = {
  BUSINESS: 'BUSINESS',
  ENTREPRENEUR: 'ENTREPRENEUR',
  INDIVIDUAL: 'INDIVIDUAL',
}

export const UW_LOAN_APPLICATION_PROVIDER_PROPS = {
  ID: 'id',
  ID_CIF: 'idCif',
  ID_LOAN_APPLICATION: 'idLoanApplication',
  CASE_ID: 'caseId',
  NAME: 'name',
  TYPE: 'type',
  CREATED_AT: 'createdAt',
  UPDATED_TIME: 'updatedTime',
  LOAN_PARAMETER: 'loanParameter',
  INCOMES: 'incomes',
  COLLATERALS: 'collaterals',
  EXPENSES: 'expenses',
}

export const UW_LOAN_PARAMETER_PROPS = {
  CREDIT_FACILITY_AMOUNT: 'creditFacilityAmount',
  CURRENCY_CODE: 'currencyCode',
  DRAWDOWNS: 'drawdowns',
  LOAN_NUMBER: 'loanNumber',
  LOAN_PARTS: 'loanParts',
  LOAN_TYPE: 'loanType',
  PAYMENT_METHOD: 'paymentMethod',
}

export const UW_LOAN_APPLICATION_INCOME_PROPS = {
  PERIODICITY: 'periodicity',
  PERIODICITY_UNIT: 'periodicityUnit',
  TYPE: 'type',
  VALUE: 'value',
}

export const UW_LOAN_APPLICATION_EXPENSES_PROPS = {
  PERIODICITY: 'periodicity',
  PERIODICITY_UNIT: 'periodicityUnit',
  TYPE: 'type',
  VALUE: 'value',
}

export const UW_LOAN_APPLICATION_SAVINGS_PROPS = {
  DESCRIPTION: 'description',
  VALUE: 'value',
}

export const UW_LOAN_APPLICATION_COMMITMENTS_PROPS = {
  DESCRIPTION: 'description',
  VALUE: 'value',
}

export const UW_APPLICANT_FINANCIALS_PROVIDER_PROPS = {
  EXPENSES: 'expenses',
  INCOMES: 'incomes',
  SAVINGS: 'assets',
  COMMITMENTS: 'liabilities',
  OTHER_ESXPENSES: 'otherExpenses',
  RENTAL_EXPENSES: 'rentalExpenses',
  TOTAL_EXPENSES: 'totalExpense',
  TOTAL_INCOME: 'totalIncome',
}

export const UW_REQUESTED_LOAN_PROVIDER_PROPS = {
  BANK_ACCOUNT_DETAILS: 'bankAccountDetails',
  DRAWDOWN: 'drawdown',
  LOAN_DETAILS: 'loanDetails',
  LOAN_PARTS: 'loanParts',
  PAYMENT: 'payment',
}

export const UW_LOAN_DETAILS_PROPS = {
  INSTALLMENT_AMOUNT: 'instalmentAmount',
  LOAN_TYPE: 'loanType',
  LTV: 'ltv',
  TOTAL_AMOUNT_REPAYABLE: 'totalAmountRepayable',
  TOTAL_LOAN_AMOUNT: 'totalLoanAmount',
  TOTAL_COST_OF_CREDIT: 'totalCostOfCredit',
  LOAN_DRAWDOWN_DATE: 'drawdown',
  PAYMENT_METHOD: 'paymentMethod',
}

export const UW_DRAWDOWN_PROPS = {
  DATE: 'date',
  TOTAL_LOAN_AMOUNT: 'totalLoanAmount',
  ACCOUNT_NUMBER: 'accountNumber',
  AMOUNT: 'amount',
  BANK_CODE: 'bankCode',
}

export const UW_BANK_ACCOUNT_DETAILS_PROPS = {
  DRAWDOWNS: 'drawdowns',
  CONSTRUCTION_DEPOT_INTERNAL_ACCOUNT: 'constructionDepotInternalAccount',
}

export const UW_PAYMENT_PROPS = {
  REPAYMENT_METHOD: 'repaymentMethod',
}

export const UW_LOAN_PART_PROPS = {
  AMOUNT: 'amount',
  FIXED_RATE_PERIOD: 'fixedRatePeriod',
  FIRST_INSTALLMENT_DATE: 'firstInstalmentDate',
  INSTALLMENT_AMOUNT: 'installmentAmount',
  NUMBER_OF_INSTALLMENTS: 'numberOfInstallments',
  LOAN_PART_TYPE: 'loanPartType',
  LOAN_TERM: 'loanTerm',
  MATURITY_DATE: 'maturityDate',
  REPAYMENT_PERIOD: 'repaymentPeriod',
  REPAYMENT_FREQUENCY: 'repaymentFrequency',
  RATE: 'rate',
  INTEREST_RATE: 'interestRate',
  RECOMMENDED_SURCHARGE: 'recommendedSurcharge',
  APPLIED_SURCHARGE: 'surchargeRate',
  VARIABLE: 'variable',
  SURCHARGE: 'surcharge',
}

export const UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS = {
  ID: 'id',
  DOCUMENT_GROUP: 'documentGroup',
  DOCUMENT_ID: 'documentId',
  DOCUMENT_TYPE: 'documentType',
  FILES: 'files',
}

export const UW_COUNTER_OFFER_HISTORY_PROPS = {
  COUNTER_OFFER_ENABLED: 'counterOfferEnabled',
  VERSIONS: 'versions',
}

export const UW_LOAN_VERSIONS_PROPS = {
  CREATED_DATE: 'createdDate',
  ID: 'id',
  STATUS: 'status',
  TOTAL_LOAN_AMOUNT: 'totalLoanAmount',
}

export const UW_CREDIT_HISTORY_PROVIDER_PROPS = {
  PROVIDER: 'provider',
  VALID_FROM: 'validFrom',
  EXPERIAN_FULL_INFO: 'experianFullInfo',
}

export const UW_EXPREIAN_FULL_INFO = {
  CREDIT_ACCOUNT_INFORMATION_SUMMARY_WIDGET: 'creditAccountInformationSummaryWidget',
  CREDIT_ACCOUNTS_WIDGETS: 'creditAccountsWidgets',
  PREVIOUS_SEARCHERS_WIDGET: 'previousSearchersWidget',
  CREDIT_SCORE: 'creditScore',
}

export const UW_PREVIOUS_SEARCHERS_PROPS = {
  NUM_3_TO_6_MONTHS: 'num3To6Months',
  NUM_6_TO_12_MONTHS: 'num6To12Months',
  NUMBER_UP_TO_3_MONTHS: 'numberUpTo3Months',
  TOTAL_NUMBER: 'totalNumber',
}

export const UW_CREDIT_ACCOUNT_INFORMATION_SUMMARY_PROPS = {
  NUMBER: 'number',
  TOTAL_BALANCE: 'totalBalance',
  WORST_CURRENT: 'worstCurrent',
  WORST_HISTORICAL: 'worstHistorical',
}

export const UW_CREDIT_ACCOUNT_PROPS = {
  ACCOUNT_NUMBER: 'accountNumber',
  ACCOUNT_BALANCES: 'accountBalances',
  ACCOUNT_START_DATE: 'accountStartDate',
  BALANCE: 'balance',
  CURRENT_STATUS: 'currentStatus',
  LAST_UPDATED_DATE: 'lastUpdatedDate',
  OUTSTANDING_BALANCE: 'outstandingBalance',
  PAYMENT_FREQUENCY: 'paymentFrequency',
  REPAYMENT_PERIOD_IN_MONTHS: 'repaymentPeriodInMonths',
  SETTLEMENT_DATE: 'settlementDate',
  SUPPLY_COMPANY_NAME: 'supplyCompanyName',
  WORST_ACCOUNT_STATUS: 'worstAccountStatus',
  CREDIT_LIMIT: 'creditLimit',
  CREDIT_LIMIT_DESCRIPTION: 'creditLimitDescription',
  CRED_LIMIT_HISTORIES: 'credLimitHistories',
}

export const UW_CREDIT_ACCOUNT_BALANCE_PROPS = {
  ACCOUNT_BALANCE: 'accountBalance',
  STATUS: 'status',
}

export const UW_CREDIT_ACCOUNT_LIMIT_HISTORY = {
  CREDIT_LIMIT_CHANGE: 'creditLimitChange',
  CREDIT_LIMIT_DATE: 'creditLimitDate',
}

export const UW_CREDIT_HISTORY_ERROR_CODES = {
  CANNOT_REQUEST_DATA: 'CreditHistory.CannotRequestData',
  PROVIDER_ERROR: 'CreditHistory.ProviderError',
}

export const UW_RISK_BASED_PRICING_PROPS = {
  COUNTER_OFFER_ENABLED: 'counterOfferEnabled',
  CREDIT_SCORE: 'creditScore',
  LOAN_PARTS: 'loanParts',
  RECOMMENDED_SURCHARGE: 'recommendedSurcharge',
}

export const CODELISTS_PROPS = {
  COUNTRY: 'country',
  GENDER: 'gender',
  LEGAL_TYPE: 'legalType',
  MARITAL_STATUS: 'maritalStatus',
  SALUTATION: 'salutation',
}

export const UW_APPLICATION_PROPS = {
  APPLICATION_ID: 'applicationId',
  APPLICATION_STATUS: 'applicationStatus',
  DECISIONS: 'decisions',
  LOAN_TYPE: 'loanType',
  STAGE: 'stage',
  CASE_ID: 'caseId',
  HISTORY_ITEMS: 'historyItems',
  PROVIDERS_DATA: 'providersData',
  VIEW_PROVIDERS_DATA: 'viewProvidersData',
  PROGRESS_STATUS: 'progressStatus',
  ID_CIF: 'idCif',
  CASE_DATA: 'caseData',
  NOTES: 'notes',
  ASSIGNEE: 'assignee',
}

export const UW_VIEW_PROVIDERS = {
  APPLICANT_PROFILE: 'APPLICANT_PROFILE',
  APPLICANT_FINANCIALS: 'APPLICANT_FINANCIALS',
  COLLATERAL: 'COLLATERAL',
  REQUESTED_LOAN: 'REQUESTED_LOAN',
  DOCUMENTS_LOAN_APPLICATION: 'DOCUMENTS_LOAN_APPLICATION',
  COUNTER_OFFER_HISTORY: 'COUNTER_OFFER_HISTORY',
  EXPERIAN_CREDIT_HISTORY: 'EXPERIAN_CREDIT_HISTORY',
  CALCULATIONS: 'CALCULATIONS',
  CALCULATION_MSR: 'CALCULATION_MSR',
  CALCULATION_NDI: 'CALCULATION_NDI',
  CALCULATION_LTI: 'CALCULATION_LTI',
  RISK_BASED_PRICING: 'RISK_BASED_PRICING',
}

export const UW_CURRENCY = 'EUR'
