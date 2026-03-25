import authEndpoints from '@leveris/endpoints-mw-auth-ib-auth-public-ib'
import passwordEndpoints from '@leveris/endpoints-mw-password-ib-password-public-ib'
/* eslint-disable-next-line max-len */
import userActivationEndpoints from '@leveris/endpoints-mw-user-activation-ib-user-activation-public-ib'

import {
  PATHS,
  PATH_NAMES,
  createModulePath,
} from '@leveris/platform-ib/navigation'

import {
  IB_ACTIVATION_MODULE,
  IB_SIGNUP_VIEW_NAME,
  IB_CLIENT_ONBOARDING_PROCESS,
  IB_CLIENT_ONBOARDING_PROCESS_CHANNEL,
  IB_MOBILE_LOGIN_PATH,
  IB_PAYMENTCARD_MODULE,
  IB_DEPOSIT_MODULE,
  IB_LOAN_MANAGER_MODULE,
  IB_SETTINGS_MODULE,
  IB_COMMUNICATION_MODULE,
  IB_INBOX_MESSAGES_VIEW,
} from './constants'

export default {
  root: {
    path: '/:activeLanguage',
    subroutes: {
      [PATH_NAMES.USER_ACTIVATION]: createModulePath(
        IB_ACTIVATION_MODULE,
        '/account/activate',
        IB_SIGNUP_VIEW_NAME,
        {
          definitionCode: IB_CLIENT_ONBOARDING_PROCESS,
          channel: IB_CLIENT_ONBOARDING_PROCESS_CHANNEL.WEB,
          shouldStartProcess: true,
          authEndpoints,
          passwordEndpoints,
          userActivationEndpoints,
        }
      ),
      userActivationPrivate: createModulePath(
        IB_ACTIVATION_MODULE,
        '/',
        IB_SIGNUP_VIEW_NAME,
      ),
      mobileActivation: createModulePath(
        IB_ACTIVATION_MODULE,
        '/account/mobile-activate',
        IB_SIGNUP_VIEW_NAME,
        {
          definitionCode: IB_CLIENT_ONBOARDING_PROCESS,
          channel: IB_CLIENT_ONBOARDING_PROCESS_CHANNEL.MOBILE,
          shouldStartProcess: true,
          authEndpoints,
          passwordEndpoints,
          userActivationEndpoints,
        }
      ),
      settings: createModulePath(
        IB_SETTINGS_MODULE,
        '/settings',
      ),
      expired: {
        path: '/expired',
        exact: true,
      },
      ...PATHS.LOGOUT,
      dashboard: {
        path: '/',
      },
      applications: {
        path: '/new-product',
        exact: true,
      },
      [PATH_NAMES.FORGOTTEN_PASSWORD]: createModulePath(
        IB_ACTIVATION_MODULE,
        '/forgotten-password',
        'unlock',
        {
          authEndpoints,
          passwordEndpoints,
          userActivationEndpoints,
        }
      ),
      ...PATHS.FORGOTTEN_PASSWORD_UNLOCK,
      ...PATHS.FORGOTTEN_PASSWORD,
      ...PATHS.CHANGE_PASSWORD,
      mobileLogin: {
        path: `/${IB_MOBILE_LOGIN_PATH}/`,
        exact: true,
      },
      login: {
        path: '/',
      },
      [PATH_NAMES.DEPOSITS]: createModulePath(IB_DEPOSIT_MODULE, '/deposit/:idProduct'),
      cards: createModulePath(IB_PAYMENTCARD_MODULE, '/cards'),
      loans: createModulePath(IB_LOAN_MANAGER_MODULE, '/loans'),
      inbox: createModulePath(
        IB_COMMUNICATION_MODULE,
        '/inbox',
        IB_INBOX_MESSAGES_VIEW
      ),
      ...PATHS.CONSENTS,
    },
  },
}
