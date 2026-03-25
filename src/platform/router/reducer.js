import {
  fromJS,
} from 'immutable'
import { LOCATION_CHANGE } from 'connected-react-router'

import {
  AS_SET_PATHS,
} from './constants'

const initialState = fromJS({
  paths: {},
  previousLocation: '',
  currentLocation: '',
})

export const REDUCER_NAME = 'router'

/**
 * Module router's reducer
 *
 * @param {Immutable.Map} state - state for this reducer
 * @param {Object} action - redux action
 *
 * @returns {Immutable.Map}
 */
export default (state = initialState, action) => {

  const {
    type,
    paths,
    payload = {},
  } = action

  switch (type) {

    case AS_SET_PATHS:
      return state.set('paths', fromJS(paths))

    case LOCATION_CHANGE:
      return state.set('previousLocation', state.get('currentLocation'))
        .set('currentLocation', payload.location.pathname)

  }

  return state
}
