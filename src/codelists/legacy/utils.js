import { Map } from 'immutable'

import { getAgenda } from '@leveris/platform-agendas/utils'

/**
 * Get service path
 * @param {Object} state - store's state
 * @param {string} service - service name
 *
 * @returns {?string}
*/
export const getServicePath = (state, service) => {
  const proxy = (getAgenda('services', state) || Map()).get(service)
  return proxy
}

/**
 * Get full object with endpoint for service
 * @param {*} state
 * @param {*} service
 * @param {*} isPrivate
 * @return {Object}
 */
export const getCodelistEndpoint = (state, service, isPrivate) => {
  const context = isPrivate ? 'private' : 'public'
  const servicePath = getServicePath(state, service)
  const endpointPath = `${servicePath}/${context}/codelist/codelists/!list`

  const endpointObject = {
    path: endpointPath,
    method: 'POST',
  }

  return endpointObject
}
