import { callApi } from '@leveris/platform-api'

import {
  AS_ENVIRONMENT_SET_ENVIRONMENTS,
} from './constants'

/**
 * Action creator for set enviroments
 * @param {Object} enviroments
 * @return {Object}
 */
export const setEnvironments = enviroments => ({
  type: AS_ENVIRONMENT_SET_ENVIRONMENTS,
  payload: enviroments,
})

/**
 * Load env
 * @returns {Object}
 */
export const loadEnv = () => callApi({
  endpoint: {
    path: `${process.env.INIT_SERVICE_PREFIX}/api/public/!env`,
  },
  actions: {
    success: setEnvironments,
  },
  noAuth: true,
})
