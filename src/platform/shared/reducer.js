import { Map } from 'immutable'
import deepmerge from 'deepmerge'

import {
  handleActions,
} from '@leveris/library-utils/reducer'

import {
  LIB_SHARED_SET,
  LIB_SHARED_KEY_SET,
  LIB_SHARED_RESET,
  LIB_SHARED_KEY_RESET,
} from './constants'

export const REDUCER_NAME = 'shared'

const initialState = Map({
  modules: Map(),
})

/**
 * AppStore Modules Redux subtree reducer
 *
 * @param {Immutable.Map} state - store subtree
 * @param {Object} action - redux action
 *
 * @returns {Immutable.Map} new store subtree
 */
export default handleActions({
  [LIB_SHARED_SET]: (state, action) => {
    const { config = {}, ...data } = action.payload || {}

    return Object.keys(data).reduce((state, dest) => {
      const moduleData = data[dest]

      return Object.keys(moduleData).reduce((state, key) => {
        const keyPath = ['modules', dest, key]
        const currentData = state.getIn(keyPath)
        const newData = moduleData[key]

        return state.setIn(
          keyPath,
          currentData && typeof currentData === 'object' && typeof newData === 'object'
            ? deepmerge(currentData, newData)
            : newData
        )
      }, state)
    }, state.set('config', deepmerge(config, state.get('config', {}))))
  },
  [LIB_SHARED_KEY_SET]: (state, action) => {
    const {
      moduleName,
      key,
      value,
    } = action

    const modules = deepmerge(state.getIn(['modules', moduleName, key], Map()), value)
    return state.setIn(['modules', moduleName, key], modules)
  },
  [LIB_SHARED_KEY_RESET]: (state, action) => {
    const {
      moduleName,
      key,
    } = action

    return state.deleteIn(['modules', moduleName, key])
  },
  [LIB_SHARED_RESET]: () => initialState,
}, initialState)
