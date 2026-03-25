import moduleApiCall from '../api'
import { ENDPOINTS } from '../endpoints'
import {
  IB_APPLICATION_LIST_REQUEST,
  IB_APPLICATION_LIST_SUCCESS,
  IB_APPLICATION_LIST_ERROR,
  IB_APPLICATION_DISABLE,
} from './constants'

/**
 * Get product application list
 * @param {Object} payload
 * @returns {Object}
 */
export const getProductApplicationList = payload => {
  return moduleApiCall({
    method: ENDPOINTS.GET_PRODUCT_APPLICATION_LIST,
    actions: {
      request: IB_APPLICATION_LIST_REQUEST,
      success: IB_APPLICATION_LIST_SUCCESS,
      error: IB_APPLICATION_LIST_ERROR,
    },
    payload,
  })
}

/**
 * Disable product application in product application list
 * @param {string} group
 * @param {string} name
 * @returns {Object}
 */
export const disableProductApplication = (group, name) => ({
  type: IB_APPLICATION_DISABLE,
  payload: {
    name,
    group,
  },
})
