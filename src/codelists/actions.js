import { callApi } from '@leveris/platform-api'

import {
  LIB_GET_CODELIST_SUCCESS,
  LIB_GET_CODELIST_REQUEST,
  LIB_GET_CODELIST_ERROR,
  LIB_GET_CODELIST_RESET,
} from './constants'

/**
 * Action creator for getting codelists from server
 *
 * @param  {Object} endpoint
 * @param  {Object} filter
 * @return {function}
 */
export const getCodeLists = (endpoint, filter = {}) => {
  const body = endpoint.method === 'post' ? { filter } : undefined

  return callApi({
    endpoint,
    actions: {
      request: LIB_GET_CODELIST_REQUEST,
      success: LIB_GET_CODELIST_SUCCESS,
      error: LIB_GET_CODELIST_ERROR,
    },
    body,
  }, {
    name: endpoint.path,
  })
}

/**
 * Reset codelists
 * @param {Object} endpoint
 * @return {Object}
 */
export const resetCodeLists = endpoint => ({
  type: LIB_GET_CODELIST_RESET,
  name: endpoint.path,
})

/**
 * Reload codelists
 * @param {Object} endpoint
 * @param {Object} filter
 * @returns {function}
 */
export const reloadCodeLists = (endpoint, filter = {}) => ([
  resetCodeLists(endpoint),
  getCodeLists(endpoint, filter),
])
