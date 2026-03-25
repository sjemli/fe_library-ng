import {
  LIB_SEARCH_STATE_RESET,
  LIB_SEARCH_ADD_SEARCH_INSTANCE,
  LIB_SEARCH_REMOVE_SEARCH_INSTANCE,
  LIB_SEARCH_SET_NONE_FOUND,
  LIB_SEARCH_RESET_SEARCH_INSTANCE,
  LIB_SEARCH_SET_SUBMIT_AVAILABILITY,
  LIB_SEARCH_SAVE_INSTANCE_FILTERS,
  LIB_SEARCH_CLEAR_SAVED_INSTANCE_FILTERS,
} from './constants'

/**
 * Reset state
 * @returns {Object}
 */
export const resetSearchState = () => ({
  type: LIB_SEARCH_STATE_RESET,
})

/**
 * Add new search instance
 * @param {string} searchName
 * @returns {Object}
 */
export const addSearchInstance = searchName => ({
  type: LIB_SEARCH_ADD_SEARCH_INSTANCE,
  payload: {
    searchName,
  },
})

/**
 * Remove search instance
 * @param {string} searchName
 * @returns {Object}
 */
export const removeSearchInstance = searchName => ({
  type: LIB_SEARCH_REMOVE_SEARCH_INSTANCE,
  payload: {
    searchName,
  },
})

/**
 * Nothing was found
 * @param {string} searchName
 * @returns {Object}
 */
export const setNoneFound = searchName => ({
  type: LIB_SEARCH_SET_NONE_FOUND,
  payload: {
    searchName,
  },
})

/**
 * Reset search instance values
 * @param {string} searchName
 * @returns {Object}
 */
export const resetSearchInstance = searchName => ({
  type: LIB_SEARCH_RESET_SEARCH_INSTANCE,
  payload: {
    searchName,
  },
})

/**
 * Set form submit availability
 * @param {string} searchName
 * @param {boolean} submitAvailable
 * @returns {Object}
 */
export const setSubmitAvailability = (searchName, submitAvailable) => ({
  type: LIB_SEARCH_SET_SUBMIT_AVAILABILITY,
  payload: {
    searchName,
    submitAvailable,
  },
})

/**
 * Save values of instance filters to use them as default
 * when going back to search page
 * @param {string} searchName
 * @param {ImmutableMap} filterValues
 * @returns {Object}
 */
export const saveInstanceFilters = (searchName, filterValues) => ({
  type: LIB_SEARCH_SAVE_INSTANCE_FILTERS,
  payload: {
    searchName,
    filterValues,
  },
})

/**
 * Delete saved filter values
 * @param {string} searchName
 * @returns {Object}
 */
export const clearSavedInstanceFilters = searchName => ({
  type: LIB_SEARCH_CLEAR_SAVED_INSTANCE_FILTERS,
  payload: {
    searchName,
  },
})
