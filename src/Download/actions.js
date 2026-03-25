import { callApi } from '@leveris/platform-api'
import { getSharedConfig } from '@leveris/platform-shared'
import { LIBRARY_DOWNLOAD } from '@leveris/library-common/constants/shared'

import {
  LIB_DOWNLOAD_REGISTER_DOWNLOAD_TOKEN,
  LIB_DOWNLOAD_REMOVE_DOWNLOAD_TOKEN,
  LIB_DOWNLOAD_PROLONG_DOWNLOAD_TOKENS_SUCCESS,
  LIB_DOWNLOAD_FILE_AS,
} from './constants'
import { REDUCER_NAME } from './reducer'

/**
 * Download file as action
 * @param {*} content - file content
 * @param {string} fileName
 * @param {string} contentType
 * @returns {Object}
 */
export const downloadFileAs = (content, fileName, contentType) => ({
  type: LIB_DOWNLOAD_FILE_AS,
  payload: {
    content,
    fileName,
    contentType,
  },
})

/**
 * Add a download token
 *
 * @param {string} combinedId
 * @param {string} downloadToken
 * @returns {Object}
 */
export const registerDownloadToken = (combinedId, downloadToken) => ({
  type: LIB_DOWNLOAD_REGISTER_DOWNLOAD_TOKEN,
  combinedId,
  downloadToken,
})

/**
 * Remove a download token
 *
 * @param {string} combinedId
 * @returns {Object}
 */
export const removeDownloadToken = combinedId => ({
  type: LIB_DOWNLOAD_REMOVE_DOWNLOAD_TOKEN,
  combinedId,
})


/**
 * Prolong download tokens
 *
 * @returns {Object}
 */
export const prolongDownloadTokens = () => (dispatch, getState) => {
  const tokens = getState().library[REDUCER_NAME].get('tokens')
    .map(token => ({
      token: token.get('downloadToken', ''),
    }))
    .toArray()

  if (tokens.length === 0) {
    return
  }

  const endpoints = getSharedConfig(getState(), LIBRARY_DOWNLOAD).dmsEndpoints

  return dispatch(callApi({
    endpoint: endpoints.postTokensProlong,
    actions: {
      success: LIB_DOWNLOAD_PROLONG_DOWNLOAD_TOKENS_SUCCESS,
    },
    body: { tokens },
  }))
}
