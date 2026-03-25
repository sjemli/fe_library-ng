import { Map } from 'immutable'

import { REDUCER_NAME } from './reducer'
import { LIB_SHARED_KEY } from './constants'

/**
 * Get shared from reducer state
 * @param {Object} state Reducer state
 * @param {string} moduleName Module name
 * @param {string} [key]
 * @return {*}
 */
export const getModuleShared = (state, moduleName, key) => {
  const getInPath = [ 'modules', moduleName ]

  if (key) {
    getInPath.push(key)
  }

  return getShared(state).getIn(getInPath)
}

/**
 * Get config from shared
 * @param {Object} state
 * @param {string} key
 * @return {Object}
 */
export const getSharedConfigAll = state => getShared(state).get(LIB_SHARED_KEY.CONFIG, {})

/**
 * Get config from shared with key
 *
 * @todo Not renamed to getSharedConfigKey, because it is used outside this package
 * @param {Object} state
 * @param {string} key
 * @return {*}
 */
export const getSharedConfig = (state, key) => {
  return getSharedConfigAll(state)?.[key]
}

/**
 * Get shared from reducer state
 * @param {Object} state Reducer state
 * @return {Immutable.Map}
 */
export const getShared = state => (state.root[REDUCER_NAME] || Map())

