import { Map } from 'immutable'
import { createSelector } from 'reselect'

import { REDUCER_NAME as MODULE_REDUCER_NAME } from './reducer'

/**
 * Get reducer state
 * @param {Object} state
 * @return {Immutable.Map}
 */
export const getState = state => state.root[MODULE_REDUCER_NAME]

/**
 * Get module ready flag from redux state
 * @param {Object} state
 * @return {boolean}
 */
export const getModuleReady = createSelector([
  getState,
], state => state.get('ready', false))

/**
 * Get module loaded status
 * Will return { [module_name]: boolean }
 * @return {Immutable.Map}
 */
export const getModuleLoadedStatus = createSelector([
  getState,
], state => state.get('loaded', Map()))

/**
 * Module selector for application
 */
export default createSelector(
  getModuleReady,
  ready => ({ ready })
)
