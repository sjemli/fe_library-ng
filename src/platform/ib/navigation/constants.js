import React from 'react'

import partyEndpoints from '@leveris/endpoints-mw-party-ib-party-user-ib'
import authEndpoints from '@leveris/endpoints-mw-auth-ib-auth-public-ib'
import passwordPrivateEndpoints from '@leveris/endpoints-mw-password-ib-password-private-ib'
import passwordPublicEndpoints from '@leveris/endpoints-mw-password-ib-password-public-ib'
import FormattedMessage from '@leveris/library-formatted-message'
import Module from '@leveris/library-module'
import commonMessages from '@leveris/library-common/messages/common'
import {
  NAVIGATION_DROPDOWN_ID as DROPDOWN_ID,
} from '@leveris/library-navigation-dropdown/constants'

import {
  LDB_LOGIN,
  IB_SETTINGS_MODULE,
  IB_COMMUNICATION_MODULE,
  IB_INBOX_MESSAGES_COUNT_VIEW,
  IB_USER_SETTINGS_MODULE,
  IB_PRIVACY_MODULE,
  IB_PRIVACY_CONSENTS_VIEW,
} from '../constants'
import messages from './messages'
import { createModulePath } from './utils'
import { LDB_BO_USER_SETTINGS } from '@leveris/platform-backoffice/constants/modules'

export const PATH_NAMES = {
  DASHBOARD: 'dashboard',
  LOGOUT: 'logout',
  LOGIN: 'login',
  SETTINGS: 'settings',
  INBOX: 'inbox',
  USER_ACTIVATION: 'userActivation',
  FORGOTTEN_PASSWORD: 'forgottenPassword',
  FORGOTTEN_PASSWORD_UNLOCK: 'forgottenPasswordUnlock',
  CHANGE_PASSWORD: 'changePassword',
  DEPOSITS: 'deposits',
  CONSENTS: 'consents',
}

export const NAVIGATION_DROPDOWN_ID = DROPDOWN_ID

export const NAVIGATION_ITEMS = {
  HOME: 'home',
  INBOX: 'inbox',
  LOGOUT: 'logout',
  SETTINGS: 'settings',
  CHANGE_PASSWORD: 'changePassword',
  CONSENTS: 'consents',
}

export const NAVIGATION_MENU_ITEMS = {
  HOME: {
    id: NAVIGATION_ITEMS.HOME,
    link: PATH_NAMES.DASHBOARD,
    title: <FormattedMessage {...messages.home} />,
    priority: 50,
  },
  LOGOUT: {
    id: NAVIGATION_ITEMS.LOGOUT,
    link: PATH_NAMES.LOGOUT,
    title: <FormattedMessage {...commonMessages.logout} />,
  },
  MESSAGES_COUNT: {
    id: NAVIGATION_ITEMS.INBOX,
    link: PATH_NAMES.INBOX,
    module: IB_COMMUNICATION_MODULE,
    title: (
      <Module
        name={IB_COMMUNICATION_MODULE}
        view={IB_INBOX_MESSAGES_COUNT_VIEW}
        options={{
          title: <FormattedMessage {...messages.inboxMessages} />,
        }}
      />
    ),
  },
  CHANGE_PASSWORD: {
    id: NAVIGATION_ITEMS.CHANGE_PASSWORD,
    link: PATH_NAMES.CHANGE_PASSWORD,
    module: IB_USER_SETTINGS_MODULE,
    title: <FormattedMessage {...messages.changePassword} />,
  },
  SETTINGS: {
    id: NAVIGATION_ITEMS.SETTINGS,
    link: PATH_NAMES.SETTINGS,
    module: IB_SETTINGS_MODULE,
    title: <FormattedMessage {...messages.settings} />,
  },
  CONSENTS: {
    id: NAVIGATION_ITEMS.CONSENTS,
    link: PATH_NAMES.CONSENTS,
    module: IB_PRIVACY_MODULE,
    title: <FormattedMessage {...messages.consents} />,
  },
}

const LDB_USER_ACTIVATION = 'ldb_useractivation'

export const PATHS = {
  DASHBOARD: {
    [PATH_NAMES.DASHBOARD]: {
      path: '/',
      exact: true,
    },
  },
  LOGOUT: {
    [PATH_NAMES.LOGOUT]: {
      path: '/logout',
    },
  },
  LOGIN: {
    [PATH_NAMES.LOGIN]: createModulePath(
      LDB_LOGIN,
      '/'
    ),
  },
  USER_ACTIVATION: {
    [PATH_NAMES.USER_ACTIVATION]: createModulePath(
      LDB_USER_ACTIVATION,
      '/account/activate'
    ),
  },
  FORGOTTEN_PASSWORD: {
    [PATH_NAMES.FORGOTTEN_PASSWORD]: createModulePath(
      LDB_USER_ACTIVATION,
      '/forgotten-password',
      'forgottenPassword',
      {
        passwordPublicEndpoints,
        passwordPrivateEndpoints,
        authEndpoints,
      }
    ),
  },
  FORGOTTEN_PASSWORD_UNLOCK: {
    [PATH_NAMES.FORGOTTEN_PASSWORD_UNLOCK]: createModulePath(
      LDB_USER_ACTIVATION,
      '/forgotten-password/unlock',
      'unlock',
    ),
  },
  CHANGE_PASSWORD: {
    [PATH_NAMES.CHANGE_PASSWORD]: createModulePath(
      LDB_BO_USER_SETTINGS,
      '/change-password',
      undefined,
      {
        passwordEndpoints: passwordPrivateEndpoints,
        partyEndpoints,
      }
    ),
  },
  CONSENTS: {
    [PATH_NAMES.CONSENTS]: createModulePath(
      IB_PRIVACY_MODULE,
      '/consents',
      IB_PRIVACY_CONSENTS_VIEW,
    ),
  },
}
