import moment from 'moment'

import sessionEndpoints from '@leveris/endpoints-mw-session-ib-session-private-ib'
import { isIE } from '@leveris/library-utils/common'

import {
  formReducer,
} from '@leveris/form'

import {
  REDUCER_NAME as NOTIFICATIONS_REDUCER_NAME,
  reducer as notificationsReducer,
} from '@leveris/library-notifications'

import {
  REDUCER_NAME as MODAL_REDUCER_NAME,
  reducer as modalReducer,
} from '@leveris/library-modal'

import {
  REDUCER_NAME as TABS_REDUCER_NAME,
  reducer as tabsReducer,
} from '@leveris/library-tabs'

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
  reducer as ldbLibFormReducer,
  REDUCER_NAME as LDB_LIB_FORM,
  middleware as formMiddleware,
} from '@leveris/library-form'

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
  REDUCER_NAME as LIB_DOWNLOAD_REDUCER_NAME,
  reducer as libDownloadReducer,
} from '@leveris/library-download'

import {
  REDUCER_NAME as LIB_DOCUMENT_FILE_UPLOADER_REDUCER_NAME,
  reducer as libDocumentFileUploaderReducer,
} from '@leveris/library-document-files-uploader'

import {
  REDUCER_NAME as LIB_CODELISTS_REDUCER_NAME,
  reducer as libCodelistsReducer,
} from '@leveris/library-codelists'

import {
  REDUCER_NAME as LIB_DOCUMENT_REDUCER_NAME,
  reducer as libDocumentReducer,
} from '@leveris/library-document'

import obsoleteFormMiddleware from '@leveris/appstore/middleware/form'
import {
  middleware as apiMiddleware,
} from '@leveris/platform-api'

import shared from './shared'
import paths from './paths'

import endpoints, {
  NAME as ENDPOINTS_NAME,
} from './endpoints'
import {
  MODULE_NAME,
} from './config'
import reducer from './reducer'

export const defaultConfig = {
  setupLoacales: async () => {
    moment.locale('en-US')

    if (isIE()) {
      await import('intl/locale-data/jsonp/en-US.js')
    }

    return {
      defaultLanguage: 'en',
      defaultLanguageLocale: 'en-US',
    }
  },
  libraryReducers: {
    form: formReducer,
    [navigationDropdownReducerName]: navigationDropdownReducer,
    [navigationMenuReducerName]: navigationMenuReducer,
    [NOTIFICATIONS_REDUCER_NAME]: notificationsReducer,
    [MODAL_REDUCER_NAME]: modalReducer,
    [TABS_REDUCER_NAME]: tabsReducer,
    [BREAD_CRUMBS_REDUCER_NAME]: breadcrumbsReducer,
    [LDB_LIB_FORM]: ldbLibFormReducer,
    [LIB_STEPPER_REDUCER_NAME]: libStepperReducer,
    [SEARCH_REDUCER_NAME]: searchReducer,
    [LIB_DOWNLOAD_REDUCER_NAME]: libDownloadReducer,
    [LIB_DOCUMENT_FILE_UPLOADER_REDUCER_NAME]: libDocumentFileUploaderReducer,
    [LIB_CODELISTS_REDUCER_NAME]: libCodelistsReducer,
    [LIB_DOCUMENT_REDUCER_NAME]: libDocumentReducer,
  },
  shared,
  paths,
  middleware: [
    apiMiddleware,
    obsoleteFormMiddleware,
    libStepperMiddleware,
    formMiddleware,
  ],
  endpoints: [
    {
      name: ENDPOINTS_NAME,
      endpoints,
    },
  ],
  reducers: {
    [MODULE_NAME]: reducer,
  },
  services: [
    {
      'name' : 'MASTER',
      'proxy' : '/api',
    },
    {
      'name': 'ROUTER',
      'proxy' : '/api/router-ib/api',
    },
    {
      'name' : 'INIT',
      'proxy' : '/api/init-ib/api',
    },
    {
      'name': 'USERACTIVATION',
      'proxy': '/api/mw-user-activation-ib/api',
    },
    {
      'name': 'USERSETTING',
      'proxy': '/api/mw-user-setting-ib/api',
    },
    {
      'name': 'PRODUCT-APPLICATION',
      'proxy': '/api/mw-product-application-ib/api',
    },
    {
      'name': 'DEPOSIT',
      'proxy': '/api/mw-deposit-ib/api',
    },
    {
      'name': 'JUMIO_IB',
      'proxy': '/api/mw-jumio-ib/api',
    },
    {
      'name': 'PAYMENT-CARD-IB',
      'proxy': '/api/mw-payment-card-ib/api',
    },
    {
      'name': 'DMS',
      'proxy': '/api/mw-dms-ib/api',
    },
    {
      'name': 'ASYNCCOMM-IB',
      'proxy': '/api/mw-asynccomm-ib/socket',
    },
    {
      'name': 'AGREEMENT-IB',
      'proxy': '/api/mw-agreement-ib/api',
    },
    {
      'name': 'MW-AUTH',
      'proxy': '/api/mw-auth-ib/api',
    },
    {
      'name': 'MW-GEN-LOAN-APPLICATION-IB',
      'proxy': '/api/mw-loan-application-ib/api',
    },
    {
      'name': 'MW-GEN-LOAN-IB',
      'proxy': '/api/mw-loan-ib/api',
    },
    {
      'name': 'MW-GEN-STATEMENT-IB',
      'proxy': '/api/mw-statement-ib/api',
    },
  ],
  session: {
    sessionEndpoints,
  },
}

export default defaultConfig
