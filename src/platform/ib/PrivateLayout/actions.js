import { callApi } from '@leveris/platform-api'
import partyEndpoints from '@leveris/endpoints-mw-party-ib-party-user-ib'

import {
  IB_PRIVATE_LAYOUT_RESET,
  IB_SET_ONBOARDING_DONE,
  IB_GET_USER_NAME_SUCCESS,
  IB_GET_USER_NAME_REQUEST,
  IB_GET_USER_NAME_ERROR,
} from './constants'

/**
 * Reset state
 * @returns {Object}
 */
export const resetState = () => {
  return {
    type: IB_PRIVATE_LAYOUT_RESET,
  }
}

/**
 * Onboarding process finished callback
 * @returns {Object}
 */
export const setOnboardingDone = () => {
  return {
    type: IB_SET_ONBOARDING_DONE,
  }
}

/**
 * Get user name
 * @return {Object}
 */
export const getUserName = () => callApi({
  endpoint: partyEndpoints.getUsersName,
  actions: {
    request: IB_GET_USER_NAME_REQUEST,
    success: IB_GET_USER_NAME_SUCCESS,
    error: IB_GET_USER_NAME_ERROR,
  },
})

