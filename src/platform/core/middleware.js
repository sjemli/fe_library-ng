import { replace } from 'connected-react-router'

import {
  AS_RESET_CONTEXT,
} from '@leveris/platform-auth/constants'
import {
  prefixedRelativeUrl,
} from '@leveris/library-utils/common'
import { loadRights } from '@leveris/platform-rights'
import { isAuthenticated } from '@leveris/platform-auth'
import { resetStore } from '@leveris/library-common/actions/system'
import {
  setupShared,
} from '@leveris/platform-shared'

/**
 * Reset context and reload mice mw
 * @param {Object} config
 * @param {Object} moduleLoader
 * @returns {function}
 */
export default (config, moduleLoader) => store => next => action => {
  if (action.type === AS_RESET_CONTEXT) {
    store.dispatch([
      isAuthenticated() && loadRights(config.session.sessionEndpoints),
      resetStore(),
    ])

    setupShared(
      store,
      config.shared,
      moduleLoader,
    )

    // load init
    if (action.logout) {
      store.dispatch(replace(prefixedRelativeUrl('/')))
    }
  }

  return next(action)
}
