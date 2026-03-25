import React, { useState, useCallback, useEffect, useRef } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { isFunction, isDefined } from '@leveris/library-utils/common'
import { KEY_CODES } from '@leveris/library-common/constants/general'

import TreeItem from './TreeItem'
import {
  getFirstChildNodeId,
  getParentNodeId,
  getNextNodeId,
  getPreviousNodeId,
} from './utils'
import { nodePropType } from './propTypes'

const BLOCK_NAME = 'lib-tree'

/**
 * Generic tree component
 * Tree structure example:
 * @example
 * {
 *  id: 'tree_id',
 *  label: 'Test',
 *  children: [
 *    {
 *      id: 'tree_child_id',
 *      label: 'Child',
 *      children: [],
 *    }
 *  ]
 * @param {Object|Array} props.tree
 * @param {string} props.ariaLabel
 * @param {string} props.className
 * @param {Function} props.onClick
 * @param {string} props.selected
 * @param {Function} props.nodeComponent
 * @param {Function} props.leafComponent
 * @param {Function} props.getChildren
 * @return {ReactElement}
 * }
 */
const Tree = ({
  tree,
  ariaLabel,
  className,
  onClick,
  selected,
  nodeComponent,
  leafComponent,
  getChildren,
}) => {
  const treeItemRefs = useRef({})
  const [itemSelected, setItemSelected] = useState(selected)
  const [itemFocused, setItemFocused] = useState(selected)

  const treeArray = Array.isArray(tree)
    ? tree
    : [ tree ]

  const classes = composeClassName(
    BLOCK_NAME,
    className
  )

  /**
   * Set selected/focused initial value
   */
  useEffect(() => {
    setItemSelected(selected)
    setItemFocused(selected || tree[0]?.id)
  }, [selected, tree])

  /**
   * Add node to list of node references
   */
  const handleAddNode = useCallback((id, ref) => {
    treeItemRefs.current[id] = ref
  }, [])

  /**
   * Focus node if is focusable
   */
  const handleFocusTreeItem = useCallback(id => {
    setItemFocused(id)
    const refs = treeItemRefs.current[id]
    const node = refs && refs.current

    if (isDefined(node)) {
      node.focus()
    }
  }, [treeItemRefs])

  /**
   * Handle on click event
   * Focus clicked node and call onClick if is leaf node
   */
  const handleOnClick = useCallback((event, node) => {
    event.stopPropagation()
    handleFocusTreeItem(node.id)
    if (!getChildren(node)?.length) {
      setItemSelected(node.id)
      if (isFunction(onClick)) {
        onClick(node)
      }
    }
  }, [handleFocusTreeItem, onClick, getChildren])

  /**
   * Handle onKeyDown event
   */
  const handleOnKeyDown = useCallback((event, node, isExpanded, onToggle) => {
    const {
      key,
    } = event

    const nodeRefs = treeItemRefs.current

    // Arrow right
    if (key === KEY_CODES.ARROW_RIGHT) {
      event.preventDefault()
      event.stopPropagation()

      // When focus is on a open node, moves focus to the first child node
      if (isExpanded) {
        const nextId = getFirstChildNodeId(treeArray, node.id, nodeRefs, getChildren)
        if (isDefined(nextId)) {
          handleFocusTreeItem(nextId)
        }
      }

      // When focus is on a closed node, opens the node; focus does not move
      if (!isExpanded && isFunction(onToggle)) {
        onToggle()
      }
    }

    // Arrow left
    if (key === KEY_CODES.ARROW_LEFT) {
      event.preventDefault()
      event.stopPropagation()

      // When focus is on an open node, closes the node
      if (isExpanded && isFunction(onToggle)) {
        onToggle()
      }

      // When focus is on a child node that is also either an end node or a closed node,
      // moves focus to its parent node
      if (!isExpanded) {
        const parendId = getParentNodeId(treeArray, node.id, undefined, getChildren)
        if (isDefined(parendId)) {
          handleFocusTreeItem(parendId)
        }
      }
    }

    // Arrow down
    if (key === KEY_CODES.ARROW_DOWN) {
      event.preventDefault()
      event.stopPropagation()

      // Move focus to the next node that is focusable without opening or closing a node
      const nextId = getNextNodeId(treeArray, node.id, nodeRefs, undefined, getChildren)
      if (isDefined(nextId)) {
        handleFocusTreeItem(nextId)
      }
    }

    // Arrow up
    if (key === KEY_CODES.ARROW_UP) {
      event.preventDefault()
      event.stopPropagation()

      // Move focus to the previous node that is focusable without opening or closing a node
      const previousId = getPreviousNodeId(treeArray, node.id, nodeRefs, undefined, getChildren)
      if (isDefined(previousId)) {
        handleFocusTreeItem(previousId)
      }
    }

    // Enter
    if (key === KEY_CODES.ENTER) {
      event.stopPropagation()

      // Open/close node
      if (isFunction(onToggle)) {
        onToggle()
      }

      // Select focused node and perform onClick function
      if (!getChildren(node)?.length) {
        setItemSelected(node.id)
        if (isFunction(onClick)) {
          onClick(node)
        }
      }
    }
  },
  [handleFocusTreeItem, treeArray, treeItemRefs, onClick, getChildren],
  )

  return (
    <ul
      role="tree"
      aria-label={ariaLabel}
      className={classes}
    >
      {treeArray.map(node => (
        <TreeItem
          key={node.id}
          node={node}
          isFirstLevelNode={true}
          onKeyDown={handleOnKeyDown}
          onClick={handleOnClick}
          addNode={handleAddNode}
          selected={itemSelected}
          focusedId={itemFocused}
          nodeComponent={nodeComponent}
          leafComponent={leafComponent}
          getChildren={getChildren}
        />
      ))}
    </ul>
  )
}

Tree.propTypes = {
  tree: PropTypes.oneOfType([
    nodePropType,
    PropTypes.arrayOf(nodePropType),
  ]),
  ariaLabel: PropTypes.string,
  className: PropTypes.string,
  onClick: PropTypes.func,
  selected: PropTypes.string,
  nodeComponent: PropTypes.func,
  leafComponent: PropTypes.object,
  getChildren: PropTypes.func,
}

Tree.defaultProps = {
  tree: [],
  ariaLabel: 'Tree view',
  className: undefined,
  onClick: () => {},
  selected: undefined,
  nodeComponent: undefined,
  leafComponent: undefined,
  getChildren: node => node.children,
}

export default Tree
