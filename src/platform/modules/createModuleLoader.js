import { isDefined, isFunction } from '@leveris/library-utils/common'
import { reportError, ERROR_CATEGORY } from '@leveris/library-utils/errors'

import {
  moduleNotAvailable,
  moduleLoaded,
  moduleUnloaded,
  setAppReady,
} from './actions'

import { createStore } from './store'

import {
  MODS_MODULE_LOADER_EVENT_READY,
  MODS_MODULE_LOADER_EVENT_MODULE_LOAD,
} from './constants'

/**
 * Normalizes module's name
 * @param {string} name
 * @returns {string}
 */
const normalizeModuleName = name => name.replace(/\-+/g, '_')

/**
 * Factory for module loader. It creates closure and exports some methods.
 * @param {Array.<string>} modules
 *
 * @returns {Object}
 */
export const createModuleLoader = modules => {
  const availableModules = modules.map(normalizeModuleName)
  const moduleLoaderStore = createStore(availableModules)

  let reduxStore = undefined

  const listeners = []

  /**
   * Notify listeners
   * @param {string} event
   */
  const notify = (event, ...args) => {
    listeners.forEach(listener => listener(event, ...args))
  }

  /**
   * Runs onLoad handlers for queued modules
   */
  const processOnLoadQueue = () => {
    moduleLoaderStore.getLoadQueue().forEach(handleOnLoad)
    moduleLoaderStore.resetLoadQueue()
  }

  /**
   * Sets not ready state for modules
   * @param {boolean} isReady
   */
  const setReady = isReady => {
    if (isReady) {
      notify(MODS_MODULE_LOADER_EVENT_READY)
      processOnLoadQueue()
    }
    reduxStore.dispatch(setAppReady(isReady))
  }

  /**
   * Registers loaded module and returns promise with resolved module
   *
   * @param {string} name - module's name
   * @param {Object} ui - loaded and evaluated UI
   *
   * @returns {Promise}
   */
  const registerModule = (name, ui) => {
    const module = {
      name,
      ...ui,
    }

    moduleLoaderStore.setLoadedModule(name, module)
    moduleLoaderStore.removeLoadingModule(name)

    if (isDefined(module)) {
      // Register new reducers
      if (module.reducer) {
        moduleLoaderStore.addReducer(name, module.reducer)
      }
    }

    reduxStore.dispatch(moduleLoaded(name, module))

    if (module.onLoad) {
      moduleLoaderStore.queueModuleOnLoad(module.name)
    }

    notify(MODS_MODULE_LOADER_EVENT_MODULE_LOAD, module)
    return Promise.resolve(module)
  }

  /**
   * Loads modules ui
   *
   * @param {string} name - name of the module to be loaded
   * @returns {Promise}
   */
  const loadModuleFile = name => {
    const loadedModules = require('dynamic-leveris-module-loader!')
    const moduleName = String(name).replace(/_/g, '-')
    if (isDefined(loadedModules[moduleName]) && isFunction(loadedModules[moduleName])) {
      return loadedModules[moduleName]()
    }
    return Promise.reject(new Error(`${moduleName} js module not available`))
  }


  /**
   * Loads requested module if not loaded yet. Module consists of API (optional)
   * and UI. It returns promise which is resolved when all parts are loaded (API and UI).
   *
   * @param {string} name - name of the module to be loaded
   *
   * @returns {promise}
   */
  const loadModule = name => {

    if (!moduleLoaderStore.isModuleLoaded(name) && !moduleLoaderStore.isModuleLoading(name)) {

      if (!availableModules.find(mod => mod === name)) {
        reduxStore.dispatch(moduleNotAvailable(name))
        return Promise.resolve(null)
      }

      module.lastError = undefined

      return moduleLoaderStore.setLoadingModule(
        name,
        loadModuleFile(name).then(data => {
          return registerModule(name, data)
        })
      ).catch(error => {
        reportError(
          ERROR_CATEGORY.MODULE_LOAD,
          error.toString(),
          error.stack,
          {
            name,
          }
        )
        module.lastError = error
        moduleLoaderStore.removeLoadingModule(name)
      })
    } else {
      if (moduleLoaderStore.isModuleLoading(name)) {
        return moduleLoaderStore.getLoadingModulePromise(name)
      }

      return Promise.resolve(moduleLoaderStore.getLoadedModule(name))
    }
  }

  /**
   * Unloads module
   *
   * @param {string} moduleName - module to unload
   */
  const unloadModule = moduleName => {
    moduleLoaderStore.removeLoadedModule(moduleName)
    reduxStore.dispatch(moduleUnloaded(moduleName))
  }

  /**
   * Loads all available modules
   * Returns promise and fullfils it when all modules are loaded
   * @returns {Promise}
   */
  const loadModules = () => {
    return Promise.all(
      availableModules.map(loadModule)
    )
  }

  /**
   * Retruns reducer for modules
   * @returns {function}
   */
  const getReducer = () => {

    return (state = {}, action) => {
      const newState = {}

      // If there is new reducer we store it.
      // It's not advised to remove old reducers as some connected
      // components might rely on it and it would throw unexpected errors
      moduleLoaderStore.getReducers().forEach((reducer, moduleName) => {
        const moduleLoaded = moduleLoaderStore.isModuleLoaded(moduleName)

        newState[moduleName] = reducer(
          moduleLoaded ? state[moduleName] : undefined,
          action
        )
      })

      return newState
    }
  }

  /**
   * Handle on load
   *
   * @param {string} moduleName - name of module to invoke the callback on
   */
  const handleOnLoad = moduleName => {
    const module = moduleLoaderStore.getLoadedModule(moduleName)

    if (module && typeof module.onLoad === 'function') {
      const shared = reduxStore.getState().root.shared.getIn(['modules', moduleName])
      const fakeStore = {
        dispatch: reduxStore.dispatch,
        getState: reduxStore.getState,
      }
      module.onLoad.call(
        module,
        fakeStore,
        shared,
        // (...args) => setShared(moduleName, ...args)
      )
    }
  }

  const {
    isModuleLoaded,
    isModuleAvailable,
    getLoadedModule,
    getLoadedModules,
  } = moduleLoaderStore

  return {
    setStore(store) {
      if (store) {
        reduxStore = store
      }
    },
    loadModules() {
      loadModules().then(() => {
        setReady(true)
      })
    },
    isModuleLoaded,
    isModuleAvailable,
    getLoadedModules,
    getLoadedModule,
    loadModule,
    unloadModule,
    getReducer,
    subscribe(listener) {
      const index = listeners.push(listener)
      return () => listeners.splice(index, 1)
    },
  }
}

