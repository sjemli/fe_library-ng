import { fromJS } from 'immutable'

import { RESET_STORE } from '@leveris/library-common/constants/actions'
import {
  generateApiStateStructure,
  getLoadedApiState,
  getRequestingApiState,
  getErrorApiState,
  handleActions,
} from '@leveris/library-utils/reducer'

import {
  IB_TAC_SEARCH_CONSENTS_REQUEST,
  IB_TAC_SEARCH_CONSENTS_SUCCESS,
  IB_TAC_SEARCH_CONSENTS_ERROR,
  IB_TAC_GET_CONSENTS_REQUEST,
  IB_TAC_GET_CONSENTS_SUCCESS,
  IB_TAC_GET_CONSENTS_ERROR,
  SEARCH_API_PREFIX,
} from './constants'

const initialState = generateApiStateStructure()

export const REDUCER_NAME = 'ib-terms-and-conditions-form-input'

/**
 * Request handler for search consents
 * @param {ImmutableMap} state
 * @return {ImmutableMap}
 */
const searchConsentsRequest = state =>
  generateApiStateStructure(state, getRequestingApiState, SEARCH_API_PREFIX)

/**
 * Success handler for search consents
 * @param {ImmutableMap} state
 * @return {ImmutableMap}
 */
const searchConsentsSuccess = state =>
  generateApiStateStructure(state, getLoadedApiState, SEARCH_API_PREFIX)

/**
 * Error handler for search consents
 * @param {ImmutableMap} state
 * @return {ImmutableMap}
 */
const searchConsentsError = state =>
  generateApiStateStructure(state, getErrorApiState, SEARCH_API_PREFIX)

/**
 * Request handler for get consents
 * @param {ImmutableMap} state
 * @return {ImmutableMap}
 */
const getConsentsRequest = state => generateApiStateStructure(state, getRequestingApiState)

/**
 * Success handler for get consents
 * @param {ImmutableMap} state
 * @param {Object} action
 * @param {Object} action.payload
 * @return {ImmutableMap}
 */
const getConsentsSuccess = (state, { payload = {} }) =>
  generateApiStateStructure(state, getLoadedApiState).set('data', fromJS(payload.data))

/**
 * Error handler for get consents
 * @param {ImmutableMap} state
 * @return {ImmutableMap}
 */
const getConsentsError = state => generateApiStateStructure(state, getErrorApiState)

/**
 * Reset store
 * @return {Immutable.Map}
 */
const resetStore = () => initialState

const reducers = {
  [IB_TAC_SEARCH_CONSENTS_REQUEST]: searchConsentsRequest,
  [IB_TAC_SEARCH_CONSENTS_SUCCESS]: searchConsentsSuccess,
  [IB_TAC_SEARCH_CONSENTS_ERROR]: searchConsentsError,
  [IB_TAC_GET_CONSENTS_REQUEST]: getConsentsRequest,
  [IB_TAC_GET_CONSENTS_SUCCESS]: getConsentsSuccess,
  [IB_TAC_GET_CONSENTS_ERROR]: getConsentsError,
  [RESET_STORE]: resetStore,
}

export default handleActions(reducers, initialState)
