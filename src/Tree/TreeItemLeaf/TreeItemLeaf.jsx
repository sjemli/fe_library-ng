/* eslint-disable react/display-name */
import React, { useCallback } from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

import { nodePropType } from '../propTypes'

import TreeItemLeafContent from './TreeItemLeafContent'

const BLOCK_NAME = 'lib-tree-item-leaf'
const bem = createBem(BLOCK_NAME)

/**
 * Tree item leaf component
 * @param {Object} props
 * @param {Object} props.node
 * @param {Boolean} props.isFirstLevelNode
 * @param {function} props.onKeyDown
 * @param {function} props.onClick
 * @param {Number} props.tabIndex
 * @param {String} props.selected
 * @param {function} props.leafComponent
 */
const TreeItemLeaf = React.forwardRef(({
  node,
  isFirstLevelNode,
  onKeyDown,
  onClick,
  tabIndex,
  selected,
  leafComponent,
}, ref) => {

  const {
    id,
  } = node

  /**
   * Handle on key down event
   */
  const handleOnKeyDown = useCallback(event => {
    onKeyDown(event, node)
  }, [node, onKeyDown])

  /**
   * Handle on click event
   */
  const handleOnClick = useCallback(event => {
    onClick(event, node)
  }, [node, onClick])

  const isSelected = id === selected

  const classes = composeClassName(
    bem(undefined, isFirstLevelNode && 'first-level'),
    bem(undefined, isSelected && 'selected')
  )

  const LeafComponent = leafComponent || TreeItemLeafContent

  return (
    <li role="none"
      id={id}
      onKeyDown={handleOnKeyDown}
      onClick={handleOnClick}
    >
      <LeafComponent
        node={node}
        tabIndex={tabIndex}
        className={classes}
        isSelected={isSelected}
        ref={ref}
      />
    </li>
  )
})

TreeItemLeaf.propTypes = {
  node: nodePropType.isRequired,
  isFirstLevelNode: PropTypes.bool,
  tabIndex: PropTypes.number.isRequired,
  onKeyDown: PropTypes.func.isRequired,
  onClick: PropTypes.func.isRequired,
  selected: PropTypes.string,
  leafComponent: PropTypes.object,
}

TreeItemLeaf.defaultProps = {
  isFirstLevelNode: false,
  selected: undefined,
  leafComponent: undefined,
}

export default TreeItemLeaf
