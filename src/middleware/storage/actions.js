import { AS_STORAGE_UPDATE } from './constants'

/**
 * Action creator for storage update
 * @param {Object} payload
 * @return {Object}
 */
export const storageUpdate = payload => ({
  type: AS_STORAGE_UPDATE,
  payload,
})

/**
 * Storage global event handler
 * @param {Object} store Redux store
 * @param {StorageEvent} event
 */
export const storageEventHandler = (store, event)  => {
  const {
    type,
    bubbles,
    cancelable,
    key,
    oldValue,
    newValue,
    url,
  } = event

  store.dispatch(storageUpdate({
    type,
    bubbles,
    cancelable,
    key,
    oldValue,
    newValue,
    url,
  }))
}

/**
 * Register storage global event listener
 * And send redux action
 * @param {Object} store Redux store object
 * @param {function} [handler] In default come storageEventHandler function
 * @return {void}
 */
export const registerStorageGlobalEventListener = (
  store,
  handler = storageEventHandler.bind(null, store)
) => window.addEventListener('storage', handler)
