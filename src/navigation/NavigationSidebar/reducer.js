import { Map } from 'immutable'

import {
  RESET_STORE,
} from '@leveris/library-common/constants/actions'
import {
  handleActions,
} from '@leveris/library-utils/reducer'

import {
  NAVIGATION_TREE_SET_ACTIVE,
} from './constants'

export const REDUCER_NAME = 'lib_navigation_tree'

const initialState = Map({
  active: Map(),
})

export default handleActions({
  [NAVIGATION_TREE_SET_ACTIVE]: (state, action) => {
    return state.setIn(['active', action.menuId], action.itemId)
  },
  [RESET_STORE]: initialState,
}, initialState)
