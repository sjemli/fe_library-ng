import {
  setContextResetRedirect,
  resetContext,
  authLoggedOutMsg,
} from './actions'

import {
  AS_AUTH_LOGGED_OFF_NOTIFICATION_ID,
  AS_AUTH_TOKEN_EXPIRATION,
  AS_AUTH_TOKEN_KEY,
  AS_RESET_CONTEXT,
  AS_AUTH_SESSION,
} from './constants'

import {
  isAuthenticated,
  getSessionId,
  getToken,
  getTokenExpiration,
  getContextResetRedirect,
} from './utils'

export {
  setContextResetRedirect,
  resetContext,
  authLoggedOutMsg,
  isAuthenticated,
  getSessionId,
  getToken,
  getTokenExpiration,
  getContextResetRedirect,
  AS_AUTH_LOGGED_OFF_NOTIFICATION_ID,
  AS_AUTH_TOKEN_EXPIRATION,
  AS_AUTH_TOKEN_KEY,
  AS_AUTH_SESSION,
  AS_RESET_CONTEXT,
}
