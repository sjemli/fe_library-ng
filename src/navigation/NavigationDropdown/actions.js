import {
  NAVIGATION_DROPDOWN_OPEN,
  NAVIGATION_DROPDOWN_CLOSE,
  NAVIGATION_DROPDOWN_SET_ACTIVE,
  NAVIGATION_DROPDOWN_SET_TITLE,
} from './constants'

/**
 * Dropdown open action
 *
 * @param {string} id Dropdown itentifikator
 * @return {Object}
 */
export const navigationDropdownOpen = id => ({
  type: NAVIGATION_DROPDOWN_OPEN,
  dropdownId: id,
})

/**
 * Dropdown close action
 *
 * @param {string} id Dropdown itentifikator
 * @return {Object}
 */
export const navigationDropdownClose = id => ({
  type: NAVIGATION_DROPDOWN_CLOSE,
  dropdownId: id,
})

/**
 * Dropdown set active item action
 *
 * @param {string} dropdownId Dropdown itentifikator
 * @param {string} itemId Dropdown active item id
 * @return {Object}
 */
export const navigationDropdownSetActive = (dropdownId, itemId) => ({
  type: NAVIGATION_DROPDOWN_SET_ACTIVE,
  dropdownId,
  itemId,
})

/**
 * Dropdown set title
 *
 * @param {string} dropdownId Dropdown itentifikator
 * @param {string} title Dropdown title
 * @return {Object}
 */
export const navigationDropdownSetTitle = (dropdownId, title) => ({
  type: NAVIGATION_DROPDOWN_SET_TITLE,
  dropdownId,
  title,
})
