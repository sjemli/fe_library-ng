import { Map } from 'immutable'

import { REDUCER_NAME } from './reducer'

const LIBRARY_GROUP_NAME = 'library'

/**
 * Navigation state getter
 * @param {Object} state
 * @return {Immutable.Map}
 */
const getNavigationState = state => state[LIBRARY_GROUP_NAME][REDUCER_NAME] || Map()

/**
 * Active item getter
 * @param {Object} state
 * @return {string}
 */
export const getActiveTreeItem = (state, { id }) =>
  getNavigationState(state).getIn([ 'active', id ])
