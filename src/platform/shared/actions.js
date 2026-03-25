import {
  LIB_SHARED_SET,
  LIB_SHARED_KEY_SET,
  LIB_SHARED_RESET,
  LIB_SHARED_KEY_RESET,
} from './constants'

/**
 * Update shared data
 *
 * @param {Object} payload - merged shared data for mounted modules
 *
 * @returns {Object} redux action
 */
export const setShared = payload => ({
  type: LIB_SHARED_SET,
  payload,
})

/**
 * Reset shared
 *
 * @returns {Object} redux action
 */
export const resetShared = () => ({
  type: LIB_SHARED_RESET,
})

/**
 * Update module's shared data
 *
 * @param {string} moduleName - target module name
 * @param {string} key - key to set
 * @param {*} value - value to set
 *
 * @returns {Object} redux action
 */
export const setSharedKey = (moduleName, key, value) => ({
  type: LIB_SHARED_KEY_SET,
  moduleName,
  key,
  value,
})

/**
 * Reset module's shared data
 *
 * @param {string} moduleName - target module name
 * @param {string} key - key to reset
 *
 * @returns {Object} redux action
 */
export const resetSharedKey = (moduleName, key) => ({
  type: LIB_SHARED_KEY_RESET,
  moduleName,
  key,
})
