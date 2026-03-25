import { Map, List } from 'immutable'
/**
 * Module loader store
 */

const LOADED_MODULES = 'loadedModules'
const AVAILABLE_MODULES = 'availableModules'
const LOADING_MODULES = 'loadingModules'
const REDUCERS = 'reducers'
const CACHE = 'cache'
const ONLOAD_QUEUE = 'onLoadQueue'

/**
 * Create module loader store
 * @param {Array.<string>} availableModules
 * @return {Object}
 */
export const createStore = availableModules => {
  let moduleState = Map({
    [CACHE]: Map(),
    [AVAILABLE_MODULES]: availableModules.reduce((acc, mod) => acc.set(mod, true), Map()),
    [LOADED_MODULES]: Map(),
    [LOADING_MODULES]: Map(),
    [REDUCERS]: Map(),
    [ONLOAD_QUEUE]: List(),
  })

  /**
   * Returns loaded modules from module's state
   * @returns {Immutavle.Map}
   */
  const getLoadedModules = () => moduleState.get(LOADED_MODULES)

  /**
   * Gets loaded module
   * @param {string} moduleName
   * @returns {Object}
   */
  const getLoadedModule = moduleName =>
    getLoadedModules().get(moduleName)

  /**
   * Sets loaded module
   * @param {string} moduleName
   * @param {Object} module
   * @returns {*}
   */
  const setLoadedModule = (moduleName, module) =>
    moduleState = moduleState.update(
      LOADED_MODULES,
      loadedModules => loadedModules.set(moduleName, module),
    )

  /**
   * Returns loaded modules from module's state
   * @returns {Map}
   */
  const getLoadingModules = () =>
    moduleState.get(LOADING_MODULES)

  /**
   * Saves loading module's promise
   * @param {string} moduleName
   * @param {Promise} promise
   *
   * @returns {Promise}
   */
  const setLoadingModule = (moduleName, promise) => {
    moduleState = moduleState.update(
      LOADING_MODULES,
      loadingModules => loadingModules.set(moduleName, promise),
    )

    return promise
  }


  /**
   * Returns loading promise for given module
   *
   * @param {string} moduleName
   * @returns {?Promise}
   */
  const getLoadingModulePromise = moduleName => moduleState.getIn([
    LOADING_MODULES,
    moduleName,
  ])

  /**
   * Adds module to on load queue
   *
   * @param {string} moduleName
   * @returns {*}
   */
  const queueModuleOnLoad = moduleName =>
    moduleState = moduleState.update(
      ONLOAD_QUEUE,
      queue => queue.push(moduleName),
    )

  /**
   * Get load queue
   * @returns {Immutable.List}
   */
  const getLoadQueue = () => moduleState.get(ONLOAD_QUEUE)


  /**
   * Reset load queue
   * @returns {*}
   */
  const resetLoadQueue = () => moduleState.set(ONLOAD_QUEUE, List())

  /**
   * Get reducers
   * @returns {Immutable.Map}
   */
  const getReducers = () => moduleState.get(REDUCERS)

  /**
   * Add new reducer
   * @param {string} moduleName
   * @param {function} reducer
   * @returns {Immutable.Map}
   */
  const addReducer = (moduleName, reducer) => moduleState = moduleState.setIn([
    REDUCERS,
    moduleName,
  ], reducer)

  /**
   * Sets value in a cache and retruns stored value
   *
   * @param {string} key
   * @param {*} value
   *
   * @returns {*}
   */
  const setCache = (key, value) => {
    moduleState = moduleState.setIn([CACHE, key], value)
    return value
  }

  /**
   * Gets data from cache
   * @param {string} key
   * @returns {*}
   */
  const getFromCache = key => moduleState.getIn([
    CACHE,
    key,
  ])

  /**
   * Clears cache
   *
   * @returns {Object}
   */
  const clearCache = () => moduleState = moduleState.set(CACHE, Map())

  /**
   * Checks whether module is loaded or not
   * @param {string} moduleName
   * @returns {?Object}
   */

  /**
   * Checks whether module is loaded or not
   * @param {string} moduleName
   * @returns {boolean}
   */
  const isModuleLoaded = moduleName => moduleState.hasIn([
    LOADED_MODULES,
    moduleName,
  ])

  /**
   * Checks whether module is loaded or not
   * @param {string} moduleName
   * @returns {boolean}
   */
  const isModuleLoading = moduleName => moduleState.hasIn([
    LOADING_MODULES,
    moduleName,
  ])

  /**
   * Removes module from loading
   * @param {string} moduleName
   * @returns {*}
   */
  const removeLoadingModule = moduleName => moduleState = moduleState.deleteIn([
    LOADING_MODULES,
    moduleName,
  ])

  /**
   * Removes module from loading
   * @param {string} moduleName
   * @returns {*}
   */
  const removeLoadedModule = moduleName => moduleState = moduleState.deleteIn([
    LOADED_MODULES,
    moduleName,
  ])

  /**
   * Checks whether module is available or not
   * @param {string} moduleName
   * @returns {boolean}
   */
  const isModuleAvailable = moduleName => moduleState.getIn([
    AVAILABLE_MODULES,
    moduleName,
  ])

  return {
    getLoadedModule,
    getLoadedModules,
    setLoadedModule,
    getLoadingModulePromise,
    getLoadingModules,
    setLoadingModule,
    addReducer,
    getReducers,
    queueModuleOnLoad,
    getLoadQueue,
    resetLoadQueue,
    setCache,
    getFromCache,
    clearCache,
    isModuleLoaded,
    isModuleLoading,
    isModuleAvailable,
    removeLoadingModule,
    removeLoadedModule,
  }
}
