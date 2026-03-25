import { getEnvironmentState } from './selectors'

/**
 * Helper for get enviroment from store
 *
 * @param {Object} state
 * @param {string} key
 * @param {*} [defaultValue]
 * @return {*}
 */
export const getEnvironment = (state, key, defaultValue) => {
  return getEnvironmentState(state).get(key, defaultValue)
}
