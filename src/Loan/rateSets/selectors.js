import { createStructuredSelector, createSelector } from 'reselect'
import { Map } from 'immutable'

import { getLibraryReducerState, getApiStateObject } from '@leveris/library-utils/reducer'

import { LIBRARY_NAME } from '../config'
import { REDUCER_NAME } from './reducer'

/**
 * Get reducer state
 *
 * @param {Object} state
 * @returns {Immutable.map}
 */
export const getState = state => getLibraryReducerState(state, LIBRARY_NAME, REDUCER_NAME)

export const getRateSets = createSelector(
  getState,
  state => state.get('data', Map())
)

export const getApiState = createSelector(
  getState,
  state => getApiStateObject(state.get('apiState', Map()))
)

export default createStructuredSelector({
  rateSets: getRateSets,
  apiState: getApiState,
})

