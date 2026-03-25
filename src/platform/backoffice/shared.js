import Pending from '@leveris/library-pending'
import AccessDenied from '@leveris/library-access-denied'
import {
  DATE_FORMATS_KEY,
  DATE_FORMAT_SHORT_KEY,
  DATE_FORMAT_LONG_KEY,
} from '@leveris/library-common/constants/general'
import { APP_CONTEXT, LIBRARY_DOWNLOAD } from '@leveris/library-common/constants/shared'
import {
  INJECT_LOCALE_CONFIG,
} from '@leveris/platform-i18n/constants'
import { AS_CONFIG_ACCESS_DENIED } from '@leveris/platform-router'
import dmsEndpoints from '@leveris/endpoints-mw-dms-bo-dms-bo'

import {
  LIB_SHARED_KEY,
} from '@leveris/platform-shared'
import {
  LIB_SHARED_NAVIGATION,
} from '@leveris/platform-navigation'

import LoginFormLayout from '@leveris/platform-core/LoginFormLayout'
import ForgottenPasswordFormLayout from '@leveris/platform-core/ForgottenPasswordFormLayout'
import SetPasswordForm from './ActivationForms/SetPasswordForm'
import AuthUsernameForm from './ActivationForms/AuthUsernameForm'
import {
  NAVIGATION_ITEMS,
  NAVIGATION_DROPDOWN_ID,
  PATH_NAMES,
  LEFT_DROPDOWN_ITEMS,
  RIGHT_DROPDOWN_ITEMS,
} from './navigation/constants'
import {
  GEN_BO_PAYMENTCARD,
  LDB_BO_ADMINISTRATION,
  LDB_BO_TASKS,
  LDB_LOGIN,
  LDB_BO_SINGLE_VIEW_OF_CUSTOMER,
  LDB_BO_PAYMENTS,
  GEN_BO_ONBOARDING,
  LDB_USER_ACTIVATION,
  GEN_BO_DEPOSIT,
  LDB_BO_USER_SETTINGS,
  GEN_BO_AML,
  GEN_BO_LOAN_MANAGER,
  GEN_BO_DIRECT_DEBIT,
  GEN_BO_CARD_TOP_UP,
  GEN_BO_UNDERWRITER,
} from './constants/modules'

const NAVIGATION_MENUS_ITEMS = {
  [NAVIGATION_DROPDOWN_ID.LEFT]: LEFT_DROPDOWN_ITEMS,
  [NAVIGATION_DROPDOWN_ID.RIGHT]: RIGHT_DROPDOWN_ITEMS,
  [NAVIGATION_DROPDOWN_ID.RESPONSIVE]: {
    ...LEFT_DROPDOWN_ITEMS,
    ...RIGHT_DROPDOWN_ITEMS,
  },
}

export default {
  [LIB_SHARED_KEY.CONFIG]: {
    [DATE_FORMATS_KEY]: {
      [DATE_FORMAT_SHORT_KEY]: 'D. M. ',
      [DATE_FORMAT_LONG_KEY]: 'l',
    },
    [INJECT_LOCALE_CONFIG]: {
      'en-US': () => {
        return import('@leveris/library-common/intl/json/en-US.json')
      },
    },
    [AS_CONFIG_ACCESS_DENIED]: AccessDenied,
    [APP_CONTEXT]: 'BO',
    [LIBRARY_DOWNLOAD]: {
      dmsEndpoints,
    },
    // add navigation menu items
    [LIB_SHARED_NAVIGATION]: NAVIGATION_MENUS_ITEMS,
  },
  public: {
    [LDB_LOGIN]: {
      loginFormLayout: LoginFormLayout,
      forgottenPasswordPath: PATH_NAMES.FORGOTTEN_PASSWORD,
    },
    [LDB_USER_ACTIVATION]: {
      setPasswordForm: SetPasswordForm,
      forgottenPasswordFormLayout: ForgottenPasswordFormLayout,
      stepForms: {
        USERNAME: AuthUsernameForm,
      },
      pending: Pending,
    },
  },
  private: {
    [GEN_BO_LOAN_MANAGER]: {
      dropdownItem: NAVIGATION_ITEMS.GEN_LOAN_MANAGER,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [GEN_BO_ONBOARDING]: {
      dropdownItem: NAVIGATION_ITEMS.ONBOARDING,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [LDB_BO_ADMINISTRATION]: {
      dropdownItem: NAVIGATION_ITEMS.ADMINISTRATION,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [GEN_BO_PAYMENTCARD]: {
      dropdownItem: NAVIGATION_ITEMS.PAYMENTCARD,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [LDB_BO_TASKS]: {
      dropdownItem: NAVIGATION_ITEMS.TASKS,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [LDB_BO_SINGLE_VIEW_OF_CUSTOMER]: {
      dropdownItem: NAVIGATION_ITEMS.SINGLE_VIEW_OF_CUSTOMER,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [LDB_BO_PAYMENTS]: {
      dropdownItem: NAVIGATION_ITEMS.PAYMENTS,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [GEN_BO_DEPOSIT]: {
      dropdownItem: NAVIGATION_ITEMS.DEPOSITS,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [LDB_BO_USER_SETTINGS]: {
      dropdownItem: NAVIGATION_ITEMS.USER_SETTINGS,
      dropdownId: NAVIGATION_DROPDOWN_ID.RIGHT,
    },
    //AML module is hidden under Payments module and has no left menu item
    [GEN_BO_AML]: {
      dropdownItem: NAVIGATION_ITEMS.PAYMENTS,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [GEN_BO_DIRECT_DEBIT]: {
      dropdownItem: NAVIGATION_ITEMS.DIRECT_DEBIT,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [GEN_BO_CARD_TOP_UP]: {
      dropdownItem: NAVIGATION_ITEMS.CARD_TOP_UP,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
    [GEN_BO_UNDERWRITER]: {
      dropdownItem: NAVIGATION_ITEMS.UNDERWRITING,
      dropdownId: NAVIGATION_DROPDOWN_ID.LEFT,
    },
  },
}
