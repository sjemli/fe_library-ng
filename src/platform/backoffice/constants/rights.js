// It would be nice to keep constants naming without client specific pre/in/post-fixes.
import { List } from 'immutable'

import {
  LDB_BO_PAYMENTS,
  GEN_BO_AML,
  LDB_BO_LOAN_MANAGER,
  LDB_BO_COMPOSITELOAN,
  LDB_BO_COLLATERAL,
  LDB_BO_TASKS_MANAGEMENT,
  LDB_BO_TASKS,
  GEN_BO_DEPOSIT,
  LDB_BO_CONSTRUCTION_DEPOT,
  GEN_BO_ONBOARDING,
  GEN_BO_APPROVAL,
  GEN_BO_CURRENCY_RATE,
  LDB_BO_OPERATOR_ADMINISTRATION,
  LDB_BO_ROLES_MANAGEMENT,
  GEN_BO_DMS,
  GEN_BO_DOG,
  GEN_BO_NOTIFICATION,
  GEN_BO_DICTIONARY,
  LDB_BO_SINGLE_VIEW_OF_CUSTOMER,
  GEN_BO_DIRECT_DEBIT,
  GEN_BO_PAYMENTCARD,
  GEN_BO_STATEMENT,
  GEN_BO_DEPOSIT_PRODUCT_CONFIGURATION,
  GEN_BO_INTEREST_RATE,
  GEN_BO_LOYALTY,
  GEN_BO_SETTINGS_ADMINISTRATION,
  GEN_BO_ROUNDING_UP,
} from './modules'

import { BO_SERVICES } from './services'
import { hasOneOfRights } from './utils'

export const COMMON_RIGHTS = {
  APPLICATION_ACCESS: 'applicationAccess', // Do not use - will be removed after migration
}

/*
RIGHTS DESCRIPTION
------------------

r_Mandate - grants access to mandates
w_Mandate - grants write to mandates
w_MandateAuthorization - allows mandate authorizations
w_ExportPrepare - move direct debits from status NEW to status READY_FOR_EXPORT
  and back from READY_FOR_EXPORT to NEW
w_ExportPerform - direct debit exporting
*/
export const DIRECT_DEBIT_RIGHTS = {
  R_MANDATE: 'r_Mandate',
  W_MANDATE: 'w_Mandate',
  W_MANDATE_AUTHORIZATION: 'w_MandateAuthorization',
  W_EXPORT_PREPARE: 'w_ExportPrepare',
  W_EXPORT_PERFORM: 'w_ExportPerform',
  ...COMMON_RIGHTS,
}

/*
RIGHTS DESCRIPTION
------------------

r_Payment - show table of direct debits, credit transfers, exported files and accounts
w_Payment - create new internal or SEPA payment
w_PaymentAuthorization - approve and cancel payment
w_ExportPrepare - move credit transfers from status NEW to status READY_FOR_EXPORT
  and back from READY_FOR_EXPORT to NEW
w_ExportPerform - credit transfer exporting
w_Import - PAIN002 and CAMT053 files importing
r_Statement - show table of statements
r_NostroAccounts - show nostro accounts search
w_NostroAccounts - create new nostro account
r_Account - show account search
w_Account - create new sundry account
r_Reconciliation - show reconciliation nostro, accounts and payments
w_Reconciliation - modify reconciliation nostro, accounts and payments
r_PaymentAdministration - view payment administration
w_PaymentAdministration - edit payment method setting
r_SmartPaymentAdministration - view smart payment administration
w_SmartPaymentAdministration - edit smart payment configuration setting
*/
export const PAYMENTS_RIGHTS = {
  R_PAYMENT: 'r_Payment',
  W_PAYMENT: 'w_Payment',
  W_PAYMENT_AUTHORIZATION: 'w_PaymentAuthorization',
  W_EXPORT_PREPARE: 'w_ExportPrepare',
  W_EXPORT_PERFORM: 'w_ExportPerform',
  W_IMPORT: 'w_Import',
  R_STATEMENT: 'r_Statement',
  R_NOSTRO_ACCOUNTS: 'r_NostroAccounts',
  W_NOSTRO_ACCOUNTS: 'w_NostroAccounts',
  R_ACCOUNT: 'r_Account',
  W_ACCOUNT: 'w_Account',
  R_RECONCILIATION: 'r_Reconciliation',
  W_RECONCILIATION: 'w_Reconciliation',
  R_PAYMENT_ADMINISTRATION: 'r_PaymentAdministration',
  W_PAYMENT_ADMINISTRATION: 'w_PaymentAdministration',
  R_SMART_PAYMENT_ADMINISTRATION: 'r_SmartPayAdmin',
  W_SMART_PAYMENT_ADMINISTRATION: 'w_SmartPayAdmin',
  ...COMMON_RIGHTS,
}

/*
RIGHTS DESCRIPTION
------------------
r_Aml - show AML transactions
w_Aml - work with AML transactions
r_AmlConfiguration - show AML rules setting
w_AmlConfiguration - edit AML ruls setting
*/
export const AML_RIGHTS = {
  R_AML: 'r_Aml',
  W_AML: 'w_Aml',
  R_AML_CONFIGURATION: 'r_AmlConfiguration',
  W_AML_CONFIGURATION: 'w_AmlConfiguration',
  ...COMMON_RIGHTS,
}

/**
 * RIGHTS DESCRIPTION
 * ------------------
 * r_Loan - show loan detail
 * w_Loan - add fee/lumpsum to gen project
 * w_LoanProductParam - allow all write function on product management
 * @deprecated
 */
export const LOAN_MANAGER_RIGHTS = {
  R_LOAN: 'r_Loan',
  W_LOAN: 'w_Loan',
  ...COMMON_RIGHTS,
  W_LOAN_PRODUCT_PARAM: 'w_LoanProductParam',
}

/*
RIGHTS DESCRIPTION
------------------

r_CompositeLoan - show composite loan detail
w_CompositeLoan - allow all write function on composite loan detail
*/
export const COMPOSITE_LOAN_MANAGER_RIGHTS = {
  R_COMPOSITE_LOAN: 'r_CompositeLoan',
  W_COMPOSITE_LOAN: 'w_CompositeLoan',
  ...COMMON_RIGHTS,
  W_DRAWDOWN: 'w_Drawdown',
}

/**
 * RIGHTS DESCRIPTION
 * ------------------
 * r_Collateral - show collateral
 * w_Collateral - allow all write function on colateral
 * @deprecated
 */
export const COLLATERAL_RIGHTS = {
  R_COLLATERAL: 'r_Collateral',
  W_COLLATERAL: 'w_Collateral',
  ...COMMON_RIGHTS,
}

/**
 * RIGHTS DESCRIPTION
 * ------------------
 * LOAN_READ - show loan detail
 * LOAN_WRITE - add fee/lumpsum to gen project
 * LOAN_PRODUCT_PARAM_WRITE - allow all write function on product management
 */
export const BO_LOAN_MANAGER_RIGHTS = {
  LOAN_READ: 'LOAN_READ',
  LOAN_WRITE: 'LOAN_WRITE',
  LOAN_PRODUCT_PARAM_WRITE: 'LOAN_PRODUCT_PARAM_WRITE',
  PAYMENT_WRITE: 'PAYMENT_WRITE',
  REDEMPTION_REASONS_MANAGE: 'REDEMPTION_REASONS_MANAGE',
}

/**
 * RIGHTS DESCRIPTION
 * ------------------
 * COLLATERAL_READ - show collateral
 * COLLATERAL_WRITE - allow all write function on colateral
 */
export const BO_COLLATERAL_RIGHTS = {
  COLLATERAL_READ: 'COLLATERAL_READ',
  COLLATERAL_WRITE: 'COLLATERAL_WRITE',
}

/**
 * RIGHTS DESCRIPTION
 * ------------------
 *
 * r_Task - show task in menu/agenda access
 * w_Task - allow all write function on task
 * @deprecated
 */
export const TASKS_RIGHTS = {
  R_TASK: 'r_Task',
  W_TASK: 'w_Task',
}

/**
 * RIGHTS DESCRIPTION
 * ------------------
 * r_AdminTaskQueue - show task queue
 * w_AdminTaskQueue - allow all write function on task queue
 * @deprecated
 */
export const TASKS_MANGEMENT_RIGHTS = {
  R_ADMIN_TASK_QUEUE: 'r_AdminTaskQueue',
  W_ADMIN_TASK_QUEUE: 'w_AdminTaskQueue',
}

/**
 * RIGHTS DESCRIPTION
 * ------------------
 *
 * r_Task - show task in menu/agenda access
 * w_Task - allow all write function on task
 */
export const BO_TASKS_RIGHTS = {
  R_TASK: 'r_Task',
  W_TASK: 'w_Task',
}

/**
 * RIGHTS DESCRIPTION
 * ------------------
 *
 * r_AdminTaskQueue - show task queue
 * w_AdminTaskQueue - allow all write function on task queue
 */
export const BO_TASKS_MANGEMENT_RIGHTS = {
  R_ADMIN_TASK_QUEUE: 'r_AdminTaskQueue',
  W_ADMIN_TASK_QUEUE: 'w_AdminTaskQueue',
}

/**
 * Rights for deposit module
 *
 * r_Deposits - show deposit detail
 * w_Deposits - write permission to deposits
 * @deprecated
 * @type {Object}
 */
export const DEPOSIT_RIGHTS = {
  R_DEPOSITS: 'r_Deposits',
  W_DEPOSITS: 'w_Deposits',
}

/**
 * Rights for deposit module
 *
 * r_Deposits - show deposit detail
 * w_Deposits - write permission to deposits
 *
 * @type {Object}
 */
export const BO_DEPOSIT_RIGHTS = {
  R_DEPOSITS: 'r_Deposits',
  W_DEPOSITS: 'w_Deposits',
}

/**
 * Rights for fees
 *
 * FEE_READ - view fees
 * FEE_WRITE - manage fees
 */
export const BO_FEE_RIGHTS = {
  FEE_READ: 'FEE_READ',
  FEE_WRITE: 'FEE_WRITE',
}

/**
 * Rights for agreement
 *
 * AGREEMENT_READ - view agreements
 * AGREEMENT_WRITE - manage agreements
 */
export const BO_AGREEMENT_RIGHTS = {
  AGREEMENT_READ: 'AGREEMENT_READ',
  AGREEMENT_WRITE: 'AGREEMENT_WRITE',
}

/**
 * Rights for deposit product configuration module
 *
 * r_DepositProductManagement - show deposit product management
 * w_DepositProductManagement - write permission to deposit product management
 */
export const BO_DEPOSIT_PRODUCT_CONFIGURATION_RIGHTS = {
  R_DEPOSIT_PRODUCT_MANAGEMENT: 'r_DepositProductManagement',
  W_DEPOSIT_PRODUCT_MANAGEMENT: 'w_DepositProductManagement',
}

/**
 * Rights for deposit limit module
 *
 * This application is MW module of deposit product configuration
 * Now use same rights
 */
export const BO_DEPOSIT_LIMIT_RIGHTS = {
  LIMIT_READ: BO_DEPOSIT_PRODUCT_CONFIGURATION_RIGHTS.R_DEPOSIT_PRODUCT_MANAGEMENT,
  LIMIT_WRITE: BO_DEPOSIT_PRODUCT_CONFIGURATION_RIGHTS.W_DEPOSIT_PRODUCT_MANAGEMENT,
}

/**
 * Rights for deposit interest rate
 *
 * INTEREST_RATE_READ - show interest rate module
 * INTEREST_RATE_WRITE - edit interest rate module
 */
export const BO_INTEREST_RATE_RIGHTS = {
  INTEREST_RATE_READ: 'INTEREST_RATE_READ',
  INTEREST_RATE_WRITE: 'INTEREST_RATE_WRITE',
}

/**
 * Rights for lenders
 *
 * LENDER_LIST_READ - view lender list
 * LENDER_DETAIL_READ - view lender detail
 * LENDER_WRITE - manage lenders
 */
export const BO_LENDER_RIGHTS = {
  LENDER_LIST_READ: 'LENDER_LIST_READ',
  LENDER_DETAIL_READ: 'LENDER_DETAIL_READ',
  LENDER_WRITE: 'LENDER_WRITE',
}

/**
 * Rights for AML
 *
 * READ_AML - read aml
 * WRITE_AML - write aml
 * READ_AML_CONFIGURATION - read aml configuration
 * WRITE_AML_CONFIGURATION - write aml configuration
 */
export const BO_AML_RIGHTS = {
  AML_READ: 'AML_READ',
  AML_WRITE: 'AML_WRITE',
  AML_CONFIGURATION_READ: 'AML_CONFIGURATION_READ',
  AML_CONFIGURATION_WRITE: 'AML_CONFIGURATION_WRITE',
}

/*
 * Rights for Approval
 *
 * READ_APPROVAL_ADMINISTRATION - read approval administration
 * WRITE_APPROVAL_ADMINISTRATION - write approval administration
 */
export const BO_APPROVAL_RIGHTS = {
  APPROVAL_ADMINISTRATION_READ: 'APPROVAL_ADMINISTRATION_READ',
  APPROVAL_ADMINISTRATION_WRITE: 'APPROVAL_ADMINISTRATION_WRITE',
}

/*
 * Rights for direct debits
 * DIRECT_DEBIT_READ - Read direct debit
 * DIRECT_DEBIT_WRITE - Write direct debit
 * DIRECT_DEBIT_AUTHORIZATION_WRITE - Write direct debit authorization
 * DIRECT_DEBIT_EXPORT_PREPARE_WRITE - Write direct debit export prepare
 * DIRECT_DEBIT_EXPORT_PERFORM_WRITE - Write direct debit export perform
 */
export const BO_DIRECT_DEBIT_RIGHTS = {
  DIRECT_DEBIT_READ: 'DIRECT_DEBIT_READ',
  DIRECT_DEBIT_WRITE: 'DIRECT_DEBIT_WRITE',
  MANDATE_READ: 'MANDATE_READ',
  MANDATE_WRITE: 'MANDATE_WRITE',
  MANDATE_AUTHORIZATION_WRITE: 'MANDATE_AUTHORIZATION_WRITE',
  DIRECT_DEBIT_EXPORT_PERFORM_WRITE: 'DIRECT_DEBIT_EXPORT_PERFORM_WRITE',
  DIRECT_DEBIT_EXPORT_PREPARE_WRITE: 'DIRECT_DEBIT_EXPORT_PREPARE_WRITE',
}

/*
 * Rights for payments
 *
 * CREDIT_TRANSFER_EXPORT_PREPARE_WRITE - Prepare credit transfer export
 * CREDIT_TRANSFER_EXPORT_PERFORM_WRITE - Perform credit transfer export
 * IMPORT_WRITE - Create import
 * STATEMENT_READ - Read statement
 * ACCOUNT_READ - Read account
 * ACCOUNT_WRITE - Write account
 * NOSTRO_ACCOUNT_READ - Nostro account read
 * NOSTRO_ACCOUNT_WRITE - Nostro account write
 * RECONCILIATION_READ - Reconciliation access
 * SMART_PAY_ADMIN_READ - Smart payment read
 * SMART_PAY_ADMIN_WRITE - Smart payment write
 * PAYMENT_ADMINISTRATION_WRITE - Administration of payment read
 * PAYMENT_ADMINISTRATION_READ - Administration of payment write
 * PAYMENT_READ - Read payment
 * PAYMENT_WRITE - Write payment
 * PAYMENT_AUTHORIZATION_WRITE - Payment authorization write
 * DIRECT_DEBIT_EXPORT_READ - Read operations on Direct Debits Export
 * DIRECT_DEBIT_REMOVAL_WRITE - Manage removal of the Direct Debits
 * DIRECT_DEBIT_EXPORT_PREPARE_EXPORT_WRITE
 *  - Change Direct Debit status from NEW to READY FOR EXPORT
 * DIRECT_DEBIT_EXPORT_PERFORM_EXPORT_WRITE
 * - Export all selected Direct Debits in READY FOR EXPORT status
*/
export const BO_PAYMENT_RIGHTS = {
  CREDIT_TRANSFER_EXPORT_PREPARE_WRITE: 'CREDIT_TRANSFER_EXPORT_PREPARE_WRITE',
  CREDIT_TRANSFER_EXPORT_PERFORM_WRITE: 'CREDIT_TRANSFER_EXPORT_PERFORM_WRITE',
  IMPORT_WRITE: 'IMPORT_WRITE',
  STATEMENT_READ: 'STATEMENT_READ',
  ACCOUNT_READ: 'ACCOUNT_READ',
  ACCOUNT_WRITE: 'ACCOUNT_WRITE',
  NOSTRO_ACCOUNT_READ: 'NOSTRO_ACCOUNT_READ',
  NOSTRO_ACCOUNT_WRITE: 'NOSTRO_ACCOUNT_WRITE',
  RECONCILIATION_READ: 'RECONCILIATION_READ',
  SMART_PAY_ADMIN_READ: 'SMART_PAY_ADMIN_READ',
  SMART_PAY_ADMIN_WRITE: 'SMART_PAY_ADMIN_WRITE',
  PAYMENT_ADMINISTRATION_WRITE: 'PAYMENT_ADMINISTRATION_WRITE',
  PAYMENT_ADMINISTRATION_READ: 'PAYMENT_ADMINISTRATION_READ',
  PAYMENT_READ: 'PAYMENT_READ',
  PAYMENT_WRITE: 'PAYMENT_WRITE',
  PAYMENT_AUTHORIZATION_WRITE: 'PAYMENT_AUTHORIZATION_WRITE',
  DIRECT_DEBIT_EXPORT_READ: 'DIRECT_DEBIT_EXPORT_READ',
  DIRECT_DEBIT_REMOVAL_WRITE: 'DIRECT_DEBIT_REMOVAL_WRITE',
  DIRECT_DEBIT_EXPORT_PREPARE_EXPORT_WRITE: 'DIRECT_DEBIT_EXPORT_PREPARE_EXPORT_WRITE',
  DIRECT_DEBIT_EXPORT_PERFORM_EXPORT_WRITE: 'DIRECT_DEBIT_EXPORT_PERFORM_EXPORT_WRITE',
}
/**
 * Rights for operator administration
 */
export const OPERATOR_ADMINISTRATION_RIGHTS = {
  R_OPERATOR_DATA: 'r_OperatorData',
  W_OPERATOR_DATA: 'w_OperatorData',
  W_ROLE_ASSIGNMENT: 'w_RoleAssignment',
}

/**
 * Rights for roles management
 */
export const ROLES_MANAGEMENT_RIGHTS = {
  R_ROLE: 'r_Role',
  W_ROLE: 'w_Role',
}

export const BO_OPERATORMANAGER_RIGHTS = {
  ROLE_READ: 'ROLE_READ',
  ROLE_CREATE: 'ROLE_CREATE',
  ROLE_DELETE: 'ROLE_DELETE',
  ROLE_EDIT: 'ROLE_EDIT',
  OPERATOR_READ: 'OPERATOR_READ',
  OPERATOR_CREATE: 'OPERATOR_CREATE',
  OPERATOR_EDIT: 'OPERATOR_EDIT',
  OPERATOR_ASSIGN_ROLES: 'OPERATOR_ASSIGN_ROLES',
  OPERATOR_DEACTIVATE: 'OPERATOR_DEACTIVATE',
}

/*
RIGHTS DESCRIPTION
------------------
*/

/*
 * Group of rights for administration section
 */
export const ADMINISTRATION_RIGHTS = {
  R_ADMINISTRATION: rights => {
    return [
      [
        BO_SERVICES.BO_LOAN,
        BO_LOAN_MANAGER_RIGHTS.LOAN_READ,
      ],
      [
        BO_SERVICES.BO_DEPOSIT_PRODUCT_CONFIGURATION,
        BO_DEPOSIT_PRODUCT_CONFIGURATION_RIGHTS.R_DEPOSIT_PRODUCT_MANAGEMENT,
      ],
      [
        BO_SERVICES.BO_OPERATORMANAGER,
        BO_OPERATORMANAGER_RIGHTS.OPERATOR_READ,
      ],
      [
        BO_SERVICES.BO_OPERATORMANAGER,
        BO_OPERATORMANAGER_RIGHTS.ROLE_READ,
      ],
      [
        BO_SERVICES.BO_PAYMENTCARD,
        BO_PAYMENTCARD_RIGHTS.CPD_READ,
      ],
      [BO_SERVICES.BO_TASKS, BO_TASKS_MANGEMENT_RIGHTS.R_ADMIN_TASK_QUEUE],
      [BO_SERVICES.BO_AGREEMENT, BO_AGREEMENT_RIGHTS.AGREEMENT_READ],
      [LDB_BO_LOAN_MANAGER, LOAN_MANAGER_RIGHTS.R_LOAN],
      [LDB_BO_OPERATOR_ADMINISTRATION, OPERATOR_ADMINISTRATION_RIGHTS.R_OPERATOR_DATA],
      [LDB_BO_ROLES_MANAGEMENT, ROLES_MANAGEMENT_RIGHTS.R_ROLE],
      [GEN_BO_PAYMENTCARD, GEN_BO_PAYMENTCARD_RIGHTS.R_CPD],
      [BO_SERVICES.BO_LENDER, BO_LENDER_RIGHTS.LENDER_LIST_READ],
      [BO_SERVICES.BO_TOP_UP_STRIPE, BO_TOP_UP_RIGHTS.TOP_UP_LIMITS_READ],
      [BO_SERVICES.BO_PAYMENT, BO_PAYMENT_RIGHTS.PAYMENT_ADMINISTRATION_READ],
      [BO_SERVICES.BO_DOG, BO_DOG_RIGHTS.R_TEMPLATES],
      [BO_SERVICES.BO_DMS, BO_DMS_RIGHTS.DOCUMENT_TYPE_READ],
      [BO_SERVICES.BO_NOTIFICATION, NOTIFICATION_RIGHTS.NOTIFICATION_READ],
      [BO_SERVICES.BO_COMMUNICATION, COMMUNICATION_RIGHTS.COMMUNICATION_READ],
    ].some(right => rights.get(right[0], List()).includes(right[1]))
  },
}

/**
 * Ldb bo construction depot rights
 * @type {Object}
 */
export const LDB_BO_CONSTRUCTION_DEPOT_RIGHTS = {
  ...COMMON_RIGHTS,
  W_EXPIRY_DATE: 'wExpiryDate',
  W_CLOSE_CONSTRUCTION_DEPOT: 'wCloseConstructionDepot',
  W_ADD_INVOICE: 'wAddInvoice',
  W_SAVE_AND_APPROVE_INVOICE: 'wSaveAndApproveInvoice',
  W_REJECT_INVOICE: 'wRejectInvoice',
  W_CONSTRUCTION_DEPOT_PLAN: 'wConstructionDepotPlan',
}

/**
 * Rights for onboarding module
 *
 * r_Applicant - access to module, applicant search and applicant detail
 *
 * @type {Object}
 */
export const ONBOARDING_RIGHTS = {
  R_APPLICANT: 'r_Applicant',
}

/**
 * Rights for approval module
 */
export const APPROVAL_RIGHTS = {
  R_APPROVAL_ADMINISTRATION: 'r_ApprovalAdministration',
  W_APPROVAL_ADMINISTRATION: 'w_ApprovalAdministration',
}

/*
RIGHTS DESCRIPTION
------------------
NOTIFICATION_READ- notification read access
NOTIFICATION_WRITE - notification write access
NOTIFICATION_SETTINGS_READ - notification settings read access
NOTIFICATION_SETTINGS_WRITE - notification settings write access
NOTIFICATION_PREFERENCES_WIDGET_WRITE - notification widget write access
NOTIFICATION_PREFERENCES_WIDGET_READ - notification widget read access
*/
export const NOTIFICATION_RIGHTS = {
  NOTIFICATION_READ: 'NOTIFICATION_READ',
  NOTIFICATION_WRITE: 'NOTIFICATION_WRITE',
  NOTIFICATION_SETTINGS_READ: 'NOTIFICATION_SETTINGS_READ',
  NOTIFICATION_SETTINGS_WRITE: 'NOTIFICATION_SETTINGS_WRITE',
  NOTIFICATION_PREFERENCES_WIDGET_WRITE: 'NOTIFICATION_PREFERENCES_WIDGET_WRITE',
  NOTIFICATION_PREFERENCES_WIDGET_READ: 'NOTIFICATION_PREFERENCES_WIDGET_READ',
}

/*
RIGHTS DESCRIPTION
------------------
COMMUNICATION_READ- communication read access
COMMUNICATION_WRITE - communication write access
COMMUNICATION_WIDGET_READ - communication widget access
*/
export const COMMUNICATION_RIGHTS = {
  COMMUNICATION_READ: 'COMMUNICATION_READ',
  COMMUNICATION_WRITE: 'COMMUNICATION_WRITE',
  COMMUNICATION_WIDGET_READ: 'COMMUNICATION_WIDGET_READ',
}

/*
RIGHTS DESCRIPTION
------------------
SIGNATURE_ADMINISTRATION_READ - signature read access
SIGNATURE_ADMINISTRATION_WRITE - signature write access
*/
export const SIGNATURE_RIGHTS = {
  SIGNATURE_ADMINISTRATION_READ: 'SIGNATURE_ADMINISTRATION_READ',
  SIGNATURE_ADMINISTRATION_WRITE: 'SIGNATURE_ADMINISTRATION_WRITE',
}

/*
RIGHTS DESCRIPTION
------------------
LEGAL_DOCUMENT_ADMINISTRATION_READ - legal documents read access
LEGAL_DOCUMENT_ADMINISTRATION_WRITE - legal documents write access
LEGALDOCUMENT_ADMINISTRATION_PUBLISH_UNPUBLISH - legal documents publish/unpublish access
*/
export const LEGAL_DOCUMENT_RIGHTS = {
  LEGAL_DOCUMENT_ADMINISTRATION_READ: 'LEGALDOCUMENT_ADMINISTRATION_READ',
  LEGAL_DOCUMENT_ADMINISTRATION_WRITE: 'LEGALDOCUMENT_ADMINISTRATION_WRITE',
  LEGALDOCUMENT_ADMINISTRATION_PUBLISH_UNPUBLISH: 'LEGALDOCUMENT_ADMINISTRATION_PUBLISH_UNPUBLISH',
}

/*
RIGHTS DESCRIPTION
------------------
MANAGE_LOAN_MIGRATION - manage loan migration access
*/
export const LOAN_MIGRATION_RIGHTS = {
  MANAGE_LOAN_MIGRATION: 'MANAGE_LOAN_MIGRATION',
}

/*
RIGHTS DESCRIPTION
------------------
r_Currencies - show Currencies Administration
w_Currencies - edit Currencies setting
r_ExchangeRateLists - show Exchange rate list Administration
w_ExchangeRateLists - create and edit Exchange rate list setting
w_MakeDefaultExchangeRateList - make default Exchange rate list
*/
export const CURRENCY_RATE_RIGHTS = {
  ...COMMON_RIGHTS,
  R_CURRENCY: 'r_Currencies',
  W_CURRENCY: 'w_Currencies',
  R_EXCHANGE_RATE_LISTS: 'r_ExchangeRateLists',
  W_EXCHANGE_RATE_LISTS: 'w_ExchangeRateLists',
  W_MAKE_DEFAULT_EXCHANGE_RATE_LIST: 'w_MakeDefaultExchangeRateList',
}

/*
RIGHTS DESCRIPTION
------------------

DOCUMENT_TYPE_READ - document types read access
DOCUMENT_TYPE_WRITE - document types write access

obsolette (left for backward compatibility):
R_DOCUMENT_TYPES,
W_DOCUMENT_TYPES
*/
export const BO_DMS_RIGHTS = {
  DOCUMENT_TYPE_READ: 'DOCUMENT_TYPE_READ',
  DOCUMENT_TYPE_WRITE: 'DOCUMENT_TYPE_WRITE',
  R_DOCUMENT_TYPES: 'r_DocumentTypes',
  W_DOCUMENT_TYPES: 'w_DocumentTypes',
}

/*
RIGHTS DESCRIPTION
------------------

r_Templates - dog templates read access
w_Templates - dog templates write access
*/
export const BO_DOG_RIGHTS = {
  W_TEMPLATES: 'w_Templates',
  R_TEMPLATES: 'r_Templates',
}

/*
RIGHTS DESCRIPTION
------------------

LANGUAGES_READ - grants access to read languages
TRANSLATIONS_READ - grants access to show dictionary translations item
TRANSLATIONS_WRITE - write permissions for dictionary translations
TRANSLATIONS_DELETE - delete permissions for dictionary translations
SETTINGS_READ - grants access to show dictionary settings item
SETTINGS_WRITE - write permissions for dictionary settings

Obsolete (left for backward compatibility)
r_Languages - grants access to read languages
r_Translations - grants access to show dictionary translations item
w_Translations - write permissions for dictionary translations
delete_Translations - delete permissions for dictionary translations
r_Settings - grants access to show dictionary settings item
w_Settings - write permissions for dictionary settings
*/
export const BO_DICTIONARY_RIGHTS = {
  ...COMMON_RIGHTS,
  LANGUAGES_READ: 'LANGUAGES_READ',
  TRANSLATIONS_READ: 'TRANSLATIONS_READ',
  TRANSLATIONS_WRITE: 'TRANSLATIONS_WRITE',
  TRANSLATIONS_DELETE: 'TRANSLATIONS_DELETE',
  SETTINGS_READ: 'SETTINGS_READ',
  SETTINGS_WRITE: 'SETTINGS_WRITE',
  R_LANGUAGES: 'r_Languages',
  R_TRANSLATIONS: 'r_Translations',
  W_TRANSLATIONS: 'w_Translations',
  DELETE_TRANSLATIONS: 'delete_Translations',
  R_SETTINGS: 'r_Settings',
  W_SETTINGS: 'w_Settings',
}

/**
RIGHTS DESCRIPTION
------------------
  r_CustomerData - grants access tu customer data
  w_CustomerData - grants write to customer data
  r_ContactDetail - grants reading of customer's contacts
  w_ContactDetail - grants updating of customer's contacts
  w_CustomerUserAccount - grants updating of customer's account details
  r_CustomerUserAccount - grants reading of account details
  APPLICATION_ACCESS: COMMON_RIGHTS.APPLICATION_ACCESS,
  r_IdentificationDocument - grants reading info about Identification documents
  w_IdentificationDocument - grants updating of id documents
  r_clientRiskProfile - grants reading of client's risk profile
  w_clientRiskProfile - grants updating of client's risk profile
  @type {Object}
 */
export const LDB_BO_SINGLE_VIEW_OF_CUSTOMER_RIGHTS = {
  R_CUSTOMER_DATA: 'r_CustomerData',
  W_CUSTOMER_DATA: 'w_CustomerData',
  R_CONTACT_DETAIL: 'r_ContactDetail',
  W_CONTACT_DETAIL: 'w_ContactDetail',
  W_CUSTOMER_USER_ACCOUNT: 'w_CustomerUserAccount',
  R_CUSTOMER_USER_ACCOUNT: 'r_CustomerUserAccount',
  R_IDENTIFICATION_DOCUMENT: 'r_IdentificationDocument',
  W_IDENTIFICATION_DOCUMENT: 'w_IdentificationDocument',
  R_CLIENT_RISK_PROFILE: 'r_clientRiskProfile',
  W_CLIENT_RISK_PROFILE: 'w_clientRiskProfile',
}

export const BO_PARTY_RIGHTS = {
  CUSTOMER_DATA_READ: 'r_CustomerData',
  CUSTOMER_DATA_WRITE: 'w_CustomerData',
  CUSTOMER_DATA_READ_WRITE: 'rw_CustomerData',
  CONTACT_DETAIL_READ: 'r_ContactDetail',
  CONTACT_DETAIL_WRITE: 'w_ContactDetail',
  CONTACT_DETAIL_READ_WRITE: 'rw_ContactDetail',
  CUSTOMER_USER_ACCOUNT_WRITE: 'w_CustomerUserAccount',
  CUSTOMER_USER_ACCOUNT_READ: 'r_CustomerUserAccount',
  CUSTOMER_USER_ACCOUNT_READ_WRITE: 'rw_CustomerUserAccount',
  IDENTIFICATION_DOCUMENT_READ: 'r_IdentificationDocument',
  IDENTIFICATION_DOCUMENT_WRITE: 'w_IdentificationDocument',
  IDENTIFICATION_DOCUMENT_READ_WRITE: 'rw_IdentificationDocument',
  CLIENT_RISK_PROFILE_READ: 'r_clientRiskProfile',
  CLIENT_RISK_PROFILE_WRITE: 'w_clientRiskProfile',
  CLIENT_RISK_PROFILE_READ_WRITE: 'rw_clientRiskProfile',
  CUSTOMER_DATA_SETTINGS_MANAGE: 'r2_CustomerData',
  THIRD_PARTY_INTEGRATION_READ: 'r_thirdPartyIntegration',
  THIRD_PARTY_INTEGRATION_WRITE: 'w_thirdPartyIntegration',
  DUE_DILIGENCE_DETAIL_READ: 'r_DueDiligenceDetail',
  DUE_DILIGENCE_DETAIL_WRITE: 'w_DueDiligenceDetail',
  DUE_DILIGENCE_DETAIL_READ_WRITE: 'rw_DueDiligenceDetail',
  DUE_DILIGENCE_DETAIL_MANAGE:'r2_DueDiligenceDetail',
}

/**
RIGHTS DESCRIPTION
------------------
  r_Cpd - grants reading rights for card product definition
  w_Cpd - grants editing rights for card product definition
  r_paymentCard - grants general reading rights for payment card
  w_paymentCard - grants general editing rights for payment card
  w_cardSecurity - grants editing rights for card security
  w_resetPinTriesCounter - grants editing rights for pin tries counter reseting
  r_cardTransactions - grants reading rights for card transactions
  w_ReleaseHold - grants editing rights for hold release
  r_rds - grants reading rights for cards real-time decision making system
  w_rds - grants editing rights for cards real-time decision making system
  @type {Object}
 */
export const GEN_BO_PAYMENTCARD_RIGHTS = {
  ...COMMON_RIGHTS,
  R_CPD: 'r_Cpd',
  W_CPD: 'w_Cpd',
  R_PAYMENT_CARD: 'r_PaymentCard',
  W_PAYMENT_CARD: 'w_PaymentCard',
  W_CARD_SECURITY: 'w_CardSecurity',
  W_RESET_PIN_TRIES_COUNTER: 'w_ResetPinTriesCounter',
  R_CARD_TRANSACTIONS: 'r_CardTransactions',
  W_RELEASE_AUTH: 'w_ReleaseAuth',
  R_RDS: 'r_Rds',
  W_RDS: 'w_Rds',
}

/**
RIGHTS DESCRIPTION
------------------
  CPD_READ - grants reading rights for card product definition
  CPD_WRITE - grants editing rights for card product definition
  CARD_READ - grants general reading rights for payment card
  CARD_WRITE - grants general editing rights for payment card
  CARD_SECURITY_WRITE - grants editing rights for card security
  PIN_COUNTER_WRITE - grants editing rights for pin tries counter reseting
  CARD_TRANSACTION_READ - grants reading rights for card transactions
  HOLD_DELETE - grants editing rights for hold release
  CHARGEBACK_WRITE - grants rights for setting chargeback result
  RDS_READ - grants reading rights for cards real-time decision making system
  RDS_WRITE - grants editing rights for cards real-time decision making system
  @type {Object}
 */
export const BO_PAYMENTCARD_RIGHTS = {
  CPD_READ: 'CPD_READ',
  CPD_WRITE: 'CPD_WRITE',
  CARD_READ: 'CARD_READ',
  CARD_WRITE: 'CARD_WRITE',
  CARD_SECURITY_WRITE: 'CARD_SECURITY_WRITE',
  PIN_COUNTER_WRITE: 'PIN_COUNTER_WRITE',
  CARD_TRANSACTION_READ: 'CARD_TRANSACTION_READ',
  HOLD_DELETE: 'HOLD_DELETE',
  CHARGEBACK_WRITE: 'CHARGEBACK_WRITE',
  RDS_READ: 'RDS_READ',
  RDS_WRITE: 'RDS_WRITE',
}

/*
 * Group of rights for cards section
 */
export const CARDS_RIGHTS = {
  R_CARDS: rights => {
    return [
      [
        BO_SERVICES.BO_PAYMENTCARD,
        BO_PAYMENTCARD_RIGHTS.CARD_READ,
      ],
      [
        BO_SERVICES.BO_PAYMENTCARD,
        BO_PAYMENTCARD_RIGHTS.RDS_READ,
      ],
      [
        BO_SERVICES.BO_PAYMENTCARD,
        BO_PAYMENTCARD_RIGHTS.CARD_TRANSACTION_READ,
      ],
    ].some(right => rights.get(right[0], List()).includes(right[1]))
  },
}

/**
 * CURRENCY_READ - read currencies
 * CURRENCY_WRITE - write currencies
 * EXCHANGE_RATE_LISTS_READ - read exchange rate lists
 * EXCHANGE_RATE_LISTS_WRITE - write exchange rate lists
 * MAKE_DEFAULT_EXCHANGE_RATE_LIST_WRITE - make default exchange rate list write
 */
export const BO_CURRENCY_RATE_RIGHTS = {
  CURRENCY_READ: 'CURRENCIES_READ',
  CURRENCY_WRITE: 'CURRENCIES_WRITE',
  EXCHANGE_RATE_LISTS_READ: 'EXCHANGE_RATE_LISTS_READ',
  EXCHANGE_RATE_LISTS_WRITE: 'EXCHANGE_RATE_LISTS_WRITE',
  MAKE_DEFAULT_EXCHANGE_RATE_LIST_WRITE: 'MAKE_DEFAULT_EXCHANGE_RATE_LIST_WRITE',
}

/*
RIGHTS DESCRIPTION
------------------

  STATEMENT_READ - grants access to read statements
  STATEMENT_WRITE - grants access to manage settings and view statements history
  list and preview files
  STATEMENT_DOWNLOAD - grants access to download regular statement and make on demand statement

  Obsolete (left for backward compatibility)
  w_Statement - grants access to manage settings and view statements history list and preview files
  download_Statement - grants access to download regular statement and make on demand statement
*/
export const BO_STATEMENT_RIGHTS = {
  STATEMENT_READ: 'STATEMENT_READ',
  STATEMENT_WRITE: 'STATEMENT_WRITE',
  STATEMENT_DOWNLOAD: 'STATEMENT_DOWNLOAD',
  W_STATEMENT: 'w_Statement',
  DOWNLOAD_STATEMENT: 'download_Statement',
}

export const BO_USERACTIVATION_RIGHTS = {
  APPLICANT_READ: 'APPLICANT_READ',
  IDENTIFICATION_DOCUMENT_READ: 'IDENTIFICATION_DOCUMENT_READ',
  IDENTIFICATION_DOCUMENT_WRITE: 'IDENTIFICATION_DOCUMENT_WRITE',
  CONTACT_DETAIL_READ: 'CONTACT_DETAIL_READ',
  CONTACT_DETAIL_WRITE: 'CONTACT_DETAIL_WRITE',
  AML_DETAIL_WRITE: 'AML_DETAIL_WRITE',
  REJECT_APPLICATION: 'REJECT_APPLICATION',
}

/*
RIGHTS DESCRIPTION
------------------

  LOYALTY_READ - grants access to read cashback schemes
  LOYALTY_WRITE - grants access to manage manage cashback schemes
*/
export const BO_LOYALTY_RIGHTS = {
  LOYALTY_READ: 'LOYALTY_READ',
  LOYALTY_WRITE: 'LOYALTY_WRITE',
}

/**
RIGHTS DESCRIPTION
------------------

SETTINGS_ADMINISTRATION_READ - grants access to read settings administration
*/
export const BO_SETTINGS_ADMINISTRATION_RIGHTS = {
  SETTINGS_ADMINISTRATION_READ: 'SETTINGS_ADMINISTRATION_READ',
}

/**
RIGHTS DESCRIPTION
------------------

ROUNDING_UP_WRITE - grants access to write rounding up
ROUNDING_UP_READ - grants access to read rounding up
*/
export const BO_ROUNDING_UP_RIGHTS = {
  ROUNDING_UP_WRITE: 'ROUNDING_UP_WRITE',
  ROUNDING_UP_READ: 'ROUNDING_UP_READ',
}

/**
 RIGHTS DESCRIPTION
 ------------------

 APPLICATIONS_READ - grants access to to view loan applications
 APPLICATIONS_WRITE - grants access to to manage loan applications
 UNDERWRITING_ROLES_RW - grants access to to view and manage Underwriting roles
 UNDERWRITING_WORKFLOW_RW - grants access to to view and manage Underwriting workflows
 */
export const BO_UNDERWRITER_RIGHTS = {
  APPLICATIONS_READ: 'APPLICATIONS_READ',
  APPLICATIONS_WRITE: 'APPLICATIONS_WRITE',
  UNDERWRITING_ROLES_RW: 'UNDERWRITING_ROLES_RW',
  UNDERWRITING_WORKFLOW_RW: 'UNDERWRITING_WORKFLOW_RW',
}

/**
 RIGHTS DESCRIPTION
 ------------------

 COMPLETION_READ - grants access to view completion cases
 COMPLETION_WRITE - grants access to edit completion cases
 */
export const BO_COMPLETION_RIGHTS = {
  COMPLETION_READ: 'COMPLETION_READ',
  COMPLETION_WRITE: 'COMPLETION_WRITE',
}

/**
 RIGHTS DESCRIPTION
 ------------------

 CUSTOMER_REFCODE_READ: - grants access to to view referral codes
 CUSTOMER_REFCODE_WRITE: - grants access to to edit eferral codes
 */
export const BO_REFERRAL_RIGHTS = {
  CUSTOMER_REFCODE_READ: 'CUSTOMER_REFCODE_READ',
  CUSTOMER_REFCODE_WRITE: 'CUSTOMER_REFCODE_WRITE',
}

/**
 * Group of rights for underwriter applications
 */
export const UNDERWRITER_RIGHTS = {
  R_APPLICATIONS: rights => {
    return hasOneOfRights(
      rights,
      [
        [
          BO_SERVICES.BO_UNDERWRITER,
          BO_UNDERWRITER_RIGHTS.APPLICATIONS_READ,
        ],
        [
          BO_SERVICES.BO_UNDERWRITER,
          BO_UNDERWRITER_RIGHTS.APPLICATIONS_WRITE,
        ],
      ]
    )
  },
  R_ADMINISTRATION: rights => {
    return hasOneOfRights(
      rights,
      [
        [
          BO_SERVICES.BO_UNDERWRITER,
          BO_UNDERWRITER_RIGHTS.UNDERWRITING_ROLES_RW,
        ],
        [
          BO_SERVICES.BO_UNDERWRITER,
          BO_UNDERWRITER_RIGHTS.UNDERWRITING_WORKFLOW_RW,
        ],
      ]
    )
  },
  R_NAVIGATION: rights => {
    return hasOneOfRights(
      rights,
      [
        [
          BO_SERVICES.BO_UNDERWRITER,
          BO_UNDERWRITER_RIGHTS.APPLICATIONS_READ,
        ],
        [
          BO_SERVICES.BO_COMPLETION,
          BO_COMPLETION_RIGHTS.COMPLETION_READ,
        ],
      ]
    )
  },
}
/**
 * CONSTRUCTION_DEPOT_SETTING_READ - read construction depot configuration
 * CONSTRUCTION_DEPOT_SETTING_WRITE - write construction depot configuration
 * CONSTRUCTION_DEPOT_READ - view construction depot pages and widget
 * CONSTRUCTION_DEPOT_WRITE - modify construction depot data
 */
export const BO_CONSTRUCTION_DEPOT_RIGHTS = {
  CONSTRUCTION_DEPOT_SETTING_WRITE: 'CONSTRUCTION_DEPOT_SETTING_WRITE',
  CONSTRUCTION_DEPOT_WRITE: 'CONSTRUCTION_DEPOT_WRITE',
  CONSTRUCTION_DEPOT_SETTING_READ: 'CONSTRUCTION_DEPOT_SETTING_READ',
  CONSTRUCTION_DEPOT_READ: 'CONSTRUCTION_DEPOT_READ',
}

/**
 * LOAN_CREATION_WRITE - create loan product
 */
export const BO_PRODUCT_CREATOR_LOAN_RIGHTS = {
  LOAN_CREATION_WRITE: 'LOAN_CREATION_WRITE',
}

/**
 * CARD_TOP_UP_READ - read card top-up
 * TOP_UP_LIMITS_READ - read top-up limits
 * TOP_UP_LIMITS_WRITE - write top-up limits
 */
export const BO_TOP_UP_RIGHTS = {
  CARD_TOP_UP_READ: 'CARD_TOP_UP_READ',
  TOP_UP_LIMITS_READ: 'TOP_UP_LIMITS_READ',
  TOP_UP_LIMITS_WRITE: 'TOP_UP_LIMITS_WRITE',
}

/**
 * CONSENT_READ - read consent definitions
 * CONSENT_WRITE - manage consent definitions
 * CONSENT_WRITE - manage consent definitions
 * CUSTOMER_CONSENT_READ - manage customr consents
 */
export const BO_CONSENT_RIGHTS = {
  CONSENT_READ: 'CONSENT_READ',
  CONSENT_WRITE: 'CONSENT_WRITE',
  CUSTOMER_CONSENT_WRITE: 'CUSTOMER_CONSENT_WRITE',
  CUSTOMER_CONSENT_READ: 'CUSTOMER_CONSENT_READ',
}

export const MW_DEVELOPER_PORTAL_BO = {
  TPA_READ: 'TPA_READ',
  TPA_STATE_UPDATE: 'TPA_STATE_UPDATE',
}

// Deprecated - do not use it anymore - will be removed after the migration
export const RIGHTS = {
  ...COMMON_RIGHTS,
  [LDB_BO_PAYMENTS]: PAYMENTS_RIGHTS,
  [GEN_BO_AML]: AML_RIGHTS,
  [LDB_BO_LOAN_MANAGER]: LOAN_MANAGER_RIGHTS,
  [LDB_BO_COMPOSITELOAN]: COMPOSITE_LOAN_MANAGER_RIGHTS,
  [LDB_BO_COLLATERAL]: COLLATERAL_RIGHTS,
  [LDB_BO_TASKS]: TASKS_RIGHTS,
  [LDB_BO_TASKS_MANAGEMENT]: TASKS_MANGEMENT_RIGHTS,
  [GEN_BO_DEPOSIT]: DEPOSIT_RIGHTS,
  [LDB_BO_CONSTRUCTION_DEPOT]: LDB_BO_CONSTRUCTION_DEPOT_RIGHTS,
  [GEN_BO_ONBOARDING]: ONBOARDING_RIGHTS,
  [GEN_BO_APPROVAL]: APPROVAL_RIGHTS,
  [GEN_BO_CURRENCY_RATE]: CURRENCY_RATE_RIGHTS,
  [LDB_BO_OPERATOR_ADMINISTRATION]: OPERATOR_ADMINISTRATION_RIGHTS,
  [LDB_BO_ROLES_MANAGEMENT]: ROLES_MANAGEMENT_RIGHTS,
  [GEN_BO_DMS]: BO_DMS_RIGHTS,
  [GEN_BO_DOG]: BO_DOG_RIGHTS,
  [GEN_BO_NOTIFICATION]: NOTIFICATION_RIGHTS,
  [GEN_BO_DICTIONARY]: BO_DICTIONARY_RIGHTS,
  [LDB_BO_SINGLE_VIEW_OF_CUSTOMER]: LDB_BO_SINGLE_VIEW_OF_CUSTOMER_RIGHTS,
  [GEN_BO_DIRECT_DEBIT]: DIRECT_DEBIT_RIGHTS,
  [GEN_BO_PAYMENTCARD]: GEN_BO_PAYMENTCARD_RIGHTS,
  [GEN_BO_STATEMENT]: BO_STATEMENT_RIGHTS,
  [GEN_BO_DEPOSIT_PRODUCT_CONFIGURATION]: BO_DEPOSIT_PRODUCT_CONFIGURATION_RIGHTS,
  [GEN_BO_INTEREST_RATE]: BO_INTEREST_RATE_RIGHTS,
  [GEN_BO_LOYALTY]: BO_LOYALTY_RIGHTS,
  [GEN_BO_SETTINGS_ADMINISTRATION]: BO_SETTINGS_ADMINISTRATION_RIGHTS,
  [GEN_BO_ROUNDING_UP]: BO_ROUNDING_UP_RIGHTS,
  [BO_UNDERWRITER_RIGHTS]: BO_UNDERWRITER_RIGHTS,
  [MW_DEVELOPER_PORTAL_BO]: MW_DEVELOPER_PORTAL_BO,
}
