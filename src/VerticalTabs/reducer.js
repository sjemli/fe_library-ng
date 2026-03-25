import { Map } from 'immutable'

import {
  RESET_STORE,
} from '@leveris/library-common/constants/actions'

import {
  VERTICAL_TABS_RESET,
  VERTICAL_TABS_RESET_TABS_GROUP,
  VERTICAL_TABS_ADD_TABS_GROUP,
  VERTICAL_TABS_UPDATE_TABS_GROUP,
  VERTICAL_TABS_REMOVE_TABS_GROUP,
  VERTICAL_TABS_SET_ACTIVE_TAB,
} from './constants'

const initialState = Map({})

export const REDUCER_NAME = 'verticalTabs'

/**
 * Vertical tabs reducer
 * @param {Immutable.Map?} state
 * @param {Object} action
 * @returns {Immutable.Map}
 */
export default (state = initialState, action) => {

  const {
    type,
    groupName,
    tabs,
    active,
  } = action

  switch (type) {
    case RESET_STORE:
    case VERTICAL_TABS_RESET:
      return initialState

    case VERTICAL_TABS_RESET_TABS_GROUP:
      return state.setIn([groupName, 'active'], void 0)

    case VERTICAL_TABS_ADD_TABS_GROUP:
      return state.merge({
        [groupName]: {
          tabs,
          active,
        },
      })

    case VERTICAL_TABS_UPDATE_TABS_GROUP:
      return state.setIn([groupName, 'tabs'], tabs)

    case VERTICAL_TABS_REMOVE_TABS_GROUP:
      return state.delete(groupName)

    case VERTICAL_TABS_SET_ACTIVE_TAB:
      return state.setIn([groupName, 'active'], active)

  }

  return state
}
