import { addNotification } from '@leveris/library-notifications'

import { resetContext } from '@leveris/platform-auth'
import { callApi } from '@leveris/platform-api'

import {
  AS_AUTH_SELF_LOGOUT_NOTIFICATION_ID,
  AS_SESSION_SAVE,
  AS_SESSION_REMOVE,
  AS_SESSION_PROLONG_SUCCESS,
} from './constants'

/**
 * set session data action creator
 *
 * @param {Object} jwt - JWT token proving identity
 * @param {?Object} ssid - SSID
 *
 * @returns {Object}
 */
export const saveSession = (jwt, ssid) => ({
  type: AS_SESSION_SAVE,
  jwt,
  ssid,
})

/**
 * remove session action creator
 *
 * @returns {Object}
 */
export const removeSession = () => ({
  type: AS_SESSION_REMOVE,
})

/**
 * sets new JWT token under SYSTEM agenda (new user just logged in) and emits
 * request for available modules
 *
 * @param {Object} jwt - JWT token proving identity
 * @param {Object} ssid - SSID
 * @returns {function}
 */
export const setSession = (jwt, ssid) => [
  saveSession(jwt, ssid),
  resetContext(),
]

/**
 * Logout action
 *
 * @param {Object} endpoints
 * @param {Object} options
 * @param {Object} notification
 * @param {boolean} remote
 * @returns {function}
 */
export const logout = (
  endpoints,
  /* eslint-disable-next-line no-unused-vars */
  options = {},
  notification,
  remote = true
) => ([
  remote && callApi(
    { endpoint: endpoints.postSessionsLogout }
  ),
  resetContext(true),
  notification && addNotification(notification, AS_AUTH_SELF_LOGOUT_NOTIFICATION_ID),
].filter(Boolean))

/**
 * Prolong token
 *
 * @param {Object} endpoints
 * @returns {function}
 */
export const prolongToken = endpoints => callApi({
  endpoint: endpoints.postSessionsProlong,
  actions: {
    success: [
      ({ token }) => saveSession(token),
      AS_SESSION_PROLONG_SUCCESS,
    ],
  },
})

/**
 * Creates an action to get service token
 *
 * @returns {Object} redux action
 */
export const generateServiceTicket = () => callApi({
  endpoint: {
    path: `${process.env.ROUTER_SERVICE_PREFIX}/private/ticket/generateServiceTicket`,
  },
})
