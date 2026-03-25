export const ERROR_CATEGORY = {
  MODULE: 'module_error',
  MODULE_LOAD: 'module_load_error',
  LOCALISATION_LOAD: 'localisation_load_error',
  APP: 'app_error',
  API: 'api_error',
  GENERAL: 'general_error',
  FORM: 'form_error',
  WEBSOCKET: 'websocket',
  ROUTER: 'router_error',
}

export const LOG_LEVEL = {
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
  DEBUG: 'debug',
}

import {
  STATUS_CODES,
  API_CANCELED_REQUEST,
} from '@leveris/library-common/constants/api'
import { prefixedRelativeUrl, isFunction, isEmptyString, isDefined } from './common'

const appHistory = []

/**
 * Wrap functions to catch errors and report
 *
 * More information why we need to use this for handlers can be found here
 * @see https://jaketrent.com/post/react-error-boundaries-event-handlers/
 * @param {function} handler Binded function
 * @param {*} obj The value to be passed as the this parameter to
 * the target function when the bound function is called.
 * The value is ignored if the bound function is constructed using the new operator.
 * @param {*} initArgs Arguments to prepend to arguments
 * provided to the bound function when invoking the target function.
 * @returns {function}
 */
export const bindFunction = (handler, obj, ...initArgs) => {
  return ((...args) => {
    try {
      return handler.apply(obj, initArgs.concat(args))
    } catch (error) {
      if (isFunction(obj.setState)) {
        obj.setState(() => { throw error })
      } else {
        if (process.env.NODE_ENV === 'development') {
          // eslint-disable-next-line no-console
          console.error('You should use bindHandler only on component instance!')
        }
      }
    }
  })
}

/**
 * Install unhandled error catcher
 */
export const catchUnhandledRejections = () => {
  window.addEventListener('unhandledrejection', event => {
    event.preventDefault()

    const error = event.reason
      ? event.reason
      : (event.detail && event.detail.reason)

    if (!error) {
      reportError(
        ERROR_CATEGORY.GENERAL,
        'Unknown rejection error',
        undefined,
        { eventType: event.constructor.toString() }
      )
    }

    if (error.body && error.body.statusCode) {
      const {
        body = {},
      } = error

      const {
        statusCode,
        [API_CANCELED_REQUEST]: canceledRequest,
      } = body

      if (canceledRequest) {
        return
      }

      if (statusCode) {
        if (
          statusCode === STATUS_CODES.NOT_FOUND
          || statusCode >= STATUS_CODES.SERVER_ERROR
        ) {
          reportError(
            ERROR_CATEGORY.API,
            error.message,
            error.stack,
            body,
          )
        }
      } else {
        reportError(
          ERROR_CATEGORY.API,
          error.message,
          error.stack,
        )
      }
    } else {
      reportError(
        ERROR_CATEGORY.GENERAL,
        error.message,
        error.stack
      )
    }
  })
}

/**
 * Log error to server
 * @param {string} body
 * @returns {Promise}
 */
export const logErrorToServer = body => {
  return fetch(prefixedRelativeUrl('/sys/log'), {
    method: 'post',
    headers: {
      'content-type': 'application/json',
    },
    body,
  }).catch(() => {})
}

/**
 * Report error to server
 * @param {ERROR_CATEGORY} category
 * @param {string} message
 * @param {Object|string} stack
 * @param {Object} data
 * @param {string} level
 */
export const reportError = (category, message, stack, data, level = LOG_LEVEL.ERROR) => {
  const dev = process.env.NODE_ENV === 'development'

  if (dev) {
    /* eslint-disable no-console */
    console.groupCollapsed(
      `%cError %c${category}`,
      'color: red',
      'color: #a81717'
    )
    console.error(message)
    if (stack) {
      console.error(stack)
    }
    if (data) {
      console.error(data)
    }
    console.groupEnd()
    /* eslint-enable no-console */
  } else {
    try {
      const maskedData = maskToken(data)
      let additionalData = maskedData

      if (category === ERROR_CATEGORY.API) {
        const {
          request = {},
        } = data

        const {
          body = {},
        } = request

        if (body && body.indexOf && body.indexOf('PWD') !== -1) {
          additionalData = {
            ...maskedData,
            request: {
              ...request,
              body: '*** SENSITIVE INFORMATION ***',
            },
          }
        }
      }

      const {
        location,
      } = window || {}

      const payload = JSON.stringify({
        category,
        level,
        data: {
          message,
          stack,
          data: additionalData,
          browser: navigator.userAgent,
          location: hideQueryParamsData(location),
          version: process.env.APP_VERSION,
        },
      })

      logErrorToServer(payload)
    } catch (err) {
      if (dev) {
        console.error('Application Fatal Error', err) // eslint-disable-line no-console
      }
    }
  }
}

/**
 * Expose middleware to remember the action and the state
 * We save last ten states and actions so we can log them to the server
 * if an error happens
 *
 * @param {Object} store
 *
 * @returns {function}
 */
export const errorLoggerMiddleware = store => next => action => {
  appHistory.unshift({
    state: store.getState(),
    action,
  })

  if (appHistory.length > 50) {
    appHistory.pop()
  }

  if (appHistory.length > 2) {
    delete appHistory[2].state
  }

  return next(action)
}

/**
 * Hide sensitive data from query params
 * @param {Object} location
 * @return {String}
 */
export const hideQueryParamsData = location => {
  const {
    href: locationPath = '',
    search = '',
  } = location

  if (isEmptyString(search)) {
    return locationPath
  }

  const queryParams = search.split('&')

  const anonymousQueryParams = queryParams.reduce((acc, query) => {
    const [key, value] = query.split(/=(.+)/) //split on the first occurance of '=' sign

    const updatedValue = isDefined(value)
      ? value.length > 2
        ? `=${value.charAt(0)}***${value.charAt(value.length - 1)}`
        : '=***'
      : ''
    const updatedQueryParam = `${key}${updatedValue}`
    return acc
      ? `${acc}&${updatedQueryParam}`
      : updatedQueryParam
  },
  undefined)

  return locationPath.replace(queryParams.join('&'), anonymousQueryParams)
}

/**
 * Mask token
 * @param {Object} [data={}]
 * @return {Object}
 */
export const maskToken = (data = {}) => {
  const {
    request = {},
    request: {
      headers = {},
      headers: {
        authorization = '',
      } = {},
    } = {},
  } = data

  if (authorization.startsWith('Bearer')) {
    return {
      ...data,
      request: {
        ...request,
        headers: {
          ...headers,
          authorization: 'Bearer ***',
        },
      },
    }
  }

  return data
}
