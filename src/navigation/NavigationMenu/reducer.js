import { List, fromJS } from 'immutable'

import {
  RESET_STORE,
} from '@leveris/library-common/constants/actions'

import {
  NAVIGATION_MENU_SET_ITEMS,
  NAVIGATION_MENU_SET_ACTIVE,
  NAVIGATION_MENU_REDUCER,
} from './constants'

const initialState = fromJS({
  items: [],
})

export const REDUCER_NAME = NAVIGATION_MENU_REDUCER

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

    case NAVIGATION_MENU_SET_ITEMS:
      return state.set('items', List(action.items))

    case NAVIGATION_MENU_SET_ACTIVE:
      return state.set('activeItem', action.item)

    case RESET_STORE: {
      return initialState
    }
  }

  return state
}

