import { callApi } from '@leveris/platform-api'

import {
  PLR_LOAD_RIGHTS_REQUEST,
  PLR_LOAD_RIGHTS_SUCCESS,
  PLR_LOAD_RIGHTS_ERROR,
  PLR_LOAD_ENTITY_RIGHTS_REQUEST,
  PLR_LOAD_ENTITY_RIGHTS_SUCCESS,
  PLR_LOAD_ENTITY_RIGHTS_ERROR,
  PLR_LOAD_ENTITY_RIGHTS_RESET,
} from './constants'

/**
 * Load rights
 * @param {Object} endpoint
 * @returns {Object}
 */
export const loadRights = endpoint => callApi({
  endpoint: endpoint.postRightsList,
  actions: {
    request: PLR_LOAD_RIGHTS_REQUEST,
    success: PLR_LOAD_RIGHTS_SUCCESS,
    error: PLR_LOAD_RIGHTS_ERROR,
  },
  body: {},
})

/**
 * Load rights for specific id
 * @param {Object} endpoint
 * @param {string} id
 * @param {string} [paramName=id]
 * @returns {Object}
 */
export const loadEntityRights = (endpoint, id, paramName = 'id') => callApi({
  endpoint,
  actions: {
    request: PLR_LOAD_ENTITY_RIGHTS_REQUEST,
    success: PLR_LOAD_ENTITY_RIGHTS_SUCCESS,
    error: PLR_LOAD_ENTITY_RIGHTS_ERROR,
  },
  params: {
    [paramName]: id,
  },
}, { id, endpoint })

/**
 * Reset rights for entity
 * @param {Object} endpoint
 * @param {string} id
 * @return {Object}
 */
export const entityRightsReset = (endpoint, id) => ({
  type: PLR_LOAD_ENTITY_RIGHTS_RESET,
  endpoint,
  id,
})
