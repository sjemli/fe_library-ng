import { PATH_NAMES } from '@leveris/platform-ib/navigation'
import ExpiredPage from '@leveris/library-expired'
import {
  DATE_FORMATS_KEY,
  DATE_FORMAT_SHORT_KEY,
  DATE_FORMAT_LONG_KEY,
} from '@leveris/library-common/constants/general'
import {
  INJECT_LOCALE_CONFIG,
} from '@leveris/platform-i18n/constants'
import { APP_CONTEXT, LIBRARY_DOWNLOAD } from '@leveris/library-common/constants/shared'
import dmsEndpoints from '@leveris/endpoints-mw-dms-ib-dms-ib'

import ForgottenPasswordFormLayout from './ForgottenPasswordFormLayout'
import LoginFormLayout from './LoginFormLayout'
import SignUpForm from './SignUpForm'
import SignUpCustomStep from './SignUpCustomStep'
import VerifyPhonePage from './VerifyPhonePage'
import VerifyEmailPage from './VerifyEmailPage'
import SetPasswordForm from './SetPasswordForm'
import AuthUsernameForm from './ActivationForms/AuthUsernameForm'
import AccountApplication from './SignUpAccountApplication'
import { ALLOWED_LANGUAGES } from './config'
import {
  NAVIGATION_ITEMS,
  NAVIGATION_DROPDOWN_ID,
} from './navigation'
import {
  IB_LOGIN_MODULE,
  IB_ACTIVATION_MODULE,
  IB_SETTINGS_MODULE,
} from './constants'

export default {
  config: {
    [DATE_FORMATS_KEY]: {
      [DATE_FORMAT_SHORT_KEY]: 'D. M. ',
      [DATE_FORMAT_LONG_KEY]: 'l',
    },
    [INJECT_LOCALE_CONFIG]: {
      'en-US': () => {
        return import('@leveris/library-common/intl/json/en-US.json')
      },
    },
    allowedLanguages: ALLOWED_LANGUAGES,
    [APP_CONTEXT]: 'IB',
    [LIBRARY_DOWNLOAD]: {
      dmsEndpoints,
    },
  },
  public: {
    [IB_LOGIN_MODULE]: {
      loginFormLayout: LoginFormLayout,
      forgottenPasswordPath: PATH_NAMES.FORGOTTEN_PASSWORD,
    },
    [IB_ACTIVATION_MODULE]: {
      signUpForm: SignUpForm,
      signUpCustomStep: SignUpCustomStep,
      verifyEmail: VerifyEmailPage,
      verifyPhone: VerifyPhonePage,
      setPasswordForm: SetPasswordForm,
      forgottenPasswordFormLayout: ForgottenPasswordFormLayout,
      expired: ExpiredPage,
      stepForms: {
        PWD: SetPasswordForm,
        USERNAME: AuthUsernameForm,
        LDAPUSERNAME: AuthUsernameForm,
        LDAPPWD: SetPasswordForm,
        SMS: VerifyPhonePage,
        EMAIL: VerifyEmailPage,
        AUTH_SMS: VerifyPhonePage,
        AUTH_EMAIL: VerifyEmailPage,
      },
    },
  },
  private: {
    [IB_ACTIVATION_MODULE]: {
      signUpForm: SignUpForm,
      signUpCustomStep: SignUpCustomStep,
      applicationStep: AccountApplication,
    },
    [IB_SETTINGS_MODULE]: {
      dropdownItem: NAVIGATION_ITEMS.SETTINGS,
      dropdownId: NAVIGATION_DROPDOWN_ID.RIGHT,
    },
  },
}
