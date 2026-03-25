import {
  AS_SET_PATHS,
  AS_GO_TO,
} from './constants'

/**
 * Set path structure
 *
 * @param {Object} paths
 * @return {Object}
 */
export const setPaths = paths => ({
  type: AS_SET_PATHS,
  paths,
})

/**
 * Go to a path
 * @param {string} path
 * @param {Object} params
 * @param {Object} queryParams
 * @returns {Object}
 */
export const goTo = (path, params, queryParams) => ({
  type: AS_GO_TO,
  path,
  params,
  queryParams,
})
