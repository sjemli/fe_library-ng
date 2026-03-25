import { Map } from 'immutable'
import { REDUCER_NAME } from './reducer'

/**
 * Get active tab from state
 * @param {Object} state
 * @param {string} tabName
 * @return {Immutable.Map}
 */
export const getActiveTab = (state, tabName) => {
  return state.library[REDUCER_NAME].getIn([ tabName, 'active' ], Map())
}
