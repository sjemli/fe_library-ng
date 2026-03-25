import { isNil } from '@leveris/library-utils/common'

/**
 * Convert FormData to object;
 * take only metadata for files
 * @param {FormData} payload
 *
 * @returns {Object}
*/
export const formDataToObject = payload => {
  const obj = {}

  for (const entry of payload.entries()) {
    const value = entry[1]

    if (value instanceof Blob) {
      obj[entry[0]] = {
        fileName: value.name,
        size: value.size,
        type: value.type,
      }

    } else {
      obj[entry[0]] = value
    }
  }

  return obj
}

/**
 * Encodes object values so they conform URI param allowed symbols
 *
 * @param {Object} obj
 * @returns {Object}
 */
export const encodeUriObjectValues = obj => {
  if (isNil(obj)) {
    return obj
  }

  return Object.keys(obj).reduce((acc, key) => ({
    ...acc,
    [key]: encodeURIComponent(obj[key]),
  }), {})
}
