import { isUndefined } from '@leveris/library-utils/common'

/**
 * Get all links from menu
 * @param {Array} nodes
 * @param {Object} result
 * @return {Object}
 */
export const getLeafNodes = (nodes, result = {}) => {
  for (let i = 0; i < nodes.length; i++){
    if (!nodes[i]['_children'] || nodes[i]['_children'].length === 0){
      const url = nodes[i].url.charAt(nodes[i].url.length - 1) === '/'
        ? nodes[i].url.slice(0, nodes[i].url.length - 1)
        : nodes[i].url
      const id = nodes[i].id
      result = { ...result, [url]: id }
    } else {
      result = getLeafNodes(nodes[i]['_children'], result)
    }
  }
  return result
}

/**
 * Find active menu item
 * @param {Array} menuItems
 * @param {string} pathname
 * @return {string}
 */
export const findActiveMenuItem = (menuItems, pathname) => {
  const active = getLeafNodes(menuItems)[pathname]
  if (isUndefined(active)) {
    const locationArr = pathname.split('/')
    const newPathname = locationArr.slice(0, locationArr.length - 1).join('/')
    return findActiveMenuItem(menuItems, newPathname)
  }

  return active
}
