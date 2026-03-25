import { getToken, getSessionId } from '@leveris/platform-auth'
import { isFunction } from '@leveris/library-utils/common'

/**
 * Adds header to headers
 * @param {Object} headers
 * @param {Array} header
 * @returns {Object}
 */
const addHeader = (headers, header) => {

  const [headerName, value, formatter] = header

  return value
    ? {
      ...headers,
      [headerName]: isFunction(formatter) ? formatter(value) : value,
    }
    : headers
}

/**
 * Returns authentication headers
 * @param {Object} headers
 * @returns {Object}
 */
export const authenticate = (headers = {}) => {
  return [
    ['authorization', getToken(), val => `Bearer ${val}`],
    ['ssid', getSessionId()],
  ].reduce(
    (res, header) => addHeader(res, header),
    headers,
  )
}
