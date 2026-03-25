import React from 'react'

import authEndpoints from '@leveris/endpoints-mw-auth-bo-auth-public-bo'
import sessionPublicEndpoints from '@leveris/endpoints-mw-session-bo-session-public-bo'
import partyEndpoints from '@leveris/endpoints-mw-party-bo-party-user-bo'
/* eslint-disable max-len */
import operatorManagerPublicEndpoints
from '@leveris/endpoints-mw-operator-manager-bo-operatormanagement-public-bo'
import operatorManagerPrivateEndpoints
from '@leveris/endpoints-mw-operator-manager-bo-operatormanagement-private-bo'
import passwordPrivateEndpoints from '@leveris/endpoints-mw-password-bo-password-private-bo'
import passwordPublicEndpoints from '@leveris/endpoints-mw-password-bo-password-public-bo'

import FormattedMessage from '@leveris/library-formatted-message'
import Module from '@leveris/library-module'
import Pill from '@leveris/library-ui-pill'
import { CUSTOM_DYNAMIC_RIGHT } from '@leveris/platform-rights'
import commonMessages from '@leveris/library-common/messages/common'
import {
  NAVIGATION_DROPDOWN_ID,
} from '@leveris/library-navigation-dropdown/constants'
import Icon from '@leveris/library-icon'

import {
  BO_TASKS_RIGHTS,
  BO_DEPOSIT_RIGHTS,
  BO_PAYMENT_RIGHTS,
  BO_DIRECT_DEBIT_RIGHTS,
  BO_TOP_UP_RIGHTS,
  UNDERWRITER_RIGHTS,
  /* old rights */
  COMMON_RIGHTS,
  ADMINISTRATION_RIGHTS,
  BO_USERACTIVATION_RIGHTS,
  BO_LOAN_MANAGER_RIGHTS,
  CARDS_RIGHTS,
} from '../constants/rights'

import {
  LDB_BO_ADMINISTRATION,
  LDB_BO_LOAN_MANAGER,
  GEN_BO_LOAN_MANAGER,
  LDB_BO_SINGLE_VIEW_OF_CUSTOMER,
  LDB_BO_PAYMENTS,
  LDB_BO_TASKS,
  LDB_BO_TASKS_VIEW_COUNT,
  GEN_BO_PAYMENTCARD,
  LDB_LOGIN,
  LDB_USER_ACTIVATION,
  GEN_BO_DEPOSIT,
  GEN_BO_ONBOARDING,
  LDB_BO_USER_SETTINGS,
  GEN_BO_AML,
  GEN_BO_DIRECT_DEBIT,
  GEN_BO_CARD_TOP_UP,
  GEN_BO_UNDERWRITER,
  GEN_BO_ACCOUNTING,
} from '../constants/modules'
import {
  BO_SERVICES,
} from '../constants/services'

import messages from './messages'
import { createModulePath } from './utils'

export const PATH_NAMES = {
  DASHBOARD: 'dashboard',
  DETAIL_DASHBOARD: 'detailDashboard',
  RISK_PROFILE_DASHBOARD: 'riskProfileDashboard',
  SEARCH_APPLICANTS: 'searchApplicants',
  ACCESS_DENIED: 'accessDenied',
  EXPIRED: 'expired',
  LOGOUT: 'logout',
  LOAN_MANAGER: 'loanManager',
  GEN_LOAN_MANAGER: 'genLoanManager',
  ADMINISTRATION: 'administration',
  PAYMENTS: 'payments',
  SINGLE_VIEW_OF_CUSTOMER: 'singleViewOfCustomer',
  PARTY_DETAIL: 'partyDetail',
  TASKS: 'tasks',
  PAYMENTCARD: 'cards',
  LOGIN: 'login',
  OPERATOR_ACTIVATION: 'operatorActivation',
  USER_ACTIVATION: 'userActivation',
  FORGOTTEN_PASSWORD: 'forgottenPassword',
  FORGOTTEN_PASSWORD_UNLOCK: 'forgottenPasswordUnlock',
  SET_PASSWORD: 'setPassword',
  RESET_PASSWORD: 'resetPassword',
  DEPOSITS: 'deposits',
  ONBOARDING: 'onboarding',
  ONBOARDING_DETAIL: 'onboardingDetail',
  USER_SETTINGS: 'userSettings',
  CURRENCY_RATE: 'currencyRate',
  AML: 'aml',
  ROLES: 'roles',
  OPERATOR_ADMINISTRATION: 'operatorAdministration',
  TASK_MANAGEMENT: 'taskManagement',
  FEE_SCHEME: 'feeScheme',
  PRICING_SCHEME: 'pricingScheme',
  DIRECT_DEBIT: 'directDebit',
  NOTIFICATIONS: 'notifications',
  RATE_SET: 'rateSet',
  DEPOSIT_PRODUCT_CONFIGURATION: 'depositManagement',
  CASHBACK_SCHEMES: 'cashbackSchemes',
  CARD_TOP_UP: 'cardTopUp',
  UNDERWRITING: 'underwriting',
  PSD2_MANAGEMENT: 'psd2Management',
  DOCUMENT_GENERATOR: 'dogConfiguration',
  ACCOUNTING: 'accounting',
}

export const PATH_GROUPS = {
  DEPOSIT_MANAGEMENT: 'depositManagement',
  ADMINISTRATION: 'administration',
}

export {
  NAVIGATION_DROPDOWN_ID,
}

export const NAVIGATION_ITEMS = {
  HOME: 'home',
  PAYMENTCARD: 'cards',
  LOAN_MANAGER: 'loanManager',
  GEN_LOAN_MANAGER: 'genLoanManager',
  SINGLE_VIEW_OF_CUSTOMER: 'singleViewOfCustomer',
  ADMINISTRATION: 'administration',
  PAYMENTS: 'payments',
  TASKS: 'tasks',
  DEPOSITS: 'deposits',
  LOGOUT: 'logout',
  ONBOARDING: 'onboarding',
  USER_SETTINGS: 'userSettings',
  DIRECT_DEBIT: 'directDebit',
  CARD_TOP_UP: 'cardTopUp',
  UNDERWRITING: 'underwriting',
  ACCOUNTING: 'accounting',
}

export const NAVIGATION_MENU_ITEMS = {
  HOME: {
    id: NAVIGATION_ITEMS.HOME,
    link: PATH_NAMES.DASHBOARD,
    title: <FormattedMessage {...messages.home} />,
    priority: 50,
    icon: Icon.ICONS.HOME,
  },
  LOGOUT: {
    id: NAVIGATION_ITEMS.LOGOUT,
    link: PATH_NAMES.LOGOUT,
    title: <FormattedMessage {...commonMessages.logout} />,
  },
  LOAN_MANAGER: {
    id: NAVIGATION_ITEMS.LOAN_MANAGER,
    link: PATH_NAMES.LOAN_MANAGER,
    module: LDB_BO_LOAN_MANAGER,
    title: <FormattedMessage {...messages.loanManager} />,
    priority: 100,
    // HACK hotfix for migration problem
    // rights: [LDB_BO_LOAN_MANAGER, COMMON_RIGHTS.APPLICATION_ACCESS],
  },
  GEN_LOAN_MANAGER: {
    id: NAVIGATION_ITEMS.GEN_LOAN_MANAGER,
    link: PATH_NAMES.GEN_LOAN_MANAGER,
    module: GEN_BO_LOAN_MANAGER,
    title: <FormattedMessage {...messages.loanManager} />,
    priority: 100,
    rights: [BO_SERVICES.BO_LOAN, BO_LOAN_MANAGER_RIGHTS.LOAN_READ],
    icon: Icon.ICONS.LOANS,
  },
  SINGLE_VIEW_OF_CUSTOMER: {
    id: NAVIGATION_ITEMS.SINGLE_VIEW_OF_CUSTOMER,
    link: PATH_NAMES.SINGLE_VIEW_OF_CUSTOMER,
    module: LDB_BO_SINGLE_VIEW_OF_CUSTOMER,
    title: <FormattedMessage {...messages.singleViewOfCustomer} />,
    priority: 200,
    rights: [BO_SERVICES.BO_PARTY, COMMON_RIGHTS.APPLICATION_ACCESS],
    icon: Icon.ICONS.SELFIE,
  },
  ONBOARDING: {
    id: NAVIGATION_ITEMS.ONBOARDING,
    link: PATH_NAMES.ONBOARDING,
    module: GEN_BO_ONBOARDING,
    title: <FormattedMessage {...messages.onboarding} />,
    priority: 300,
    rights: [BO_SERVICES.BO_USERACTIVATION, BO_USERACTIVATION_RIGHTS.APPLICANT_READ],
    icon: Icon.ICONS.ADD_FRIENDS,
  },
  PAYMENTS: {
    id: NAVIGATION_ITEMS.PAYMENTS,
    link: PATH_NAMES.PAYMENTS,
    module: LDB_BO_PAYMENTS,
    title: <FormattedMessage {...messages.payments} />,
    priority: 600,
    rights: [BO_SERVICES.BO_PAYMENT, BO_PAYMENT_RIGHTS.PAYMENT_READ],
    icon: Icon.ICONS.TRANSFER_MONEY,
  },
  PAYMENTCARD: {
    id: NAVIGATION_ITEMS.PAYMENTCARD,
    link: PATH_NAMES.PAYMENTCARD,
    module: GEN_BO_PAYMENTCARD,
    title: <FormattedMessage {...messages.cards} />,
    priority: 700,
    rights: [CUSTOM_DYNAMIC_RIGHT, CARDS_RIGHTS.R_CARDS],
    icon: Icon.ICONS.CARD,
  },
  ADMINISTRATION: {
    id: NAVIGATION_ITEMS.ADMINISTRATION,
    link: PATH_NAMES.ADMINISTRATION,
    module: LDB_BO_ADMINISTRATION,
    title: <FormattedMessage {...messages.administration} />,
    priority: 700,
    rights: [CUSTOM_DYNAMIC_RIGHT, ADMINISTRATION_RIGHTS.R_ADMINISTRATION],
    icon: Icon.ICONS.SETTINGS,
  },
  TASKS: {
    id: NAVIGATION_ITEMS.TASKS,
    link: PATH_NAMES.TASKS,
    module: LDB_BO_TASKS,
    title: <FormattedMessage {...messages.tasks} />,
    priority: 1000,
    rights: [BO_SERVICES.BO_TASKS, BO_TASKS_RIGHTS.R_TASK],
    icon: Icon.ICONS.LIGHTBULB,
    view: (
      <Module
        name={LDB_BO_TASKS}
        view={LDB_BO_TASKS_VIEW_COUNT}
        options={{
          pillModifier: Pill.COLOR_MODIFIER.ORANGE,
        }}
      />
    ),
  },
  DEPOSITS: {
    id: NAVIGATION_ITEMS.DEPOSITS,
    link: PATH_NAMES.DEPOSITS,
    module: GEN_BO_DEPOSIT,
    title: <FormattedMessage {...messages.deposits} />,
    priority: 800,
    rights: [BO_SERVICES.BO_DEPOSIT, BO_DEPOSIT_RIGHTS.R_DEPOSITS],
    icon: Icon.ICONS.BANK,
  },
  TASKS_COUNT: {
    id: NAVIGATION_ITEMS.TASKS,
    link: PATH_NAMES.TASKS,
    module: LDB_BO_TASKS,
    title: (
      <Module
        name={LDB_BO_TASKS}
        view={LDB_BO_TASKS_VIEW_COUNT}
        options={{
          title: <FormattedMessage {...messages.tasks} />,
        }}
      />
    ),
    rights: [BO_SERVICES.BO_TASKS, BO_TASKS_RIGHTS.R_TASK],
  },
  USER_SETTINGS: {
    id: NAVIGATION_ITEMS.USER_SETTINGS,
    link: PATH_NAMES.USER_SETTINGS,
    module: LDB_BO_USER_SETTINGS,
    title: <FormattedMessage {...messages.userProfile} />,
  },
  DIRECT_DEBIT: {
    id: NAVIGATION_ITEMS.DIRECT_DEBIT,
    link: PATH_NAMES.DIRECT_DEBIT,
    module: GEN_BO_DIRECT_DEBIT,
    title: <FormattedMessage {...messages.directDebit} />,
    priority: 900,
    rights: [BO_SERVICES.BO_DIRECT_DEBIT, BO_DIRECT_DEBIT_RIGHTS.DIRECT_DEBIT_READ],
    icon: Icon.ICONS.DIRECT_DEBIT,
  },
  CARD_TOP_UP: {
    id: NAVIGATION_ITEMS.CARD_TOP_UP,
    link: PATH_NAMES.CARD_TOP_UP,
    module: GEN_BO_CARD_TOP_UP,
    title: <FormattedMessage {...messages.cardTopUp} />,
    priority: 750,
    rights: [BO_SERVICES.BO_TOP_UP_STRIPE, BO_TOP_UP_RIGHTS.CARD_TOP_UP_READ],
    icon: Icon.ICONS.REFUND,
  },
  UNDERWRITING: {
    id: NAVIGATION_ITEMS.UNDERWRITING,
    link: PATH_NAMES.UNDERWRITING,
    module: GEN_BO_UNDERWRITER,
    title: <FormattedMessage {...messages.underwriting} />,
    priority: 300,
    rights: [CUSTOM_DYNAMIC_RIGHT, UNDERWRITER_RIGHTS.R_NAVIGATION],
    icon: Icon.ICONS.CONSENTS,
  },
}

export const PATHS = {
  DASHBOARD: {
    [PATH_NAMES.DASHBOARD]: {
      path: '/',
      exact: true,
    },
  },
  ACCESS_DENIED: {
    [PATH_NAMES.ACCESS_DENIED]: {
      path: '/access-denied',
    },
  },
  EXPIRED: {
    [PATH_NAMES.EXPIRED]: {
      path: '/expired',
    },
  },
  LOGOUT: {
    [PATH_NAMES.LOGOUT]: {
      path: '/logout',
    },
  },
  LOAN_MANAGER: {
    [PATH_NAMES.LOAN_MANAGER]: createModulePath(
      LDB_BO_LOAN_MANAGER,
      '/loan',
    ),
  },
  GEN_LOAN_MANAGER: {
    [PATH_NAMES.GEN_LOAN_MANAGER]: createModulePath(
      GEN_BO_LOAN_MANAGER,
      '/loans',
    ),
  },
  SINGLE_VIEW_OF_CUSTOMER: {
    [PATH_NAMES.SINGLE_VIEW_OF_CUSTOMER]: createModulePath(
      LDB_BO_SINGLE_VIEW_OF_CUSTOMER,
      '/svc',
    ),
  },
  ADMINISTRATION: {
    [PATH_NAMES.ADMINISTRATION]: createModulePath(
      LDB_BO_ADMINISTRATION,
      '/administration',
    ),
  },
  PAYMENTS: {
    [PATH_NAMES.PAYMENTS]: createModulePath(
      LDB_BO_PAYMENTS,
      '/payments',
    ),
  },
  PAYMENTCARD: {
    [PATH_NAMES.PAYMENTCARD]: createModulePath(
      GEN_BO_PAYMENTCARD,
      '/cards'
    ),
  },
  TASKS: {
    [PATH_NAMES.TASKS]: createModulePath(
      LDB_BO_TASKS,
      '/tasks'
    ),
  },
  ONBOARDING: {
    [PATH_NAMES.ONBOARDING]: createModulePath(
      GEN_BO_ONBOARDING,
      '/onboarding'
    ),
  },
  LOGIN: {
    [PATH_NAMES.LOGIN]: createModulePath(
      LDB_LOGIN,
      '/',
      undefined,
      {
        authEndpoints,
        sessionEndpoints: sessionPublicEndpoints,
        afterLoginRedirectPath: PATH_NAMES.DASHBOARD,
      }
    ),
  },
  USER_ACTIVATION: {
    [PATH_NAMES.USER_ACTIVATION]: createModulePath(
      LDB_USER_ACTIVATION,
      '/account/activate',
      undefined,
      {
        operatorManagerPublicEndpoints,
        operatorManagerPrivateEndpoints,
        authEndpoints,
        passwordPublicEndpoints,
      }
    ),
  },
  FORGOTTEN_PASSWORD: {
    [PATH_NAMES.FORGOTTEN_PASSWORD]: createModulePath(
      LDB_USER_ACTIVATION,
      '/forgotten-password',
      'forgottenPassword',
      {
        authEndpoints,
        passwordPublicEndpoints,
        passwordPrivateEndpoints,
      }
    ),
  },
  FORGOTTEN_PASSWORD_UNLOCK: {
    [PATH_NAMES.FORGOTTEN_PASSWORD_UNLOCK]: createModulePath(
      LDB_USER_ACTIVATION,
      '/forgotten-password/unlock',
      'unlock',
      {
        operatorManagerPublicEndpoints,
        authEndpoints,
        passwordPublicEndpoints,
      }
    ),
  },
  RESET_PASSWORD: {
    [PATH_NAMES.RESET_PASSWORD]: createModulePath(
      LDB_USER_ACTIVATION,
      '/account/forgot-password',
      'unlock',
      {
        operatorManagerPublicEndpoints,
        authEndpoints,
        passwordPublicEndpoints,
      }
    ),
  },
  DEPOSITS: {
    [PATH_NAMES.DEPOSITS]: createModulePath(
      GEN_BO_DEPOSIT,
      '/deposits'
    ),
  },
  USER_SETTINGS: {
    [PATH_NAMES.USER_SETTINGS]: createModulePath(
      LDB_BO_USER_SETTINGS,
      '/user-settings',
      undefined,
      {
        passwordEndpoints: passwordPrivateEndpoints,
        partyEndpoints,
      }
    ),
  },
  AML: {
    [PATH_NAMES.AML]: createModulePath(
      GEN_BO_AML,
      '/aml',
    ),
  },
  DIRECT_DEBIT: {
    [PATH_NAMES.DIRECT_DEBIT]: createModulePath(
      GEN_BO_DIRECT_DEBIT,
      '/direct-debit',
    ),
  },
  CARD_TOP_UP: {
    [PATH_NAMES.CARD_TOP_UP]: createModulePath(
      GEN_BO_CARD_TOP_UP,
      '/card-top-up',
    ),
  },
  UNDERWRITING: {
    [PATH_NAMES.UNDERWRITING]: createModulePath(
      GEN_BO_UNDERWRITER,
      '/underwriting',
    ),
  },
  ACCOUNTING: {
    [PATH_NAMES.ACCOUNTING]: createModulePath(
      GEN_BO_ACCOUNTING,
      '/accounting',
    ),
  },
}

const NAVIGATION_MENU_CATEGORIES = {
  TASKS: {
    id: 'tasksCategory',
    // title: <FormattedMessage {...messages.tasksCategory} />,
    priority: 100,
  },
  CUSTOMERS: {
    id: 'customersCategory',
    // title: <FormattedMessage {...messages.customersCategory} />,
    priority: 200,
  },
  ACCOUNTS: {
    id: 'accountsCategory',
    // title: <FormattedMessage {...messages.accountsCategory} />,
    priority: 300,
  },
  LENDING: {
    id: 'lendingCategory',
    // title: <FormattedMessage {...messages.lendingCategory} />,
    priority: 400,
  },
  ADMINISTRATION: {
    id: 'administrationCategory',
    // title: <FormattedMessage {...messages.administrationCategory} />,
    priority: 500,
  },
  OTHERS: {
    id: 'othersCategory',
    priority: 1000,
  },
}

export const LEFT_DROPDOWN_ITEMS = [
  NAVIGATION_MENU_CATEGORIES.TASKS,
  NAVIGATION_MENU_CATEGORIES.CUSTOMERS,
  NAVIGATION_MENU_CATEGORIES.ACCOUNTS,
  NAVIGATION_MENU_CATEGORIES.LENDING,
  NAVIGATION_MENU_CATEGORIES.ADMINISTRATION,
  // NAVIGATION_MENU_CATEGORIES.OTHERS,
  {
    ...NAVIGATION_MENU_ITEMS.HOME,
    parent: NAVIGATION_MENU_CATEGORIES.TASKS.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.TASKS,
    parent: NAVIGATION_MENU_CATEGORIES.TASKS.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.GEN_LOAN_MANAGER,
    parent: NAVIGATION_MENU_CATEGORIES.LENDING.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.UNDERWRITING,
    parent: NAVIGATION_MENU_CATEGORIES.LENDING.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.ONBOARDING,
    parent: NAVIGATION_MENU_CATEGORIES.CUSTOMERS.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.SINGLE_VIEW_OF_CUSTOMER,
    parent: NAVIGATION_MENU_CATEGORIES.CUSTOMERS.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.PAYMENTS,
    parent: NAVIGATION_MENU_CATEGORIES.ACCOUNTS.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.PAYMENTCARD,
    parent: NAVIGATION_MENU_CATEGORIES.ACCOUNTS.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.DEPOSITS,
    parent: NAVIGATION_MENU_CATEGORIES.ACCOUNTS.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.DIRECT_DEBIT,
    parent: NAVIGATION_MENU_CATEGORIES.ACCOUNTS.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.CARD_TOP_UP,
    parent: NAVIGATION_MENU_CATEGORIES.ACCOUNTS.id,
  },
  {
    ...NAVIGATION_MENU_ITEMS.ADMINISTRATION,
    parent: NAVIGATION_MENU_CATEGORIES.ADMINISTRATION.id,
  },
]

export const RIGHT_DROPDOWN_ITEMS = [
  NAVIGATION_MENU_ITEMS.USER_SETTINGS,
  NAVIGATION_MENU_ITEMS.LOGOUT,
]

export const NAVIGATION_MENU = [
  NAVIGATION_MENU_ITEMS.TASKS_COUNT,
]
