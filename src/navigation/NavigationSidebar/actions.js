import { NAVIGATION_TREE_SET_ACTIVE } from './constants'

/**
 * Navigation tree set active item action
 *
 * @param {string} menuId Menu itentifikator
 * @param {string} itemId Active item id
 * @return {Object}
 */
export const navigationTreeSetActive = (menuId, itemId) => ({
  type: NAVIGATION_TREE_SET_ACTIVE,
  menuId,
  itemId,
})
