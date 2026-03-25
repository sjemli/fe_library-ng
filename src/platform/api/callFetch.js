import { isDefined, isFunction } from '@leveris/library-utils/common'
import ApiError from './apiError'

const CONTENT_TYPE_PARSERS = {
  'json': response => response.json(),
  'blob': response => response.blob(),
}

/**
 * returns content type
 *
 * @param {Headers|Object} headers - content type
 * @param {Response} response
 * @param {string} [overrideSuccessType]
 *
 * @returns {(string|undefined)}
 */
export const parseResponse = (headers, response, overrideSuccessType) => {
  const headerContentType = getContentType(headers['content-type'])
  const contentType = response.status === 200
    ? overrideSuccessType || headerContentType
    : headerContentType

  if (contentType && CONTENT_TYPE_PARSERS[contentType]) {
    return CONTENT_TYPE_PARSERS[contentType](response)
  }

  return response.text()
}

/**
 * returns content type
 *
 * @param {string} contentType - content type
 *
 * @returns {(string|null)}
 */
export const getContentType = contentType => {
  if (isDefined(contentType)) {
    const matched = contentType.match(/[^\/]+\/([^\s;]+)/)

    if (matched) {
      return matched[1]
    }
  }

  return null
}

/**
 * Deserializes headers from standard and non standard implementations of
 * fetche's Headers class into dict
 *
 * @param {Headers|Object} headers - Headers from fetch
 *
 * @returns {Object} key-value headers in dict
 */
export const getResponseHeaders = (headers = {}) => {
  const result = {}

  try {
    if (isFunction(headers.forEach)) {
      /* Standard FETCH implementation e.g. Chrome, Safari, Polyfill */
      headers.forEach((value, key) => {
        result[key.toLowerCase()] = value
      })
      /* Non standard FETCH implementation e.g. Firefox */
    } else if (isFunction(headers.entries)) {
      /* Crude way for firefox and non standard implementations of */
      const entries = headers.entries()

      if (isDefined(entries)) {
        for (const value of entries) {
          try {
            result[value[0].toLowerCase()] = value[1]
          } catch (e) {
            /* pass */
          }
        }
      }
    }
  } catch (e) {
    /* pass */
  }
  return result
}

/**
 * Creates response
 * @param {Headers} headers
 * @param {Response} response
 * @param {*} body  - response body
 * @param {Object} fetchArgs - request fetch args
 * @param {Object} counter
 * @returns {Object}
 */
export const createResponse = (headers, response, body, fetchArgs, counter) => ({
  headers,
  statusCode: response.status,
  body,
  request: fetchArgs,
  counter,
})

/**
 * Creates fetch arguments
 * @param {Headers} requestHeaders
 * @param {string} method
 * @param {*} body - request body
 * @param {boolean} addBody - whether add body to args or not
 * @returns {Object}
 */
export const getFetchArgs = (requestHeaders, method, body, addBody = false) => {
  const hasBody = isDefined(body)

  const fetchArgs = {
    headers: requestHeaders,
    method: (method || (hasBody ? 'post' : 'get')).toUpperCase(),
    credentials: 'same-origin',
    redirect: 'manual',
  }

  if (addBody && hasBody) {
    return {
      ...fetchArgs,
      body: typeof body === 'string'
        ? body
        : JSON.stringify(body),
    }
  }

  return fetchArgs
}

/**
 * Make request using fetch
 * @param {string} endpoint - endpoint url
 * @param {Object} fetchArgs - args for fetch
 * @param {Object} options - options
 * @param {Object} counter
 * @returns {Promise}
 */
export const makeRequest = (endpoint, fetchArgs, options = {}, counter) => {
  return fetch(endpoint, fetchArgs).then(response =>
    processResponse(
      response,
      fetchArgs,
      options,
      counter
    )
  )
}

/**
 * Default error handler creating api error
 * @param {*} data
 * @param {Object} normalizedResponse
 * @returns {Error}
 */
export const defaultErrorHandler = (data, normalizedResponse) => new ApiError(
  'API Error',
  normalizedResponse
)

/**
 * Default success handler - simply returns reponse
 * @param {*} data
 * @param {Object} normalizedResponse
 * @returns {Object}
 */
export const defaultSuccessHandler = (data, normalizedResponse) => normalizedResponse

/**
 * Process received response
 * @param {Object} response
 * @param {Object} fetchArgs
 * @param {Object} options
 * @param {Object} counter
 * @returns {Promise}
 */
export const processResponse = (response, fetchArgs, options, counter) => {
  const {
    success,
    error,
    overrideSuccessType,
  } = options

  const processSuccess = success || defaultSuccessHandler
  const processError = error || defaultErrorHandler
  const responseHeaders = getResponseHeaders(response.headers)

  return new Promise((resolve, reject) => {
    parseResponse(responseHeaders, response, overrideSuccessType).then(body => {
      const normalizedResponse =
        createResponse(responseHeaders, response, body, fetchArgs, counter)

      if (response.ok) {
        return resolve(processSuccess(body, normalizedResponse, response))
      } else {
        return reject(processError(body, normalizedResponse, response))
      }
    }).catch(body => {
      const normalizedResponse = createResponse(responseHeaders, response, body, fetchArgs)
      return reject(processError(body, normalizedResponse))
    })
  })
}

/**
 * Adds form data to body
 * @param {Object} fetchArgs
 * @param {?Object|FormData} body
 * @returns {Object}
 */
const addFormDataBody = (fetchArgs, body) => {
  let newBody
  if (!isDefined(body)) {
    newBody = new FormData()
  } else if (Object.prototype.isPrototypeOf.call(FormData.prototype, body)) {
    newBody = body
  } else {
    const formData = new FormData()
    for (const prop in body) {
      formData.append(prop, body[prop])
    }
    newBody = formData
  }

  return {
    ...fetchArgs,
    body: newBody,
  }
}

/**
 * Api method that calls restful service method
 *
 * @param {Object} data
 * @param {Object} counter
 * @returns {Promise} chain link
 */
export default ({ path, method, headers, body, options, upload }, counter) => {
  const requestHeaders = {
    'accept': 'application/json',
    ...(headers || {}),
  }

  let fetchArgs

  if (upload) {
    fetchArgs = addFormDataBody({
      headers: requestHeaders,
      method: method || 'post',
    }, body)

  } else {
    fetchArgs = getFetchArgs(
      {
        'content-type': 'application/json',
        ...requestHeaders,
      },
      method,
      body,
      true
    )
  }

  return makeRequest(path, fetchArgs, options, counter)
}
