import { hash } from './math'
const storageType = process.env.STORAGE_TYPE

/**
 * Storage types
 */
export const STORAGE_TYPE = {
  LOCAL: 'local',
  SESSION: 'session',
}

const fallbackStorage = { clear: () => {} }
const storageTypeReference = (storageType === STORAGE_TYPE.SESSION)
  ? window.sessionStorage
  : window.localStorage

const storage = (storageTypeReference || fallbackStorage)
const hashPrefix = '@'

/**
 * Hash value for use in web storage
 * @param {string} value
 * @return {string} Hashed value
 */
export const hasher = value =>
  `${hashPrefix}${hash(`${process.env.APP_NAME_SHORT || ''}${value}`, 256)}`

/**
 * Unloader of session storage and intercom side effects
 * @return {void}
 */
export const clear = () => storage.clear()

/**
 * Setter for internal storage
 *
 * @param {string} key
 * @param {*} value
 * @return {void}
 */
export const set = (key, value) => storage.setItem(hasher(key), value)

/**
   * Getter for internal storage
   *
   * @param {string} key
   * @returns {*} stored value
   */
export const get = key => storage.getItem(hasher(key))

/**
 * Deleter for internal storage
 *
 * @param {string} key
 * @return {void}
 */
export const remove = key => storage.removeItem(hasher(key))

export default {
  clear,
  set,
  get,
  remove,
}
