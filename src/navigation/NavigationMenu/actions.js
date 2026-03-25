import {
  NAVIGATION_MENU_SET_ITEMS,
  NAVIGATION_MENU_SET_ACTIVE,
} from './constants'

/**
 * Set navigation bar items
 * @param {Array.<Object>} items
 * @return {Object}
 */
export const navigationMenuSetItems = items => ({
  type: NAVIGATION_MENU_SET_ITEMS,
  items,
})

/**
 * Set navigation active item
 * @param {string} item
 * @return {Object}
 */
export const navigationMenuSetActive = item => ({
  type: NAVIGATION_MENU_SET_ACTIVE,
  item,
})
