import { resetContext } from '@leveris/platform-auth/actions'
import { AS_AUTH_TOKEN_EXPIRATION, AS_AUTH_TOKEN_KEY } from '@leveris/platform-auth/constants'

import { isEmptyString } from '@leveris/library-utils/common'
import { hasher } from '@leveris/library-utils/storage'

import { AS_STORAGE_UPDATE } from './constants'

export default store => next => async action => {
  const { type, payload = {} } = action

  if (type === AS_STORAGE_UPDATE) {
    const {
      key,
      oldValue,
      newValue,
    } = payload

    const authKeys = [
      hasher(AS_AUTH_TOKEN_EXPIRATION),
      hasher(AS_AUTH_TOKEN_KEY),
    ]

    // Find if something do with auth
    if (authKeys.indexOf(key) !== -1) {
      // Is it removing key
      if (isEmptyString(newValue)) {
        await store.dispatch(resetContext())
      }
    }

    // Storage clear actions
    if (isEmptyString(key) && isEmptyString(oldValue) && isEmptyString(newValue)) {
      await store.dispatch(resetContext())
    }

    // Reset context after token key is set
    if (key === hasher(AS_AUTH_TOKEN_KEY) && isEmptyString(oldValue) && !isEmptyString(newValue)) {
      await store.dispatch(resetContext())
    }
  }

  return next(action)
}
