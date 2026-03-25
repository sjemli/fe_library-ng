import {
  AS_REDIRECT_TO_URI,
  AS_STORAGE_SET,
  AS_STORAGE_CLEAR,
  AS_STORAGE_REMOVE,
  AS_SET_HTML_LANG,
} from './constants'

/**
 * Push to external uri
 * Redirect to address and not save to history session
 * @example pushExternal('https://google.com/')
 *
 * @param {string} uri Uri to redirect
 * @returns {Object}
 */
export const pushExternal = uri => ({
  type: AS_REDIRECT_TO_URI,
  uri,
})

/**
 * Switch html lang atribut action
 * @see https://www.w3schools.com/tags/ref_language_codes.asp
 *
 * @param  {string} language
 * @return {Object}
 */
export const setHtmlLang = language => ({
  type: AS_SET_HTML_LANG,
  language,
})

/**
 * Clear storage
 *
 * @returns {Object}
 */
export const clearStorage = () => ({
  type: AS_STORAGE_CLEAR,
})

/**
 * Set storage key
 *
 * @param {string} key
 * @param {*} value
 * @returns {Object}
 */
export const setStorage = (key, value) => ({
  type: AS_STORAGE_SET,
  key,
  value,
})

/**
 * Remove storage key
 *
 * @param {string} key
 * @returns {Object}
 */
export const removeStorage = key => ({
  type: AS_STORAGE_REMOVE,
  key,
})
