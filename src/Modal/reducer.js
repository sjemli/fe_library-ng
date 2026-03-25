import { Map } from 'immutable'

import {
  MODAL_SHOW,
  MODAL_HIDE,
  MODALS_HIDE,
  MODAL_SET_SCOPE,
  MODAL_SCOPE_TYPE,
} from './constants'

import { RESET_STORE } from '@leveris/library-common/constants/actions.js'
import { LIBRARY_GROUP_REDUCER_NAME } from '@leveris/library-common/constants/reducer'

const initialState = Map()

export const REDUCER_NAME = 'modal'

/**
 * Get modal data
 * @param {Object} state
 * @return {Immutable.Map}
 */
export const getData = state => (state[LIBRARY_GROUP_REDUCER_NAME] || {})[REDUCER_NAME] || Map()

/**
 * Redux data transformer for modal container
 * @param {boolean} state
 * @param {Object} action
 * @returns {ReactElement}
 */
export default (state = initialState, action) => {

  const {
    type,
    data,
    modalId,
    legacy,
    scope,
  } = action

  switch (type) {

    case MODAL_SHOW:
      // @LEGACY
      return state.set(modalId, Map({
        data,
        legacy, // this enables us to use legacy showModal(<Modal .. />)
        id: modalId,
        scope: MODAL_SCOPE_TYPE.GENERAL,
      }))

    case MODAL_SET_SCOPE:
      return state.updateIn(
        [modalId],
        item => item.set('scope', scope)
      )

    case MODAL_HIDE:
      // @LEGACY
      if (typeof modalId === 'string') {
        return state.delete(modalId) // keep only this line when no legacy modals are present
      } else {
        return state.filter(modal => modal.get('legacy') === false)
      }

    case MODALS_HIDE:
      if (scope === MODAL_SCOPE_TYPE.ALL) {
        return initialState
      } else {
        return state.filter(
          value => value.get('scope') !== scope
        )
      }

    case RESET_STORE:
      return initialState

  }

  return state
}
