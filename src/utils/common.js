import { now as timeNow } from './time'

/**
 * @see Utils object method now
 *
 * @deprecated Use import { now } from '@leveris-utils/time
 * @return {Date}
 */
export const now = timeNow

/**
 * Trim string. Actually trims all control characters.
 * Ignores fancy Unicode spaces. Forces to string.
 *
 * 1.2x faster than native C implementation
 *
 * @param {string} str
 *
 * @return {string}
 */
export const trim = str => {
  str = String(str)
  let begin = 0
  let end = str.length - 1
  while (begin <= end && str.charCodeAt(begin) < 33) {
    ++begin
  }
  while (end > begin && str.charCodeAt(end) < 33) {
    --end
  }
  return str.substr(begin, end - begin + 1)
}

/**
 * Current browser-safe way to test whenever a variable is not undefined
 *
 * @param {*} _ implicit
 *
 * @return {boolean} true if variable is not underined
 */
export const isDefined = _ => _ !== void 0

/**
 * Current browser-safe way to test whenever a variable is undefined
 *
 * @param {*} _ implicit
 *
 * @return {boolean} true if variable is underined
 */
export const isUndefined = _ => _ === void 0

/**
 * Current browser-safe way to test whenever a variable is NIL
 *
 * @param {*} _ implicit
 *
 * @return {boolean} true if variable is NIL
 */
export const isNil = _ => isUndefined(_) || (_ === null)

/**
 * Test whenever variable is not set
 *
 * @param {*} _ implicit
 *
 * @return {boolean} true if x is nil or empty string
 */
export const isEmptyString = _ => isNil(_) || _ === ''

/**
 * Test whenever variable is function
 *
 * @param {*} _
 * @return {boolean} true if is function
 */
export const isFunction = _ => typeof _ === 'function'

/**
 * Check if it's a message object usable by intl FormattedMessage
 *
 * @param  {*} _
 * @return {boolean}
 */
export const isIntlMessage = _ =>
  typeof _ === 'object' && isDefined(_.id) && isDefined(_.defaultMessage)

/**
 * Get query parameter from URL by name
 * @see http://stackoverflow.com/questions/901115/how-can-i-get-query-string-values-in-javascript
 *
 * In case of SSO ticket query param, get rid of slash (there were problems in
 * removing ticket from URL)
 *
 * @param {string} name - Name of query parameter
 * @return {string} - value of query parameter
 */
export const getQueryParamByName = name => {
  name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]')

  const regex = new RegExp(`[\\?&]${name}=([^&#]*)`)
  const r = regex.exec(location.search)

  //why is there a "ticket" in this function hardcoded?!
  //FIXME use isNil
  return r === null
    ? ''
    : decodeURIComponent(name === 'ticket' ? r[1].replace('/', '') : r[1].replace(/\+/g, ' '))
}

/**
 * Creates a duplicate-free version of an array
 * @example ['a', 'b', 'c', 'a'] => ['a', 'b', 'c']
 *
 * @param {Array} _ implicit flatten array
 * @return {Array}
 */
export const removeDuplicates = _ => _.filter((v, i, j) => j.indexOf(v) === i, this)

/**
 * Base64 data to blob for file upload
 *
 * @param {string} dataURI
 * @return {Blob}
 */
export const dataURItoBlob = dataURI => {
  const data = dataURI.split(',')
  // separate out the mime component
  let mimeString = data[0].match(/:(.*?);/)

  mimeString = (mimeString && mimeString.length > 1)
    ? mimeString[1]
    : 'text/plain'

  // convert base64/URLEncoded data component to raw binary held in a string
  const byteString = data[1]
    ? (data[0].indexOf('base64') >= 0
      ? atob(data[1])
      : unescape(data[1])
    )
    : ''

  let len = byteString.length

  // write the bytes of the string to a typed array
  const ia = new Uint8Array(len)

  while (len--) {
    ia[len] = byteString.charCodeAt(len)
  }

  return new Blob([ia], { type: mimeString })
}

/**
 * Join relative url parts with webpack PUBLIC_PATH prefix
 *
 * @param  {...string} urlParts Joined relative url parts
 * @return {string}
 */
export const prefixedRelativeUrl = (...urlParts) =>
  joinRelativeURL(process.env.PUBLIC_PATH || '/', ...urlParts)

/**
 * Join relative url parts
 *
 * @param  {...string} urlParts Joined relative url parts
 * @return {string}
 */
export const joinRelativeURL = (...urlParts) => {
  const parts = urlParts.reduce((res, part) => {
    if (typeof part !== 'string') {
      return res
    }

    return res.concat(
      part.split('/').reduce((res2, subpart) => {
        if (isEmptyString(subpart) === false) {
          return res2.concat([subpart])
        }
        return res2
      }, [])
    )
  }, [])

  return `/${parts.join('/')}`
}

/**
 * Decorate component with all decorators
 * @returns {ReactElement}
 */
export const decorate = (...decorators) => component => {
  return decorators.reduce((reduced, decorator) => {
    return decorator(reduced)
  }, component)
}

/**
 * Capitalize first letter
 * @example capitalizeFirstLetter(test) => Test
 * @param {string} str
 * @return {string}
 */
export const capitalizeFirstLetter = str => {
  const string = String(str)
  return `${string.charAt(0).toUpperCase()}${string.slice(1)}`
}

/**
 * Prefix string help function
 * @example getPrefixedString('test') => 'test'
 * @example getPrefixedString('test', 'first') => 'firstTest'
 * @param {string} str
 * @param {string} [prefix]
 * @return {string}
 */
export const prefixString = (str, prefix) => {
  if (isDefined(prefix)) {
    return `${prefix}${capitalizeFirstLetter(str)}`
  }
  return str
}

/**
 * Split array into chunks
 * @param {Array} array
 * @param {number} chunkSize
 * @returns {Array}
 */
export const splitArray = (array, chunkSize = 2) => {
  return array.reduce((result, value, index, array) => {
    if (index % chunkSize === 0) {
      return [...result, array.slice(index, index + chunkSize)]
    }
    return result
  }, [])
}

/**
 * Is IE detection
 * @return {boolean}
 */
export const isIE = () =>
  (/*@cc_on!@*/false || !!document.documentMode) || (!isIE && !!window.StyleMedia)

/**
 * Generate range from numbers
 * @param {Number} n1
 * @param {Number} n2
 * @returns {Array}
 */
export const range = (n1, n2) => {
  if (n1 > n2) {
    return []
  }

  return [...Array(n2 - n1).keys()].map(i => i + n1)
}

