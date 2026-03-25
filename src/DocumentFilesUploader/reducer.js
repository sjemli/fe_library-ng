import { Map, fromJS } from 'immutable'
import {
  getInitialApiState,
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
  handleActions,
} from '@leveris/library-utils/reducer'

import {
  LIB_DOCUMENT_UPLOAD_INIT_REQUEST,
  LIB_DOCUMENT_UPLOAD_INIT_SUCCESS,
  LIB_DOCUMENT_UPLOAD_INIT_ERROR,
  LIB_DOCUMENT_UPLOAD_RESET,
  DOCUMENT_UPLOAD_API_STATE_PREFIX,
} from './constants'

export const REDUCER_NAME = 'lib-document-files-uploader'

const initialState = Map()
const initialInstanceState = fromJS({
  ...getInitialApiState(DOCUMENT_UPLOAD_API_STATE_PREFIX),
  idUpload: '',
  documentTypes: [],
  fileTypesLimits: [],
})

/**
 * Document file uploader component reducer
 *
 * @param {Immutable.Map} state
 * @param {Object} action
 * @returns {Immutable.Map}
 */
export default handleActions({
  [LIB_DOCUMENT_UPLOAD_RESET]: (state, action) => {
    return state.delete(action.componentKey)
  },

  [LIB_DOCUMENT_UPLOAD_INIT_REQUEST]: (state, action) => {
    const {
      componentKey,
    } = action

    const instanceState = getRequestingApiState(
      state.get(componentKey) || initialInstanceState,
      DOCUMENT_UPLOAD_API_STATE_PREFIX
    )

    return state.set(componentKey, instanceState)
  },

  [LIB_DOCUMENT_UPLOAD_INIT_SUCCESS]: (state, action) => {
    const {
      componentKey,
      payload,
    } = action

    return state.set(
      componentKey,
      getLoadedApiState(
        state.get(componentKey) || initialInstanceState,
        DOCUMENT_UPLOAD_API_STATE_PREFIX
      )
        .merge(fromJS(payload))
    )
  },

  [LIB_DOCUMENT_UPLOAD_INIT_ERROR]: (state, action) => {
    const {
      componentKey,
    } = action

    return state.set(
      componentKey,
      getErrorApiState(
        state.get(componentKey) || initialInstanceState,
        DOCUMENT_UPLOAD_API_STATE_PREFIX
      )
    )
  },
}, initialState)
