import { fromJS } from 'immutable'
import {
  getInitialApiState,
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
} from '@leveris/library-utils/reducer'

import {
  LIB_DOCUMENT_RESET,
  LIB_DOCUMENT_SET_SELECTED_FILE,
  LIB_DOCUMENT_GET_REQUEST,
  LIB_DOCUMENT_GET_SUCCESS,
  LIB_DOCUMENT_GET_ERROR,
  LIB_DOCUMENT_DOWNLOAD_FILE_ERROR,
  LIB_DOCUMENT_DOWNLOAD_FILE_REQUEST,
  LIB_DOCUMENT_DOWNLOAD_FILE_SUCCESS,
  LIB_DOCUMENT_SET_SUCCESS,
  LIB_DOCUMENT_INITIAL_SET,
  DOCUMENT_API_STATE_PREFIX,
  FILE_API_STATE_PREFIX,
} from './constants'

const initialState = fromJS({
  documentLoading: true,
  documentError: false,
  document: fromJS({}),
  fetchedFiles: fromJS({}),
  selectedFile: undefined,
  fileLoading: false,
  fileError: false,
  ...getInitialApiState(DOCUMENT_API_STATE_PREFIX),
  ...getInitialApiState(FILE_API_STATE_PREFIX),
})

export const REDUCER_NAME = 'lib-document'

/**
 * Document component reducer
 *
 * @param {Immutable.Map} state
 * @param {Object} action
 * @returns {Immutable.Map}
 */
export default (state = initialState, action) => {

  const {
    payload = {},
    idFile,
  } = action

  switch (action.type) {

    case LIB_DOCUMENT_SET_SELECTED_FILE: {
      return state.merge({
        selectedFile: idFile,
      })
    }

    case LIB_DOCUMENT_INITIAL_SET: {
      return getLoadedApiState(state, DOCUMENT_API_STATE_PREFIX).merge(fromJS({
        document: payload,
      }))
    }

    case LIB_DOCUMENT_GET_REQUEST: {
      return getRequestingApiState(state, DOCUMENT_API_STATE_PREFIX)
    }

    case LIB_DOCUMENT_GET_SUCCESS: {
      return getLoadedApiState(state, DOCUMENT_API_STATE_PREFIX).merge(fromJS({
        document: payload,
      }))
    }

    case LIB_DOCUMENT_GET_ERROR: {
      return getErrorApiState(state, DOCUMENT_API_STATE_PREFIX)
    }

    case LIB_DOCUMENT_SET_SUCCESS: {
      return state.merge(fromJS({
        document: payload,
      }))
    }

    case LIB_DOCUMENT_RESET: {
      return initialState
    }

    case LIB_DOCUMENT_DOWNLOAD_FILE_REQUEST: {
      return getRequestingApiState(state, FILE_API_STATE_PREFIX)
    }

    case LIB_DOCUMENT_DOWNLOAD_FILE_SUCCESS: {
      return getLoadedApiState(state, FILE_API_STATE_PREFIX)
        .setIn([ 'fetchedFiles', idFile ], payload)
    }

    case LIB_DOCUMENT_DOWNLOAD_FILE_ERROR: {
      return getErrorApiState(state, FILE_API_STATE_PREFIX)
    }
  }
  return state
}
