/* eslint-disable react/display-name */
import React, { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'

import TreeItemNode from '../TreeItemNode'
import TreeItemLeaf from '../TreeItemLeaf'
import { hasChildren } from '../utils'
import { nodePropType } from '../propTypes'

/**
 * Tree item component
 * @param {Object} props
 * @param {Object} props.node
 * @param {function} props.addNode
 * @param {String} props.focusedId
 * @param {function} props.nodeComponent
 * @param {function} props.leafComponent
 * @return {ReactElement}
 */
const TreeItem = ({
  node,
  addNode,
  focusedId,
  nodeComponent,
  leafComponent,
  getChildren,
  ...props
}) => {

  const treeItemRef = useRef()

  /**
   * Add node to list of node references
   */
  useEffect(() => {
    addNode(node.id, treeItemRef)
  }, [addNode, treeItemRef, node])

  const tabIndex = focusedId === node.id ? 0 : -1

  return (
    hasChildren(node, getChildren)
      ? (
        <TreeItemNode
          node={node}
          ref={treeItemRef}
          tabIndex={tabIndex}
          addNode={addNode}
          focusedId={focusedId}
          nodeComponent={nodeComponent}
          leafComponent={leafComponent}
          getChildren={getChildren}
          {...props}
        />
      )
      : (
        <TreeItemLeaf
          node={node}
          ref={treeItemRef}
          tabIndex={tabIndex}
          leafComponent={leafComponent}
          {...props}
        />
      )
  )
}

TreeItem.propTypes = {
  node: nodePropType.isRequired,
  addNode: PropTypes.func.isRequired,
  focusedId: PropTypes.string,
  nodeComponent: PropTypes.elementType,
  leafComponent: PropTypes.elementType,
  getChildren: PropTypes.func.isRequired,
}

TreeItem.defaultProps = {
  focusedId: undefined,
  nodeComponent: undefined,
  leafComponent: undefined,
}

export default TreeItem
