import { Map } from 'immutable'

import {
  LIB_TABS_SET_ACTIVE,
  LIB_TABS_SET_PREVIOUS,
  LIB_TABS_RESET_ACTIVE,
  LIB_TABS_RESET,
} from './constants'

const initialState = Map({})

export const REDUCER_NAME = 'tabs'

/**
 * Tabs reducer
 * @param {Immutable.Map?} state
 * @param {Object} action
 * @returns {Immutable.Map}
 */
export default (state = initialState, action) => {

  const {
    type,
  } = action

  switch (type) {

    case LIB_TABS_SET_ACTIVE: {
      return state.setIn([action.tabsName, 'active'], Map({
        id: action.id,
        payload: action.payload,
      }))
    }

    case LIB_TABS_SET_PREVIOUS:
      return state.setIn([action.tabsName, 'previous'], Map({
        id: action.id,
        payload: action.payload,
      }))

    case LIB_TABS_RESET_ACTIVE:
      return state.deleteIn([action.tabsName, 'active'])

    case LIB_TABS_RESET:
      if (action.tabsName) {
        return state.delete(action.tabsName)
      } else {
        return initialState
      }
  }

  return state
}
