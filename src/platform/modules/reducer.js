import { Map } from 'immutable'

import { handleActions } from '@leveris/library-utils/reducer'

import {
  MODS_MODULE_LOADED,
  MODS_MODULE_UNLOADED,
  MODS_APP_READY,
} from './constants'

const initialState = Map({
  loaded: Map(),
  ready: false,
})

export const REDUCER_NAME = 'modules'

export default handleActions({
  [MODS_APP_READY]: (state, action) => state.set('ready', action.payload),
  [MODS_MODULE_LOADED]: (state, action) => state.setIn([ 'loaded', action.name ], true),
  [MODS_MODULE_UNLOADED]: (state, action) => state.deleteIn([ 'loaded', action.name ]),
}, initialState)
