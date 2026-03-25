import { fromJS } from 'immutable'

import { RESET_STORE } from '@leveris/library-common/constants/actions'
import {
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
  getInitialApiState,
} from '@leveris/library-utils/reducer'

import {
  IB_GET_ON_DEVICE_SECRET_REQUEST,
  IB_GET_ON_DEVICE_SECRET_SUCCESS,
  IB_GET_ON_DEVICE_SECRET_ERROR,
  IB_MOBILE_CREDENTIALS_RESET,
  IB_MOBILE_CREDENTIALS_FORM_INPUTS,
  IB_ON_DEVICE_PREFIX,
} from './constants'

const initialState = fromJS({
  ...getInitialApiState(IB_ON_DEVICE_PREFIX),
  deviceSecret: false,
})

export const REDUCER_NAME = 'mobileCredentials'

/**
 * Mobile credentials reducer
 * keeps on-device secret
 *
 * @param {Immutable.Map} state
 * @param {Object} action
 *
 * @return {Immutable.Map}
 */
export const reducer = (state = initialState, action) => {

  const {
    type,
    payload = {},
    formData = {},
  } = action

  switch (type) {

    case RESET_STORE:
    case IB_MOBILE_CREDENTIALS_RESET:
      return initialState

    case IB_GET_ON_DEVICE_SECRET_REQUEST:
      return getRequestingApiState(state, IB_ON_DEVICE_PREFIX).merge({
        deviceSecret: false,
      })

    case IB_GET_ON_DEVICE_SECRET_SUCCESS:
      return getLoadedApiState(state, IB_ON_DEVICE_PREFIX).merge({
        deviceSecret: payload.onDeviceSecret,
        deviceName: formData[IB_MOBILE_CREDENTIALS_FORM_INPUTS.DEVICE_NAME],
        deviceId: formData[IB_MOBILE_CREDENTIALS_FORM_INPUTS.DEVICE_ID],
      })

    case IB_GET_ON_DEVICE_SECRET_ERROR:
      return getErrorApiState(state, IB_ON_DEVICE_PREFIX)

  }

  return state
}

