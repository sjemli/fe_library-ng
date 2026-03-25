import { fromJS } from 'immutable'
import { RESET_STORE } from '@leveris/library-common/constants/actions'

import {
  IB_PRIVATE_LAYOUT_RESET,
  IB_SET_ONBOARDING_DONE,
  IB_GET_USER_NAME_SUCCESS,
} from './constants'

const initialState = fromJS({
  onboardingDone: false,
  userName: undefined,
})

export const REDUCER_NAME = 'dashboard'

/**
 * Dashboard reducer
 * holds info about onboarding process
 *
 * @param {Immutable.Map} state
 * @param {Object} action
 *
 * @return {Immutable.Map}
 */
export const reducer = (state = initialState, action) => {

  const {
    type,
    payload,
  } = action

  switch (type) {

    case RESET_STORE:
    case IB_PRIVATE_LAYOUT_RESET:
      return initialState

    case IB_SET_ONBOARDING_DONE:
      return state.set('onboardingDone', true)

    case IB_GET_USER_NAME_SUCCESS:
      return state.set('userName', payload && payload.name)
  }

  return state
}

