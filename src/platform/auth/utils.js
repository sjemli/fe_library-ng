import { isNil, prefixedRelativeUrl } from '@leveris/library-utils/common'
import storage from '@leveris/library-utils/storage'

import {
  REDUCER_NAME as AGENDA_REDUCER_NAME,
} from '@leveris/platform-agendas/reducer'
import {
  AS_AGENDA_SYSTEM,
} from '@leveris/platform-agendas/constants'

import {
  AS_AUTH_TOKEN_KEY,
  AS_AUTH_TOKEN_EXPIRATION,
  AS_AUTH_SESSION,
  AS_AUTH_CONTEXT_RESET_REDIRECT,
} from './constants'

/**
 * Returns session id
 *
 * @returns {string?}
 */
export const getSessionId = () => storage.get(AS_AUTH_SESSION)

/**
 * Returns token if present
 *
 * @returns {string?}
 */
export const getToken = () => storage.get(AS_AUTH_TOKEN_KEY)

/**
 * Returns token if present
 *
 * @returns {string?}
 */
export const getTokenExpiration = () => storage.get(AS_AUTH_TOKEN_EXPIRATION)

/**
 * Returns true if user is authenticated (token is present)
 *
 * @returns {boolean}
 */
export const isAuthenticated = () => !isNil(getToken())

/**
 * Return link for redirect after logout and reset context
 * @param {Object} state Redux state
 * @return {string}
 */
export const getContextResetRedirect = state => state.root[AGENDA_REDUCER_NAME].getIn(
  [
    AS_AGENDA_SYSTEM,
    AS_AUTH_CONTEXT_RESET_REDIRECT,
  ],
  prefixedRelativeUrl()
)
