import { fromJS } from 'immutable'

import { isDefined } from '@leveris/library-utils/common'

import {
  LIB_DOWNLOAD_REGISTER_DOWNLOAD_TOKEN,
  LIB_DOWNLOAD_REMOVE_DOWNLOAD_TOKEN,
  LIB_DOWNLOAD_PROLONG_DOWNLOAD_TOKENS_SUCCESS,
} from './constants'

export const REDUCER_NAME = 'lib-download'

const initialState = fromJS({
  tokens: {},
})

/**
 * Download reducer
 *
 * @param {Immutable.Map} state
 * @param {Object} action
 *
 * @returns {Immutable.Map}
 */
export default (state = initialState, action) => {

  const {
    type,
    combinedId,
    downloadToken,
    payload = {},
  } = action

  const {
    tokens,
  } = payload

  switch (type) {

    case LIB_DOWNLOAD_REGISTER_DOWNLOAD_TOKEN:
      const isSetId = state.getIn(['tokens', combinedId], false)

      // if the document/file is already registered, add one to counter
      if (isSetId) {
        return state.setIn(['tokens', combinedId, 'count'],
          state.getIn(['tokens', combinedId, 'count'], 0) + 1)

      // if the document/file was not registered, register it
      } else {
        return state.setIn(['tokens', combinedId, 'downloadToken'], downloadToken)
      }

    case LIB_DOWNLOAD_REMOVE_DOWNLOAD_TOKEN:
      const usedMultipleTimes = state.getIn(['tokens', combinedId, 'count'], 0) > 0

      // if there are multiple links to document/file, remove one from counter
      if (usedMultipleTimes) {
        return state.setIn(['tokens', combinedId, 'count'],
          state.getIn(['tokens', combinedId, 'count']) - 1)

      // if there's only one link to document/file, unregister it
      } else {
        return state.deleteIn(['tokens', combinedId])
      }

    case LIB_DOWNLOAD_PROLONG_DOWNLOAD_TOKENS_SUCCESS:
      // if no tokens were prolonged, return current state
      if (!isDefined(tokens) || !Array.isArray(tokens)) {
        return state
      }

      const updatedTokens = tokens.reduce((obj, token) => {
        obj[token.key] = {
          downloadToken: token.token,
        }
        return obj
      }, {})

      // update tokens
      return state.set('tokens', fromJS(updatedTokens))
  }

  return state
}
