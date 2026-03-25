import storage from '@leveris/library-utils/storage'

import { setAgenda } from '@leveris/platform-agendas/actions'
import { setStorage } from '@leveris/middleware-side-effect/actions'
import { AS_AGENDA_CONTEXT } from '@leveris/platform-agendas/constants'
import { setHeader } from '@leveris/platform-api'

import {
  AS_CONTEXT_ID,
  AS_CONTEXT_CHANGED,
} from './constants'

/**
 * Context action creator
 * @param {string} contextId - header name
 * @returns {function}
 */
export const setContext = contextId => dispatch => {
  if (contextId) {
    dispatch([
      setHeader('X-account-context', contextId),
      setAgenda(AS_AGENDA_CONTEXT, {
        [AS_CONTEXT_ID]: contextId,
      }),
      setStorage(AS_CONTEXT_ID, contextId),
      { type: AS_CONTEXT_CHANGED, contextId },
    ])
  }
}

/**
 * Set context from storage
 * @returns {function}
 */
export const setContextFromStorage = () => dispatch => {
  const contextId = storage.get(AS_CONTEXT_ID)

  if (contextId) {
    dispatch(setContext(contextId))
  }

}
