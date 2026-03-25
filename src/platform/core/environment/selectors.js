import { REDUCER_NAME } from './reducer'
import { createStructuredSelector } from 'reselect'
import { Map } from 'immutable'

/**
 * Get environment state
 *
 * @param {Object} state
 * @return {Immutable.Map}
 */
export const getEnvironmentState = state => state.root[REDUCER_NAME] || Map()

export default createStructuredSelector({
  environment: getEnvironmentState,
})
