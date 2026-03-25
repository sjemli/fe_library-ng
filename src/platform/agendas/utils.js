import { AS_AGENDA_SYSTEM } from './constants'
import { REDUCER_NAME } from './reducer'

/**
 * Return value of given key in agenda
 *
 * @param {string} key - key in system agenda
 * @param {Object} state - redux state
 * @param {string} [type=AS_AGENDA_SYSTEM] - type of agenda
 * @return {*}
 */
export const getAgenda = (key, state, type = AS_AGENDA_SYSTEM) => {
  return state.root[REDUCER_NAME].getIn([
    type,
    key,
  ])
}

