import { AS_AGENDA_CONTEXT, REDUCER_NAME } from '@leveris/platform-agendas'
import { AS_CONTEXT_ID } from './constants'

/**
 * Returns context from state
 * @param {Object} state - redux state
 * @returns {?string}
 */
export const getContext = state => {
  return state.root[REDUCER_NAME].getIn([
    AS_AGENDA_CONTEXT,
    AS_CONTEXT_ID,
  ])
}

