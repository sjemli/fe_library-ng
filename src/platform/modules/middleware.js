import {
  MODS_SET_AVAILABLE_MODULES,
} from './constants'

/**
 * Creates redux middleware
 *
 * @param {Object} moduleLoader - module loader instance
 *
 * @returns {function}
 */
export const moduleLoaderMiddleware = moduleLoader => store => next => action => // eslint-disable-line no-unused-vars, max-len
  action.type === MODS_SET_AVAILABLE_MODULES
    ? moduleLoader.setAvailableModules(action.availableModules)
    : next(action)

