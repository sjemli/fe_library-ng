/**
 * API Flow
 *
 *  +------------+
 *  | API Action |
 *  +------------+
 *      |
 *      V
 *  +------------------------------------------+        +-------------------------------+
 *  | callApiAction(...)                       |        | createApiRequest(...)         |
 *  |                                          |        |                               |
 *  | - model validation                       |  ----> | - adds/validates auth headers |
 *  | - adding global headers                  |        | - creates normalized request  |
 *  | - add language                           |  <---- |   object                      |
 *  | - create request (via createApiRequest() |        +-------------------------------+
 *  +------------------------------------------+
 *          |
 *          V
 *  +-------------------------------------+
 *  | apiRequest(...)                     |
 *  |                                     |
 *  | - create request hash               |
 *  | - add request hash to requests log  |
 *  | - call apiCall and attach success   |
 *  |   and error handlers                |
 *  +-------------------------------------+
 *          |
 *          V
 *  +--------------------------------------+
 *  | apiCall(...)                         |
 *  |                                      |
 *  | - checks if auth is ok               |
 *  | - dispatches request action          |
 *  |   if present                         |
 *  | - merges url params to endpoint path |
 *  | - initialize counter                 |
 *  | - calls callFetch()                  |
 *  +--------------------------------------+
 *          |
 *          V
 *  +-------------------------------------------+
 *  | callFetch(...)                            |
 *  |                                           |
 *  | - prepares headers and body for fetch     |
 *  | - via helper functions processes response |
 *  | - normalizes response and headers         |
 *  | - parses data according content type      |
 *  +-------------------------------------------+
 *           /                    \
 *          /                      \
 *         /                        \
 *  +------------------------+     +--------------------------+
 *  | apiSuccessHandler      |     | apiErrorHandler          |
 *  |                        |     |                          |
 *  | - is happy             |     | - is sad                 |
 *  | - removes request from |     | - removes request from   |
 *  |   log                  |     |   log                    |
 *  | - triggers success     |     | - dispatch error action  |
 *  |   action if defined    |     | - dispatch specific      |
 *  | - processes apiValues  |     |   error action           |
 *  |                        |     | - dispatch general error |
 *  |                        |     |   action                 |
 *  +------------------------+     +--------------------------+
 *
 * @typedef ApiRequest
 * @type Object
 * @property {Object} endpoint - endpoint
 * @property {*} body - body of the request
 * @property {?Object} headers - headers
 * @property {Object} actions - actions (request, success, error)
 * @property {?Object} options - various options (such as downloadFilename)
 * @property {Object} payload - additional action's payload
 * @property {?Object} urlParams - url params to be filled into url placeholders
 * @property {boolean} upload - if we should call upload
 */
import React from 'react'
import hash from 'object-hash'
import { Map } from 'immutable'

import {
  authLoggedOutMsg,
  resetContext,
} from '@leveris/platform-auth'

import FormattedMessage from '@leveris/library-formatted-message'
import {
  addNotification,
  NOTIFICATION_TYPES,
} from '@leveris/library-notifications'
import {
  isNil,
  isDefined,
  isFunction,
  prefixedRelativeUrl,
} from '@leveris/library-utils/common'
import {
  reportError,
  ERROR_CATEGORY,
} from '@leveris/library-utils/errors'
import { isPlainObject } from '@leveris/library-utils/object'

import callFetch from '../callFetch'

import {
  AS_API_REQUEST_ERROR,
  AS_API_REQUEST_SUCCESS,
  AS_API_ERROR_STATUS_BAD_REQUEST,
  AS_API_ERROR_STATUS_UNAUTHORIZED,
  // AS_API_ERROR_STATUS_FORBIDDEN,
  AS_API_ERROR_STATUS_NOT_FOUND,
  AS_API_ERROR_STATUS_TOO_LARGE,
  AS_API_ERROR_STATUS_ADDITIONAL_AUTHORIZATION_REQUIRED,
  AS_API_ERROR_STATUS_SERVER_ERROR,
  AS_API_UPLOAD_ACTION_ID,
  AS_API_RETURN_EVERY_RESPONSE,
  AS_API_CANCELED_REQUEST,
  AS_API_DEVICE_ID_HEADER,
} from '../constants'
import {
  formDataToObject,
  encodeUriObjectValues,
} from '../utils'
import {
  getDeviceId,
} from '../device'

import ApiError from '../apiError'
import messages from '../messages'

import {
  authRequiredAction,
  // apiForbidden,
  apiGlobalErrorMsg,
  apiFatalErrorMsg,
} from '../actions'
import {
  REDUCER_NAME,
} from '../reducer'
import { authenticate } from './auth'
import {
  hasRequestModel,
  hasResponseModel,
  validateBody,
} from './modelValidation'

const API_REQUESTS_LOG = {}
const API_REQUEST_COUNTER = {}
const REQUEST_MODEL_ATTR_NAME = 'requestModel'
const RESPONSE_MODEL_ATTR_NAME = 'responseModel'

/**
 * Dispatch valid endpoint call
 *
 * @param {function} dispatch - dispatch
 * @param {Object} state - store state
 * @param {ApiRequest} request - request object
 *
 * @returns {Promise}
 */
export function apiCall(dispatch, state, request) {
  const {
    endpoint,
    payload = {},
    body,
    headers,
    actions,
    urlParams = {},
    options,
    upload,
  } = request

  if (isDefined(actions.request)) {
    maybeDispatch(
      dispatch,
      createResponseAction(
        actions.request,
        body,
        {},
        payload
      )
    )
  }

  const {
    path,
    method,
  } = endpoint

  const fullPath = Object.keys(urlParams).reduce((res, param) => {
    return res.replace(`{${param}}`, urlParams[param])
  }, prefixedRelativeUrl(path))

  let counterData = void 0

  const callName = `${method}_${fullPath}`

  if (!API_REQUEST_COUNTER[callName]) {
    API_REQUEST_COUNTER[callName] = {
      request: 0,
      response: 0,
    }
  }

  API_REQUEST_COUNTER[callName].request++

  counterData = {
    call: callName,
    id: API_REQUEST_COUNTER[callName].request,
    ignore: payload[AS_API_RETURN_EVERY_RESPONSE],
  }

  return callFetch({
    path: fullPath,
    method,
    headers,
    body,
    options,
    upload,
  }, counterData)
}

/**
 * Dispatch action if action is defined
 * @param {function} dispatch
 * @param {?Object|Array|function} action
 */
const maybeDispatch = (dispatch, action) => {
  if (isDefined(action)) {
    dispatch(action)
  }
}

/**
 * Creates actions from string or function or array of strings or functions
 * @param {string|function|Array.<string|function>} action
 * @param {*} body
 * @param {Object} response
 * @param {Object} payload
 * @returns {?Object|Array.<Object>}
 */
const createResponseAction = (action, body, response, payload) => {
  const headers = response.headers || {}

  if (typeof action === 'string') {
    return {
      type: action,
      headers,
      payload: body,
      ...payload,
    }
  } else if (typeof action === 'object' && isDefined(action.type)) {
    return action
  } else if (typeof action === 'function') {
    const result = action(body, payload, response)

    return createResponseAction(
      result,
      body,
      response,
      payload,
    )
  } else if (Array.isArray(action)) {
    return action
      .map(subAction => createResponseAction(
        subAction,
        body,
        response,
        payload
      ))
      .filter(action => isDefined(action))
  }

  return undefined
}

/**
 * Creates a handler for success response
 *
 * @param {function} dispatch - dispatch
 * @param {Object} state - store's state
 * @param {ApiRequest} request - api request object
 * @param {string} requestHash - sha1 hash of request object
 *
 * @returns {function}
 */
const apiSuccessHandler = (dispatch, state, request = {}, requestHash) => response => {
  delete API_REQUESTS_LOG[requestHash]

  const {
    payload = {},
    endpoint,
    actions,
    skipValidation,
  } = request

  const apiValues = {
    ...(payload.apiValues || {}),
  }

  // Trigger generic api success action
  dispatch({
    type: AS_API_REQUEST_SUCCESS,
    headers: response.headers,
    payload: response.body,
    response,
    ...payload,
  })

  if (isDefined(response.counter)) {
    const {
      call,
      id,
      ignore,
    } = response.counter

    if (API_REQUEST_COUNTER[call].response > id) {
      if (!ignore && isDefined(API_REQUEST_COUNTER[call])) {
        return Promise.reject(new ApiError('Canceled request', {
          [AS_API_CANCELED_REQUEST]: true,
        }))
      }

      apiValues.isNewest = false

    } else {
      API_REQUEST_COUNTER[call].response = id

      apiValues.isNewest = true
    }

    apiValues.isLast =
      API_REQUEST_COUNTER[call].response === API_REQUEST_COUNTER[call].request
  }

  if (!skipValidation) {
    // if there is a response model defined on the endpoint, validate response payload against it
    const errorData = modelValidation(endpoint, response.body, RESPONSE_MODEL_ATTR_NAME)

    if (errorData) {
      reportError(ERROR_CATEGORY.API, 'Response payload validation error', null, errorData)

      dispatch(
        addNotification({
          text: (<FormattedMessage {...messages.payloadModelValidationError} />),
          type: NOTIFICATION_TYPES.DANGER,
        }),
      )

      // call apiErrorHandler so the app can react to the response
      // as if there was an error from the server
      return apiErrorHandler(
        dispatch,
        state,
        request,
        requestHash
      )(new ApiError('response body not valid'))
    }
  }

  if (isDefined(actions.success)) {
    maybeDispatch(
      dispatch,
      createResponseAction(
        actions.success,
        response.body,
        response,
        {
          apiValues,
          ...payload,
        }
      )
    )
  }

  return Promise.resolve(response.body)
}

/**
 * Creates a handler for error response
 *
 * @param {function} dispatch - storage dispatch function
 * @param {Object} state - store's state
 * @param {ApiRequest} request - request object (see createApiRequest)
 * @param {string} requestHash - sha1 hash of request object
 *
 * @returns {function}
 */
function apiErrorHandler(dispatch, state, request, requestHash) {
  return apiError => {
    if (!(apiError instanceof ApiError)) {
      apiError = new ApiError('API Error', apiError)
    }

    delete API_REQUESTS_LOG[requestHash]

    const response = apiError.body

    const {
      endpoint = {},
      actions,
      body: requestBody,
      headers: requestHeaders = {},
      payload: requestPayload = {},
      upload,
    } = request

    const {
      path,
      method,
    } = endpoint

    const responseBody = response.body || {}
    const responseHeaders = response.headers || {}
    const statusCode = response.statusCode || AS_API_ERROR_STATUS_BAD_REQUEST
    const errors = responseBody.errors

    // This is a duck test for an upload rejected by the browser or the balancer
    // Probably the upload is too big,
    // or the file was moved on the disc during the upload process
    const isGeneralUploadError = !isDefined(statusCode)
      && !isDefined(errors)
      && upload

    // add flag for 413 Payload Too Large
    const isUploadedFileTooLarge = statusCode === AS_API_ERROR_STATUS_TOO_LARGE
      && !isDefined(errors)
      && upload

    const errorActionPayload = {
      path,
      method,
      request: {
        body: requestBody,
        headers: requestHeaders,
      },
      response: {
        body: responseBody,
      },
      statusCode,
      isUploadedFileTooLarge,
      isGeneralUploadError,
      headers: responseHeaders,
      errors: responseBody.errors,
      ...requestPayload,
    }

    // Trigger generic api error action
    dispatch({
      type: AS_API_REQUEST_ERROR,
      payload: errorActionPayload,
    })

    // Handle specific status codes
    switch (statusCode) {

      case AS_API_ERROR_STATUS_ADDITIONAL_AUTHORIZATION_REQUIRED: {
        dispatch(authRequiredAction(responseBody, requestPayload, requestHeaders, request))
        return Promise.reject(apiError)
      }

      case AS_API_ERROR_STATUS_UNAUTHORIZED: {
        dispatch([
          resetContext(true),
          authLoggedOutMsg(),
        ])
        return Promise.reject(apiError)
      }
    }

    if (isDefined(actions.error)) {
      maybeDispatch(
        dispatch,
        createResponseAction(
          actions.error,
          response.body,
          response,
          {
            statusCode,
            ...requestPayload,
          }
        )
      )
    }

    if ((statusCode >= AS_API_ERROR_STATUS_SERVER_ERROR
      || (
        statusCode === AS_API_ERROR_STATUS_BAD_REQUEST
        && (!requestPayload || !requestPayload.formName)
      )
      || statusCode === AS_API_ERROR_STATUS_NOT_FOUND)
      && (!requestPayload || !requestPayload.noFatalError)) {
      dispatch(isNil(responseBody.idCall)
        ? apiFatalErrorMsg()
        : apiGlobalErrorMsg(responseBody.idCall)
      )
    }

    return Promise.reject(apiError)
  }
}

/**
 * Trigger API request including trigger pre request action
 * @param {Object} store - redux store
 * @param {ApiRequest} request - request object
 *
 * @returns {Promise}
 */
export const apiRequest = (store, request) => {
  let requestHash

  if (request.upload && request.body instanceof FormData) {

    // if actionPayload contains AS_API_UPLOAD_ACTION_ID attribute
    // we want to make multiple unique upload calls
    if (isPlainObject(request.payload)
      && isDefined(request.payload[AS_API_UPLOAD_ACTION_ID])) {
      requestHash = request.payload[AS_API_UPLOAD_ACTION_ID]

    } else {

      /* eslint-disable no-unused-vars */
      const {
        body,
        ...requestWithoutBody
      } = request
      /* eslint-enable no-unused-vars */

      requestHash = hash(requestWithoutBody)
    }

  } else {
    requestHash = hash(request)
  }

  if (isDefined(API_REQUESTS_LOG[requestHash])) {
    return API_REQUESTS_LOG[requestHash]
  } else {
    const state = store.getState()
    return API_REQUESTS_LOG[requestHash] = apiCall(store.dispatch, state, request)
      .then(
        apiSuccessHandler(
          store.dispatch,
          state,
          request,
          requestHash,
        ),
        apiErrorHandler(
          store.dispatch,
          state,
          request,
          requestHash,
        )
      )
  }
}

/**
 * Request model validation
 * @param {Object} endpoint
 * @param {*} body
 * @param {string} modelType
 * @returns {boolean|Object}
 */
export const modelValidation = (endpoint = {}, body, modelType) => {
  if (modelType === REQUEST_MODEL_ATTR_NAME && !hasRequestModel(endpoint)) {
    return false
  }

  if (modelType === RESPONSE_MODEL_ATTR_NAME && !hasResponseModel(endpoint)) {
    return false
  }

  const {
    modelValidators,
    modelTypeValidators,
    contentTypes,
  } = endpoint

  const model = endpoint[modelType]

  const isFormData = body instanceof FormData

  const modelValidationError = validateBody(
    model,
    contentTypes,
    body,
    isFormData,
    modelValidators,
    modelTypeValidators
  )

  // if there are errors, log them, show a notification
  // and stop the action propagation
  if (modelValidationError) {
    return {
      endpoint,
      errors: modelValidationError,
      payload: isFormData && isFunction(FormData.prototype.entries)
        ? formDataToObject(body)
        : body,
    }
  } else {
    return false
  }
}

/**
 * Invokes API Call
 *
 * @param {function} next - next middleware to call
 * @param {Object} store - redux store like object
 * @param {Object} action - api action object
 *
 * @returns {Promise}
 */
export const callApiAction = (next, store, action = {}) => {
  const {
    endpoint,
    body,
    skipValidation,
  } = action

  if (!endpoint) {
    return Promise.reject(
      new ApiError('[api/middleware] missing endpoint in api action')
    )
  }

  if (!skipValidation) {
    // if there is a request model defined on the endpoint, validate payload against it
    const errorData = modelValidation(endpoint, body, REQUEST_MODEL_ATTR_NAME)

    if (errorData) {
      reportError(ERROR_CATEGORY.API, 'Request payload validation error', null, errorData)
    }
  }

  const state = store.getState()

  const {
    root: {
      localisations = Map(),
      [REDUCER_NAME]: apiState = Map(),
    } = {},
  } = state || {}

  const request = createApiRequest(
    action,
    localisations.get('languagesLocale')[localisations.get('language')],
    {
      ...apiState.get('headers', Map()).toJS(),
      [AS_API_DEVICE_ID_HEADER]: getDeviceId(),
    }
  )

  next(action)

  return apiRequest(
    store,
    request,
  )
}

/**
 * Creates an object to be passed along the calls with all the request information
 *
 * @param {?Object} apiAction - API action
 * @param {string} language
 * @param {Object} globalHeaders
 *
 * @returns {ApiRequest}
 */
export const createApiRequest = (
  apiAction = {},
  language,
  globalHeaders,
) => {

  const {
    headers: apiHeaders = {},
    endpoint,
    body,
    params,
    actions = {},
    options,
    payload,
    upload,
    noAuth,
  } = apiAction

  const mergedHeaders = {
    'x-active-language': language,
    ...apiHeaders,
    ...globalHeaders,
  }

  const headers = noAuth
    ? mergedHeaders
    : authenticate(mergedHeaders)

  const urlParams = encodeUriObjectValues(params)

  return {
    endpoint,
    upload,
    body,
    options,
    payload,
    urlParams,
    actions,
    headers,
  }
}
