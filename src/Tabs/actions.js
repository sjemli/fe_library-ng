import {
  LIB_TABS_SET_ACTIVE,
  LIB_TABS_SET_PREVIOUS,
  LIB_TABS_RESET,
  LIB_TABS_RESET_ACTIVE,
} from './constants'

/**
 * Set active tab
 * @param {string} tabsName
 * @param {string} id
 * @param {Object} payload
 * @returns {Object}
 */
export const setTabsActive = (tabsName, id, payload) => ({
  type: LIB_TABS_SET_ACTIVE,
  tabsName,
  id,
  payload,
})

/**
 * Set previous tab (historize active tab)
 * @param {string} tabsName
 * @param {string} id
 * @param {Object} payload
 * @returns {Object}
 */
export const setTabsPrevious = (tabsName, id, payload) => ({
  type: LIB_TABS_SET_PREVIOUS,
  tabsName,
  id,
  payload,
})

/**
 * Reset tabs
 * @param {string} tabsName
 * @returns {Object}
 */
export const resetTabs = tabsName => ({
  type: LIB_TABS_RESET,
  tabsName,
})

/**
 * Reset active tabs
 * @param {string} tabsName
 * @returns {Object}
 */
export const resetTabsActive = tabsName => ({
  type: LIB_TABS_RESET_ACTIVE,
  tabsName,
})
