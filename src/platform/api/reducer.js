import { fromJS } from 'immutable'

import {
  AS_SET_HEADER,
  AS_REMOVE_HEADER,
} from './constants'

const initialState = fromJS({
  headers: {},
})

export const REDUCER_NAME = 'platform-api'

/**
 * Normalize header string
 * @param {string} header - header name
 * @returns {string}
 */
const normalize = header => typeof header === 'string' && header.toLowerCase()

/**
 * Module router's reducer
 *
 * @param {Immutable.Map} state - state for this reducer
 * @param {Object} action - redux action
 *
 * @returns {Immutable.Map}
 */
export default (state = initialState, action) => {
  if (action.type === AS_SET_HEADER) {
    const normalizedHeader = normalize(action.header)

    if (normalizedHeader) {
      return state.setIn(['headers', normalizedHeader], action.value)
    }

    return state
  }

  if (action.type === AS_REMOVE_HEADER) {
    const normalizedHeader = normalize(action.header)
    if (normalizedHeader) {
      return state.removeIn(['headers', normalizedHeader])
    }
  }

  return state
}
