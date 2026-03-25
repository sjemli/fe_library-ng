import 'normalize.css/normalize.css'
import '@leveris/library-common/styles/icons'
import '@leveris/library-common/styles/fonts/roboto'
import '@leveris/platform-core/styles/main.scss'

import sessionEndpoints from '@leveris/endpoints-mw-session-bo-session-private-bo'
import { start } from '@leveris/appstore/start'

import ErrorPage from '@leveris/library-error-page'

import {
  formReducer,
} from '@leveris/form'

import {
  middleware as formMiddleware,
} from '@leveris/library-form'

import {
  navigationDropdownReducer,
  navigationDropdownReducerName,
} from '@leveris/library-navigation-dropdown'

import {
  navigationMenuReducer,
  navigationMenuReducerName,
} from '@leveris/library-navigation-menu'

import {
  breadcrumbsReducer,
  REDUCER_NAME as BREAD_CRUMBS_REDUCER_NAME,
} from '@leveris/library-breadcrumbs'

import {
  REDUCER_NAME as TABS_REDUCER_NAME,
  reducer as tabsReducer,
} from '@leveris/library-tabs'

import {
  REDUCER_NAME as MODAL_REDUCER_NAME,
  reducer as modalReducer,
} from '@leveris/library-modal'

import {
  REDUCER_NAME as NOTIFICATIONS_REDUCER_NAME,
  reducer as notificationsReducer,
} from '@leveris/library-notifications'

import {
  REDUCER_NAME as VERTICAL_TABS_REDUCER_NAME,
  verticalTabsReducer,
} from '@leveris/library-vertical-tabs'

import {
  REDUCER_NAME as SEARCH_REDUCER_NAME,
  searchReducer,
} from '@leveris/library-search'

import {
  REDUCER_NAME as LIB_STEPPER_REDUCER_NAME,
  reducer as libStepperReducer,
  middleware as libStepperMiddleware,
} from '@leveris/library-stepper'

import {
  REDUCER_NAME as EVENTS_REDUCER_NAME,
  reducer as eventsReducerName,
} from '@leveris/library-widgets-events-widget'

import {
  middleware as apiMiddleware,
} from '@leveris/platform-api'

import {
  REDUCER_NAME as LIB_DOCUMENT_REDUCER_NAME,
  reducer as libDocumentReducer,
} from '@leveris/library-document'

import {
  REDUCER_NAME as LIB_DOWNLOAD_REDUCER_NAME,
  reducer as libDownloadReducer,
} from '@leveris/library-download'

import {
  REDUCER_NAME as LIB_DOCUMENT_FILE_UPLOADER_REDUCER_NAME,
  reducer as libDocumentFIleUploaderReducer,
} from '@leveris/library-document-files-uploader'

import {
  REDUCER_NAME as LIB_CODELISTS_REDUCER_NAME,
  reducer as libCodelistsReducer,
} from '@leveris/library-codelists'

import {
  reducer as libNavigationTreeReducer,
  REDUCER_NAME as NAVIGATION_TREE_REDUCER_NAME,
} from '@leveris/library-navigation-sidebar'

import shared from './shared'
import paths from './paths'
import MainView from './MainView'

export const defaultConfig = {
  libraryReducers: {
    form: formReducer,
    [navigationDropdownReducerName]: navigationDropdownReducer,
    [navigationMenuReducerName]: navigationMenuReducer,
    [TABS_REDUCER_NAME]: tabsReducer,
    [MODAL_REDUCER_NAME]: modalReducer,
    [BREAD_CRUMBS_REDUCER_NAME]: breadcrumbsReducer,
    [NOTIFICATIONS_REDUCER_NAME]: notificationsReducer,
    [VERTICAL_TABS_REDUCER_NAME]: verticalTabsReducer,
    [SEARCH_REDUCER_NAME]: searchReducer,
    [LIB_STEPPER_REDUCER_NAME]: libStepperReducer,
    [LIB_DOCUMENT_REDUCER_NAME]: libDocumentReducer,
    [EVENTS_REDUCER_NAME]: eventsReducerName,
    [LIB_DOWNLOAD_REDUCER_NAME]: libDownloadReducer,
    [LIB_DOCUMENT_FILE_UPLOADER_REDUCER_NAME]: libDocumentFIleUploaderReducer,
    [LIB_CODELISTS_REDUCER_NAME]: libCodelistsReducer,
    [NAVIGATION_TREE_REDUCER_NAME]: libNavigationTreeReducer,
  },
  shared,
  paths,
  middleware: [
    libStepperMiddleware,
    apiMiddleware,
    formMiddleware,
  ],
  endpoints: [],
  errorComponent: ErrorPage,
  services: [
    { 'name':'MASTER', 'proxy':'/api' },
    { 'name':'ROUTER', 'proxy':'/api/router-bo/api' },
    { 'name':'USERACTIVATION', 'proxy':'/api/mw-user-activation-bo/api' },
    { 'name':'USERSETTING', 'proxy':'/api/mw-user-setting-bo/api' },
    { 'name':'INIT', 'proxy':'/api/init-bo/api' },
    { 'name':'PARTY-BO', 'proxy':'/api/mw-party-bo/api' },
    { 'name':'MW-PAYMENT-BO', 'proxy':'/api/mw-payment-bo/api' },
    { 'name':'OPERATORMANAGER-BO', 'proxy':'/api/mw-operator-manager-bo/api' },
    { 'name':'TASK-BO', 'proxy':'/api/mw-task-bo/api' },
    { 'name':'ASYNCCOMM-BO', 'proxy':'/api/asynccomm-bo/socket' },
    { 'name':'DEPOSIT', 'proxy':'/api/mw-deposit-bo/api' },
    { 'name':'PAYMENTCARD-BO', 'proxy':'/api/mw-payment-card-bo/api' },
    { 'name':'MW-GEN-AML-BO', 'proxy':'/api/mw-aml-bo/api' },
    { 'name':'MW-GEN-APPROVAL-BO', 'proxy':'/api/mw-approval-bo/api' },
    { 'name':'DMS', 'proxy':'/api/mw-dms-bo/api' },
    { 'name':'MW-GEN-CURRENCY-RATE-BO', 'proxy':'/api/mw-currency-rate-bo/api' },
    { 'name':'MW-GEN-NOTIFICATION-BO', 'proxy':'/api/mw-notification-bo/api' },
    { 'name':'MW-GEN-DIRECT-DEBIT-BO', 'proxy':'/api/mw-direct-debit-bo/api' },
    { 'name':'MW-GEN-AGREEMENT-BO', 'proxy':'/api/mw-agreement-bo/api' },
    { 'name':'MW-LOAN-BO', 'proxy':'/api/mw-loan-bo/api' },
    { 'name':'MW-GEN-LOAN-APPLICATION-BO', 'proxy':'/api/mw-loan-application-bo/api' },
    { 'name':'PRODUCT-APPLICATION', 'proxy':'/api/mw-product-application-bo/api' },
    { 'name':'MW-GEN-DICTIONARY-BO', 'proxy':'/api/mw-dictionary-bo/api' },
    { 'name':'COLLATERAL-BO', 'proxy':'/api/mw-collateral-bo/api' },
    { 'name':'MW-GEN-DOCUMENT-GENERATOR-BO', 'proxy':'/api/mw-document-generator-bo/api' },
    { 'name':'MW-GEN-AUTH-BO', 'proxy':'/api/mw-auth-bo/api' },
    { 'name':'MW-GEN-STATEMENT-BO', 'proxy':'/api/mw-statement-bo/api' },
    { 'name':'MW-GEN-FEE-BO', 'proxy':'/api/mw-fee-bo/api' },
    { 'name':'MW-GEN-COMMUNICATION-BO', 'proxy':'/api/mw-communication-bo/api' },
    { 'name':'MW-GEN-INTEREST-RATE-BO', 'proxy':'/api/mw-interest-rate-bo/api' },
    {
      'name':'MW-LDB-DEPOSIT-PRODUCT-CONFIGURATION-BO',
      'proxy':'/api/mw-deposit-product-configuration-bo/api',
    },
    {
      'name':'MW-GEN-SETTINGS-ADMINISTRATION-BO',
      'proxy':'/api/mw-settings-administration-bo/api',
    },
    {
      'name':'MW_GEN_LENDER_BO',
      'proxy':'/api/mw-lender-bo/api',
    },
  ],
  session: {
    sessionEndpoints,
  },
}

export default (config = {}) => {
  const {
    app: App = MainView,
  } = config

  start({
    ...defaultConfig,
    ...config,
    libraryReducers: {
      ...(config.libraryReducers || {}),
      ...defaultConfig.libraryReducers,
    },
    paths: {
      ...(config.paths || {}),
      ...defaultConfig.paths,
    },
  }, App)
}

