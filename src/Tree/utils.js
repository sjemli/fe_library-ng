import { isPlainObject } from '@leveris/library-utils/object'
import { isDefined } from '@leveris/library-utils/common'

/**
 * Check if node is parent node
 * @param {Object} node
 * @param {function} getChildren
 * @return {boolean}
 */
export const hasChildren = (node, getChildren) => {
  if (isPlainObject(node) === false) {
    return false
  }

  const children = getChildren(node)

  return Array.isArray(children) && children.length > 0
}

/**
 * Get first child of node
 * @param {Array} nodes
 * @param {string} id
 * @param {Object} treeItemRefs
 * @param {function} getChildren
 * @return {string|undefined}
 */
export const getFirstChildNodeId = (nodes, id, treeItemRefs, getChildren) => {
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].id === id) {
      if (getChildren(nodes[i])?.length > 0) {
        return getChildren(nodes[i])[0].id
      } else if (isDefined(nodes[i + 1])) {
        return nodes[i + 1].id
      }
    }
    if (getChildren(nodes[i])?.length > 0) {
      const foundId = getNextNodeId(
        getChildren(nodes[i]),
        id,
        treeItemRefs,
        undefined,
        getChildren,
      )
      if (foundId) {
        return foundId
      }
    }
  }

  return undefined
}

/**
 * Get parent of node
 * @param {Array} nodes
 * @param {string} id
 * @param {string} parentId
 * @param {function} getChildren
 * @return {string|undefined}
 */
export const getParentNodeId = (
  nodes,
  id,
  parentId,
  getChildren,
) => {
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].id === id) {
      return parentId
    }
    if (getChildren(nodes[i])?.length > 0) {
      const foundId = getParentNodeId(
        getChildren(nodes[i]),
        id,
        nodes[i].id,
        getChildren,
      )
      if (foundId) {
        return foundId
      }
    }
  }
  return undefined
}

/**
 * Get id of next node
 * @param {Array} nodes
 * @param {string} nodeId
 * @param {Object} treeItemRefs
 * @param {string} closestNextNode
 * @param {function} getChildren
 * @return {string|undefined}
 */
export const getNextNodeId = (
  nodes,
  nodeId,
  treeItemRefs,
  closestNextNode,
  getChildren,
) => {
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].id === nodeId) {
      if (
        getChildren(nodes[i])?.length > 0
        && treeItemRefs[getChildren(nodes[i])[0].id]?.current
      ) {
        return getChildren(nodes[i])[0].id
      } else if (isDefined(nodes[i + 1])) {
        return nodes[i + 1].id
      }
      else {
        return closestNextNode
      }
    }
    if (getChildren(nodes[i])?.length > 0 && treeItemRefs[getChildren(nodes[i])[0].id]?.current) {
      const foundId = getNextNodeId(
        getChildren(nodes[i]),
        nodeId,
        treeItemRefs,
        isDefined(nodes[i + 1]) ? nodes[i + 1].id : closestNextNode,
        getChildren,
      )
      if (foundId) {
        return foundId
      }
    }
  }
  return undefined
}

/**
 * Get id of previous node
 * @param {Array} nodes
 * @param {string} nodeId
 * @param {Array} treeItemRefs
 * @param {string} parentId
 * @param {function} getChildren
 * @return {string|undefined}
 */
export const getPreviousNodeId = (
  nodes,
  nodeId,
  treeItemRefs,
  parentId,
  getChildren,
) => {
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].id === nodeId) {
      if (i === 0) {
        return parentId
      } else {
        return getLastLeafId(nodes[i - 1], treeItemRefs, getChildren)

      }
    }
    if (getChildren(nodes[i])?.length > 0 && treeItemRefs[getChildren(nodes[i])[0].id]?.current) {
      const foundId = getPreviousNodeId(
        getChildren(nodes[i]),
        nodeId,
        treeItemRefs,
        nodes[i].id,
        getChildren,
      )
      if (foundId) {
        return foundId
      }
    }
  }
  return undefined
}

/**
 * Get if od last leaf
 * @param {Object} node
 * @param {Object} treeItemRefs
 * @param {function} getChildren
 * @return {string|undefined}
 */
export const getLastLeafId = (
  node,
  treeItemRefs,
  getChildren,
) => {
  if (getChildren(node)?.length > 0 && treeItemRefs[getChildren(node)[0].id]?.current) {
    return getLastLeafId(getChildren(node)[getChildren(node).length - 1], treeItemRefs, getChildren)
  }

  return node.id
}

/**
 * Check if node contains id in the tree structure
 * @param {Object} node
 * @param {string} id
 * @param {function} getChildren
 * @return {boolean}
 */
export const containsId = (node, id, getChildren) => {
  const children = getChildren(node)
  if (children?.length) {
    for (let i = 0; i < children.length; i++) {
      if (children[i].id === id) {
        return true
      }

      if (getChildren(children[i])?.length) {
        return containsId(children[i], id, getChildren)
      }
    }
  }

  return false
}
