import {
  RESET_STORE,
} from '@leveris/library-common/constants/actions'
import {
  getInitialApiState,
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
  handleActions,
} from '@leveris/library-utils/reducer'

import { createEntityPrefix } from './utils'

import {
  PLR_LOAD_RIGHTS_REQUEST,
  PLR_LOAD_RIGHTS_SUCCESS,
  PLR_LOAD_RIGHTS_ERROR,
  PLR_LOAD_ENTITY_RIGHTS_REQUEST,
  PLR_LOAD_ENTITY_RIGHTS_SUCCESS,
  PLR_LOAD_ENTITY_RIGHTS_ERROR,
  PLR_LOAD_ENTITY_RIGHTS_RESET,
} from './constants'

const initialState = getInitialApiState()

/**
 * Process rights
 * @param {Array} rights
 * @returns {Object}
 */
const processRights = rights => {
  return (rights || []).reduce(
    (obj, item) => ({ ...obj, [item.appCode]: item.rights }),
    {}
  )
}
/**
 * Process entity rights
 * Create object from array
 * @param {Array} rights
 * @returns {Object}
 */
const processEntityRights = rights => {
  return (rights || []).reduce((acc, item) => {
    acc[item] = true
    return acc
  }, {})
}

/**
 * Save response data for entity
 * @param {Object} state
 * @param {Object} action
 * @param {string|number} action.id
 * @param {string} action.endpoint
 * @param {Object} action.payload
 * @return {ImmutableMap}
 */
const entityRightsSuccess = (state, { endpoint, id, payload }) => {
  const prefix = createEntityPrefix(endpoint, id)
  return state.setIn(['entityRights', prefix], processEntityRights(payload))
}

/**
 * Reset API status and data for entity
 * @param {Object} state
 * @param {Object} action
 * @param {string|number} action.id
 * @param {string} action.endpoint
 * @return {ImmutableMap}
 */
const resetEntityRights = (state, { endpoint, id }) => {
  const prefix = createEntityPrefix(endpoint, id)
  return state.merge(getInitialApiState(prefix)).deleteIn(['entityRights', prefix])
}

export const REDUCER_NAME = 'platform-rights'

export default handleActions({
  [PLR_LOAD_RIGHTS_REQUEST]: state => getRequestingApiState(state),
  [PLR_LOAD_RIGHTS_SUCCESS]: (state, { payload }) => getLoadedApiState(state).merge({
    data: processRights(payload.rights),
  }),
  [PLR_LOAD_RIGHTS_ERROR]: state => getErrorApiState(state),
  [PLR_LOAD_ENTITY_RIGHTS_REQUEST]: (state, { endpoint, id }) =>
    getRequestingApiState(state, createEntityPrefix(endpoint, id)),
  [PLR_LOAD_ENTITY_RIGHTS_SUCCESS]: entityRightsSuccess,
  [PLR_LOAD_ENTITY_RIGHTS_ERROR]: (state, { endpoint, id }) =>
    getErrorApiState(state, createEntityPrefix(endpoint, id)),
  [PLR_LOAD_ENTITY_RIGHTS_RESET]: resetEntityRights,
  [RESET_STORE]: () => initialState,
}, initialState)
