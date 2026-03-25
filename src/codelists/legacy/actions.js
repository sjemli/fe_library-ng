import { callApi } from '@leveris/platform-api'

import {
  LIB_GET_CODELIST_LEGACY_REQUEST,
  LIB_GET_CODELIST_LEGACY_SUCCESS,
  LIB_GET_CODELIST_LEGACY_ERROR,
} from './constants'

import { isAuthenticated } from '@leveris/platform-auth'

import { REDUCER_NAME as LIB_REDUCER_NAME } from '../reducer'
import { getCodelistEndpoint } from './utils'

/**
 * Action create for get codelists from server
 *
 * @param  {string} service
 * @param  {array.<string>} filter
 * @return {function}
 */
export const getCodeLists = (service, filter = []) => (dispatch, getState) => {

  const state = getState()
  const {
    library: {
      [LIB_REDUCER_NAME]: {
        legacy: codelists,
      },
    } = {},
  } = getState()

  if (codelists.hasIn(['queue', service]) === false) {
    const endpoint = getCodelistEndpoint(state, service, isAuthenticated())

    return dispatch(
      callApi(
        getApiCall(endpoint, filter),
        {
          service,
          name: service,
        }
      )
    )
  }
}

/**
 * Create request object
 *
 * @param  {Object}  endpoint
 * @param  {array.<string>} filter - without filter - get all codelists
 * @return {[type]}
 */
const getApiCall = (endpoint, filter = []) => {
  const endpointObject = {
    endpoint,
    actions: {
      request: LIB_GET_CODELIST_LEGACY_REQUEST,
      success: LIB_GET_CODELIST_LEGACY_SUCCESS,
      error: LIB_GET_CODELIST_LEGACY_ERROR,
    },
    body: {
      filter,
    },
  }

  return endpointObject
}
