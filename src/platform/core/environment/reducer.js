import { Map, fromJS } from 'immutable'

import { AS_ENVIRONMENT_SET_ENVIRONMENTS } from './constants'
const initialState = Map()

export const REDUCER_NAME = 'environment'

/**
 * Reducer for mice enviroments
 * @param {Immutable.Map} [state]
 * @param {Object} action
 * @return {Immutable.Map}
 */
export default (state = initialState, action) => {
  const {
    type,
    payload = {},
  } = action

  const {
    flags = '',
    ...rest
  } = (payload || {})

  const environment = fromJS({
    ...rest,
    flags: flags.split(' '),
  })

  if (type === AS_ENVIRONMENT_SET_ENVIRONMENTS) {
    return state.merge(environment)
  }

  return state
}
