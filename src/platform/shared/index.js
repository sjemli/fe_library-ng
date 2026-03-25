import {
  setShared,
  resetShared,
} from './actions'
import reducer, { REDUCER_NAME } from './reducer'
import injectShared from './decorator'
import {
  getShared,
  getModuleShared,
  getSharedConfig,
} from './utils'
import {
  LIB_SHARED_KEY,
} from './constants'

import {
  useShared,
} from './hooks'

import { isAuthenticated } from '@leveris/platform-auth/utils'

export {
  reducer,
  REDUCER_NAME,
  injectShared,
  getShared,
  getModuleShared,
  getSharedConfig,
  useShared,
  LIB_SHARED_KEY,
}

/**
 * Setup shared
 *
 * @param {Object} store
 * @param {Object?} appShared
 * @param {Object} moduleLoader
 */
export const setupShared = (store, appShared = {}, moduleLoader) => {
  store.dispatch(resetShared())

  if (appShared) {
    const sharedData = (isAuthenticated()
      ? appShared.private
      : appShared.public) || {}

    sharedData.config = appShared.config

    if (sharedData) {
      store.dispatch(setShared(sharedData))
    }
  }

  moduleLoader.getLoadedModules().forEach(module => {
    if (module.shared) {
      store.dispatch(setShared(module.shared))
    }
  })

}
