import React from 'react'
import { fromJS, Iterable } from 'immutable'

import FormattedMessage from '@leveris/library-formatted-message'
import { addNotification, NOTIFICATION_TYPES } from '@leveris/library-notifications'
import { isDefined } from '@leveris/library-utils/common'
import { callApi } from '@leveris/platform-api'
import {
  createCombinedId,
  registerDownloadToken,
  removeDownloadToken,
  getDmsEndpoints,
} from '@leveris/library-download'

import {
  LIB_DOCUMENT_RESET,
  LIB_DOCUMENT_SET_SELECTED_FILE,
  LIB_DOCUMENT_GET_REQUEST,
  LIB_DOCUMENT_GET_SUCCESS,
  LIB_DOCUMENT_GET_ERROR,
  LIB_DOCUMENT_SET_REQUEST,
  LIB_DOCUMENT_SET_SUCCESS,
  LIB_DOCUMENT_SET_ERROR,
  LIB_DOCUMENT_DOWNLOAD_FILE_REQUEST,
  LIB_DOCUMENT_DOWNLOAD_FILE_SUCCESS,
  LIB_DOCUMENT_DOWNLOAD_FILE_ERROR,
  LIB_DOCUMENT_INITIAL_SET,
} from './constants'

import messages from './messages'

/**
 * Function creates prolong download token actions array
 *
 * @param {Immutable.Map} document
 * @returns {Array.<Object>}
 */
const registerDownloadTokens = document => {
  if (!Iterable.isIterable(document) || !Iterable.isIterable(document.get('files'))) {
    return
  }
  return document.get('files').map(file => {
    if (!Iterable.isIterable(file)) {
      return
    }

    const combinedId = createCombinedId(document.get('idDocument'), file.get('idFile'))
    const token = file.getIn([ 'downloadToken', 'token' ])
    return registerDownloadToken(combinedId, token)
  }).toArray()
}

/**
 * Function unregisters download tokens from prolong
 *
 * @param {Immutable.Map} document
 * @returns {function}
 */
const unregisterDownloadTokens = document => dispatch => {
  if (!Iterable.isIterable(document) || !Iterable.isIterable(document.get('files'))) {
    return
  }

  document.get('files').forEach(file => {
    if (!Iterable.isIterable(file)) {
      return
    }

    const combinedId = createCombinedId(document.get('idDocument'), file.get('idFile'))
    dispatch(removeDownloadToken(combinedId))
  })
}

/**
 * Prepare api call for generated or static enpoint
 *
 * @param {Object} callConfig
 * @param {Object} actions
 * @param {Object} params
 * @param {Object} payload
 * @param {Object} callParams
 *
 * @returns {function}
 */
const prepareApiCall = (callConfig, actions, params, payload, callParams) => {
  const {
    moduleApiCall,
    endpointName,
    endpoint,
  } = callConfig

  if (isDefined(endpoint)) {
    return callApi(
      {
        endpoint,
        actions,
        body: payload,
        params,
      },
      callParams
    )
  }

  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console, max-len
    console.warn('DEPRECATED: Use generated endpoints instead of static.')
  }

  return moduleApiCall(
    {
      method: endpointName,
      actions,
      params,
      payload,
    },
    callParams
  )
}

/**
 * Reset component state
 *
 * @param {Immutable.Map} document
 * @param {boolean} skipTokenRegistration
 * @returns {Object}
 */
export const documentReset = (document, skipTokenRegistration) => [
  {
    type: LIB_DOCUMENT_RESET,
    idDocument: document.get('idDocument'),
  },
  !skipTokenRegistration && unregisterDownloadTokens(document),
]

/**
 * Set selected file
 *
 * @param {string} idFile
 * @returns {Object}
 */
export const setSelectedFile = idFile => ({
  type: LIB_DOCUMENT_SET_SELECTED_FILE,
  idFile,
})

/**
 * Set initial document
 *
 * @param {Object} document
 * @param {boolean} skipTokenRegistration
 *
 * @returns {Object}
 */
export const setInitialDocument = (document, skipTokenRegistration) => [
  {
    type: LIB_DOCUMENT_INITIAL_SET,
    payload: document,
  },
  !skipTokenRegistration && registerDownloadTokens(fromJS(document)),
]

/**
 * Get document
 *
 * @param {Object} callConfig
 * @param {string} idDocument
 * @param {Object} params
 * @param {Object} payload
 *
 * @returns {function}
 */
export const documentGet = (callConfig, idDocument, params = {}, payload) => {
  const actions = {
    request: LIB_DOCUMENT_GET_REQUEST,
    success: [
      LIB_DOCUMENT_GET_SUCCESS,
      payload => registerDownloadTokens(fromJS(payload)),
    ],
    error: LIB_DOCUMENT_GET_ERROR,
  }

  const requestParams = {
    idDocument,
    ...params,
  }

  return prepareApiCall(callConfig, actions, requestParams, payload)
}

/**
 * Set document
 *
 * @param {Object} callConfig
 * @param {string} idDocument
 * @param {Object} params
 * @param {Array.<Object>} attributes
 * @param {string} formName
 *
 * @returns {function}
 */
export const documentSet = (callConfig, idDocument, params, attributes, formName) => {
  const actions = {
    request: LIB_DOCUMENT_SET_REQUEST,
    success: [
      LIB_DOCUMENT_SET_SUCCESS,
      addNotification({
        text: (<FormattedMessage {...messages.saveDocumentSuccess} />),
        type: NOTIFICATION_TYPES.SUCCESS,
      }),
    ],
    error: LIB_DOCUMENT_SET_ERROR,
  }

  const requestParams = {
    idDocument,
    ...params,
  }

  const requestPayload = {
    attributes,
  }

  const additionalPayload = {
    formName,
  }

  return prepareApiCall(callConfig, actions, requestParams, requestPayload, additionalPayload)
}

/**
 * Dowload file
 *
 * @param {string} idFile
 * @param {string} token
 * @returns {Object}
 */
export const downloadFile = (idFile, token) => (dispatch, getState) => {
  const endpoints = getDmsEndpoints(getState())
  const action = callApi({
    endpoint: endpoints.getTokensDownloadFile,
    actions: {
      request: LIB_DOCUMENT_DOWNLOAD_FILE_REQUEST,
      success: LIB_DOCUMENT_DOWNLOAD_FILE_SUCCESS,
      error: LIB_DOCUMENT_DOWNLOAD_FILE_ERROR,
    },
    download: false,
    params: {
      token,
    },
  }, {
    skipDownload: true,
    idFile,
  })
  dispatch(action)
}

/**
 * Set file loading error
 *
 * @returns {Object}
 */
export const setFileError = () => ({
  type: LIB_DOCUMENT_DOWNLOAD_FILE_ERROR,
})
