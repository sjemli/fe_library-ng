import { List, Map } from 'immutable'
import { createSelector, createStructuredSelector } from 'reselect'

import {
  API_STATE_PROP_NAME,
  getApiStateObject,
  getStructureApiStateObject,
} from '@leveris/library-utils/reducer'

import { MODULE_NAME } from '../config'

import { REDUCER_NAME } from './reducer'
import { SEARCH_API_PREFIX } from './constants'

/**
 * Get module state
 * @param {Object} state
 * @return {Immutable.Map}
 */
const getModuleState = state => state[MODULE_NAME][REDUCER_NAME]

const getSearchApiStateObject = createSelector([
  getModuleState,
], state => getApiStateObject(
  state.get(API_STATE_PROP_NAME, Map()),
  SEARCH_API_PREFIX,
))

const getBatchGetApiStateObject = createSelector([
  getModuleState,
], state => getStructureApiStateObject(state))

const getData = createSelector([
  getModuleState,
], moduleState => moduleState.get('data', List()))

export default createStructuredSelector({
  searchApiStateObject: getSearchApiStateObject,
  batchGetApiStateObject: getBatchGetApiStateObject,
  consents: getData,
})
