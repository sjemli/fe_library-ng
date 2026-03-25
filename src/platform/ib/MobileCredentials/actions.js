import { ENDPOINTS } from '../endpoints'
import moduleApiCall from '../api'
import {
  IB_GET_ON_DEVICE_SECRET_REQUEST,
  IB_GET_ON_DEVICE_SECRET_SUCCESS,
  IB_GET_ON_DEVICE_SECRET_ERROR,
  IB_MOBILE_CREDENTIALS_RESET,
} from './constants'

/**
 * Reset local store
 * @returns {Object}
 */
export const resetState = () => ({
  type: IB_MOBILE_CREDENTIALS_RESET,
})

/**
 * Get on-device secret
 * @param {Object} payload
 * @param {Object} formName
 * @returns {Object}
 */
export const getOnDeviceSecret = (payload, formName) =>
  moduleApiCall({
    method: ENDPOINTS.GET_ON_DEVICE_SECRET,
    payload,
    actions: {
      request: IB_GET_ON_DEVICE_SECRET_REQUEST,
      success: IB_GET_ON_DEVICE_SECRET_SUCCESS,
      error: IB_GET_ON_DEVICE_SECRET_ERROR,
    },
  }, {
    formName,
    formData: payload,
  })
