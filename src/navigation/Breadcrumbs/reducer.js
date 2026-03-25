import { Map } from 'immutable'

import {
  RESET_STORE,
} from '@leveris/library-common/constants/actions'

import {
  NAVIGATION_BREADCRUMBS_SET_LINKS,
} from './constants'

const initialState = Map({
  menus: Map(),
})

export const REDUCER_NAME = 'breadcrumbs'

/**
 * Redux data transformer for breadcrumbs container
 *
 * @param {Immutable.Map} state
 * @param {Object} action
 *
 * @return {Immutable.Map}
 */
export default (state = initialState, action) => {
  const {
    type,
    menuName,
    content,
  } = action

  switch (type) {

    case NAVIGATION_BREADCRUMBS_SET_LINKS:
      return state.setIn(['menus', menuName], content)

    case RESET_STORE: {
      return initialState
    }

  }

  return state
}
