/**
 * Wrapper class for promise rejection
 *
 * @param {string} message - message
 * @param {Object} payload - rejection body
 */
function ApiError(message, payload = {}) {
  this.name = 'ApiError'
  // Patch for
  // https://github.com/petkaantonov/bluebird/commit/e77224c191dc8942eb27c6ea95dce8e3fec8a570
  this.message = message
  this.body = payload

  if (typeof Error.captureStackTrace === 'function') {
    Error.captureStackTrace(this, ApiError)
  }
}

ApiError.prototype = Object.create(Error.prototype)

export default ApiError

