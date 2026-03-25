import moment from 'moment'

import {
  isDefined,
  isUndefined,
  isEmptyString,
  isFunction,
} from '@leveris/library-utils/common'
import { momentNow } from '@leveris/library-utils/time'
import {
  prolongDownloadTokens,
} from '@leveris/library-download'

import {
  setStorage,
  removeStorage,
} from '@leveris/middleware-side-effect/actions'

import {
  AS_AUTH_TOKEN_KEY,
  AS_AUTH_TOKEN_EXPIRATION,
  AS_AUTH_SESSION,
  AS_RESET_CONTEXT,
  authLoggedOutMsg,
} from '@leveris/platform-auth'

import {
  prolongToken,
  logout,
} from './actions'
import {
  AS_SESSION_SAVE,
  AS_SESSION_REMOVE,
} from './constants'

const TIMERS = {
  PROLONG: 'prolongTimer',
  ACTIVITY: 'activityTimer',
}

/* Threshold of seconds before the expiration prolongation is made */
const PROLONG_THRESHOLD = 60

/* How ofter we check if we are close to expiration date and should prolong */
const PROLONG_CHECK_INTERVAL = 5

const IDLE_TIME_MAX = 3600
const IDLE_TIME_CHECK_INTERVAL = 30

/**
 * Creates redux middleware for session and prolongation
 * @param {Object} sessionConfiguration
 * @returns {Object}
 */
export const createSession = sessionConfiguration => {
  const {
    sessionIdleTime = IDLE_TIME_MAX,
    sessionEndpoints,
  } = sessionConfiguration

  let store
  const timers = {}
  let idleTime = 0

  /**
   * Resets idle time
   * @returns {Number}
   */
  const resetIdle = () => idleTime = 0

  /**
   * Stop timer
   * @param {string} timer
   */
  const stopTimer = timer => {
    if (timers[timer]) {
      clearTimeout(timers[timer])
    }
  }

  /**
   * Start timer
   * @param {string} timer
   * @param {Function} callback
   * @param {Number} time
   * @returns {boolean}
   */
  const startTimer = (timer, callback, time) => {
    if (isFunction(callback)) {
      if (timers[timer]) {
        stopTimer(timer)
      }

      timers[timer] = setInterval(callback, time)
      return true
    }

    return false
  }

  /**
   * Remove session
   */
  const removeSession = () => {
    stopActivity()
    store.dispatch(removeStorage(AS_AUTH_TOKEN_KEY))
    store.dispatch(removeStorage(AS_AUTH_TOKEN_EXPIRATION))
    store.dispatch(removeStorage(AS_AUTH_SESSION))
  }

  /**
   * Starts prolongation timer
   * @param {string} expirationDate
   * @returns {boolean}
   */
  const startProlongTimer = expirationDate => {
    if (isUndefined(expirationDate) || isEmptyString(expirationDate)) {
      return false
    }

    return startTimer(TIMERS.PROLONG, async () => {
      const diff = moment(expirationDate).diff(momentNow(), 'seconds')

      if (diff <= 0) {
        stopTimer(TIMERS.PROLONG)
        store.dispatch(logout(sessionEndpoints, {}, false, false))
        store.dispatch(authLoggedOutMsg())
      } else if (diff <= PROLONG_THRESHOLD) {
        await store.dispatch(prolongToken(sessionEndpoints))
        await store.dispatch(prolongDownloadTokens())
      }
    }, PROLONG_CHECK_INTERVAL * 1000)
  }

  /**
   * Starts user activity timer
   * @param {string} expirationDate
   */
  const startActivity = expirationDate => {
    if (startProlongTimer(expirationDate)) {
      document.addEventListener('mousemove', resetIdle)
      document.addEventListener('keypress', resetIdle)

      startTimer(TIMERS.ACTIVITY, () => {
        idleTime = idleTime + IDLE_TIME_CHECK_INTERVAL

        if (idleTime > sessionIdleTime) {
          stopActivity()
          store.dispatch([
            logout(sessionEndpoints),
            authLoggedOutMsg(),
          ])
        }
      }, IDLE_TIME_CHECK_INTERVAL * 1000)
    }
  }

  /**
   * Stops prolong and activity timer
   */
  const stopActivity = () => {
    stopTimer(TIMERS.PROLONG)
    stopTimer(TIMERS.ACTIVITY)

    document.removeEventListener('mousemove', resetIdle)
    document.removeEventListener('keypress', resetIdle)
  }

  /**
   * Saves store into local clojure to trigger prolongation
   * @param {Object} realStore
   */
  const setStore = realStore => {
    store = realStore
  }

  /**
   * Middleware
   * @param {Object} store
   * @returns {function}
   */
  const middleware = store => next => action => {
    switch (action.type) {
      case AS_SESSION_SAVE: {
        const {
          jwt = {},
          ssid = {},
        } = action

        const {
          value: jwtValue,
          expirationDate: jwtExpirationDate,
        } = jwt

        const {
          value: ssidToken,
        } = ssid

        if (isDefined(jwtValue) && isDefined(jwtExpirationDate)) {
          store.dispatch(setStorage(AS_AUTH_TOKEN_KEY, jwtValue))
          store.dispatch(setStorage(AS_AUTH_TOKEN_EXPIRATION, jwtExpirationDate))

          if (ssidToken) {
            store.dispatch(setStorage(AS_AUTH_SESSION, ssidToken))
          }

          startActivity(jwtExpirationDate)
          break
        } else {
          throw 'Invalid JWT'
        }
      }

      case AS_RESET_CONTEXT: {
        if (action.logout) {
          removeSession()
        }

        break
      }

      case AS_SESSION_REMOVE: {
        removeSession()
      }
    }

    return next(action)
  }

  return {
    setStore,
    startActivity,
    middleware,
  }
}

