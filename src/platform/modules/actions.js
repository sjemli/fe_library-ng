import {
  MODS_MODULE_LOADED,
  MODS_MODULE_UNLOADED,
  MODS_MODULE_NOT_AVAILABLE,
  MODS_APP_READY,
} from './constants'

/**
 * Creates MODS_MODULE_NOT_AVAILABLE action
 *
 * @param {string} name - module name
 *
 * @returns {Object} redux action
 */
export const moduleNotAvailable = name => ({
  type: MODS_MODULE_NOT_AVAILABLE,
  name,
})

/**
 * Creates MODS_MODULE_LOADED action
 *
 * @param {string} name - module name
 * @param {Object} module - loaded module
 *
 * @returns {Object} redux action
 */
export const moduleLoaded = (name, module) => ({
  type: MODS_MODULE_LOADED,
  name,
  module,
})

/**
 * Creates MODS_MODULE_UNLOAD action
 *
 * @param {string} name - module name
 *
 * @returns {Object} redux action
 */
export const moduleUnloaded = name => ({
  type: MODS_MODULE_UNLOADED,
  name,
})

/**
 * Set modules ready
 *
 * @param {boolean} isReady
 * @returns {Object}
 */
export const setAppReady = isReady => ({
  type: MODS_APP_READY,
  payload: isReady,
})
