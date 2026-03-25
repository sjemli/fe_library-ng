import {
  isDefined,
  isUndefined,
} from '@leveris/library-utils/common'

const CHILDREN_PROP = '_children'

/**
 * Sort by priority
 * @param {Object} a
 * @param {Object} b
 * @return {boolean}
 */
const sortByPriority = (a, b) => a.priority - b.priority

/**
 * Go recursive through items and their parents from pool stack
 * @param {Object} item
 * @param {Object} pool
 * @return {array}
 */
const poolingFunction = (item, pool) => {
  const { id } = item
  const poolItems = pool[id]

  if (!poolItems) {
    // NO items in pool for this item
    return item
  }
  const updatedPoolItems = poolItems.map(ritem => {
    return poolingFunction(ritem, pool)
  })
  item[CHILDREN_PROP] = updatedPoolItems.sort(sortByPriority)
  return item
}

/**
 * Create tree menu structure from given array
 * tranformation is done from parent property -> nested inside CHILDREN_PROP
 * @param {array} items
 * @return {Array}
 */
export const createStructuredMenu = items => {
  // "tree" structure first level
  const tree = []
  // object with unassigned chidlren by parrent as key
  const pool = {}
  items.map(item => {
    const { parent } = item
    if (item.parent) {
      // for fist parent occurence
      if (!pool[parent]) {
        pool[parent] = []
      }
      // add item to pool
      pool[parent].push(item)
    } else {
      tree.push(item)
    }
  })

  return tree.map(item => poolingFunction(item, pool)).sort(sortByPriority)
}

/**
 * Filter menu items user has access to
 * @param {Array} items
 * @param {Object} moduleLoadedStatus
 * @param {function} hasRights
 * @returns {Array}
 */
export const filterMenuItems = (items, moduleLoadedStatus, hasRights) => {
  return items.filter(item => {
    if (!item) {
      return false
    }

    const {
      rights,
      module,
    } = item || {}

    if (isDefined(module) && moduleLoadedStatus.get(module, false) === false) {
      return false
    }

    if (isUndefined(rights)) {
      return true
    }

    return hasRights(...rights)
  }).sort(sortByPriority)
}

/**
 * Resolves links for navigation menu
 * @param {Array} items
 * @param {Object} moduleLoadedStatus
 * @param {function} hasRights
 * @param {function} linkTo
 * @returns {Array}
 */
export const getNavigationMenus = (items, moduleLoadedStatus, hasRights, linkTo) => {
  const filteredItems = filterMenuItems(items, moduleLoadedStatus, hasRights).map(item => ({
    ...item,
    url: item.link
      ? linkTo(item.link)
      : item.url,
  }))
  return createStructuredMenu(filteredItems)
}
