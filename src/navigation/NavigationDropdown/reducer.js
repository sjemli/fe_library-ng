import { Map } from 'immutable'

import {
  RESET_STORE,
} from '@leveris/library-common/constants/actions'

import {
  NAVIGATION_DROPDOWN_OPEN,
  NAVIGATION_DROPDOWN_CLOSE,
  NAVIGATION_DROPDOWN_SET_ACTIVE,
  NAVIGATION_DROPDOWN_SET_TITLE,
  NAVIGATION_DROPDOWN_REDUCER,
} from './constants'

const initialState = Map({
  open: Map(),
  active: Map(),
  titles: Map(),
})

export const REDUCER_NAME = NAVIGATION_DROPDOWN_REDUCER

/**
 * Redux data transformer for dropdown container
 *
 * @param {Immutable.Map} state - redux subtree store state
 * @param {Object} action - redux action to be processed
 *
 * @return {Immutable.Map} new (transformed) redux state
 */
export default (state = initialState, action) => {
  switch (action.type) {

    case NAVIGATION_DROPDOWN_OPEN:
      return state.setIn(['open', action.dropdownId], true)

    case NAVIGATION_DROPDOWN_CLOSE:
      return state.deleteIn(['open', action.dropdownId])

    case NAVIGATION_DROPDOWN_SET_ACTIVE:
      return state.setIn(['active', action.dropdownId], action.itemId)

    case NAVIGATION_DROPDOWN_SET_TITLE:
      return state.setIn(['titles', action.dropdownId], action.title)

    case RESET_STORE: {
      return initialState
    }
  }

  return state
}
