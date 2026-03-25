import {
  VERTICAL_TABS_RESET,
  VERTICAL_TABS_RESET_TABS_GROUP,
  VERTICAL_TABS_ADD_TABS_GROUP,
  VERTICAL_TABS_UPDATE_TABS_GROUP,
  VERTICAL_TABS_REMOVE_TABS_GROUP,
  VERTICAL_TABS_SET_ACTIVE_TAB,
} from './constants'

/**
 * Reset store
 * @returns {Object}
 */
export const resetTabs = () => ({
  type: VERTICAL_TABS_RESET,
})

/**
 * Clear active tab in a tab group
 * @param {string} groupName
 * @returns {Object}
 */
export const resetGroup = groupName => ({
  type: VERTICAL_TABS_RESET_TABS_GROUP,
  groupName,
})

/**
 * Add tabs group
 * @param {string} groupName
 * @param {Array} tabs
 * @param {string} active
 * @returns {Object}
 */
export const addTabsGroup = (groupName, tabs, active) => ({
  type: VERTICAL_TABS_ADD_TABS_GROUP,
  groupName,
  tabs,
  active,
})

/**
 * Update tabs group
 * @param {string} groupName
 * @param {Array} tabs
 * @returns {Object}
 */
export const updateTabsGroup = (groupName, tabs) => ({
  type: VERTICAL_TABS_UPDATE_TABS_GROUP,
  groupName,
  tabs,
})

/**
 * Remove tabs group
 * @param {string} groupName
 * @returns {Object}
 */
export const removeTabsGroup = groupName => ({
  type: VERTICAL_TABS_REMOVE_TABS_GROUP,
  groupName,
})

/**
 * Set active tab
 * @param {string} groupName
 * @param {string} active
 * @returns {Object}
 */
export const setActiveTab = (groupName, active) => ({
  type: VERTICAL_TABS_SET_ACTIVE_TAB,
  groupName,
  active,
})
