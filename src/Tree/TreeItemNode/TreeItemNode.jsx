/* eslint-disable react/display-name */
import React, { useState, useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

import TreeItem from '../TreeItem'
import { containsId } from '../utils'
import { nodePropType } from '../propTypes'

import TreeItemNodeContent from './TreeItemNodeContent'

const BLOCK_NAME = 'lib-tree-item-node'
const bem = createBem(BLOCK_NAME)

/**
 * Tree item node component
 * @param {Object} props
 * @param {Object} props.node
 * @param {boolean} props.isFirstLevelNode
 * @param {number} props.tabIndex
 * @param {Function} props.onKeyDown
 * @param {Function} props.onClick
 * @param {Function} props.addNode
 * @param {string} props.selected
 * @param {Function} props.nodeComponent
 * @param {Function} props.getChildren
 * @return {ReactElement}
 */
const TreeItemNode = React.forwardRef(({
  node,
  isFirstLevelNode,
  tabIndex,
  onKeyDown,
  onClick,
  addNode,
  selected,
  nodeComponent,
  getChildren,
  ...props
}, ref) => {

  const [isExpanded, setIsExpanded] = useState(false)

  // Expand node if contains selected node
  useEffect(() => {
    setIsExpanded(containsId(node, selected, getChildren))
  }, [getChildren, node, selected])

  const {
    id,
  } = node

  /**
   * Handle toggle node
   */
  const handleToggleNode = useCallback(() => {
    setIsExpanded(!isExpanded)
  },
  [setIsExpanded, isExpanded]
  )

  /**
   * Handle on key down
   */
  const handleOnKeyDown = useCallback(event => {
    onKeyDown(event, node, isExpanded, handleToggleNode)
  },
  [node, isExpanded, handleToggleNode, onKeyDown],
  )

  /**
   * Handle on click
   */
  const handleOnClick = useCallback(event => {
    onClick(event, node)
  }, [node, onClick])

  const classes = composeClassName(
    bem(),
    bem(undefined, isFirstLevelNode && 'first-level')
  )

  const NodeComponent = nodeComponent || TreeItemNodeContent

  return (
    <li
      role="treeitem"
      tabIndex={tabIndex}
      aria-expanded={isExpanded}
      id={id}
      className={classes}
      ref={ref}
      onKeyDown={handleOnKeyDown}
      onClick={handleOnClick}
    >
      <div
        onClick={handleToggleNode}
        className={
          bem('node', [isFirstLevelNode && 'first-level', isExpanded ? 'expanded' : 'collapsed'])
        }
      >
        <NodeComponent
          node={node}
          isExpanded={isExpanded}
          className={bem('content')}
          iconClassName={bem('icon')}
        />
      </div>
      {
        isExpanded && (
          <ul
            role="group"
            className={bem('list')}
          >
            {getChildren(node).map(childrenNode => (
              <TreeItem
                key={childrenNode.id}
                node={childrenNode}
                addNode={addNode}
                onKeyDown={onKeyDown}
                selected={selected}
                onClick={onClick}
                nodeComponent={nodeComponent}
                getChildren={getChildren}
                {...props}
              />
            ))}
          </ul>
        )
      }
    </li>
  )
})

TreeItemNode.propTypes = {
  node: nodePropType.isRequired,
  isFirstLevelNode: PropTypes.bool,
  tabIndex: PropTypes.number.isRequired,
  onKeyDown: PropTypes.func.isRequired,
  onClick: PropTypes.func.isRequired,
  addNode: PropTypes.func.isRequired,
  selected: PropTypes.string,
  nodeComponent: PropTypes.func,
  getChildren: PropTypes.func.isRequired,
}

TreeItemNode.defaultProps = {
  isFirstLevelNode: false,
  selected: undefined,
  nodeComponent: undefined,
}

export default TreeItemNode
