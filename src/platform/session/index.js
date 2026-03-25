import {
  saveSession,
  removeSession,
  logout,
  prolongToken,
} from './actions'

import {
  AS_AUTH_SELF_LOGOUT_NOTIFICATION_ID,
  AS_SESSION_PROLONG_SUCCESS,
} from './constants'

import {
  createSession,
} from './middleware'

export {
  saveSession,
  removeSession,
  createSession,
  logout,
  prolongToken,
  AS_AUTH_SELF_LOGOUT_NOTIFICATION_ID,
  AS_SESSION_PROLONG_SUCCESS,
}
