import { Map } from 'immutable'

import { createSelector } from 'reselect'
import { REDUCER_NAME } from './reducer'

/**
 * Selector for codelist
 */
export const getCodeLists = createSelector(
  state => state.library[REDUCER_NAME]['codelists'].get('lists', Map()),
  codelists => codelists
)
/**
 * Selector for codelist queue
 */
export const getCodeListQueue = createSelector(
  state => state.library[REDUCER_NAME]['codelists'].get('queue', Map()),
  queue => queue
)

export default createSelector(
  [getCodeLists],
  codelists => codelists
)
