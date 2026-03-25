import React from 'react'
import PropTypes from 'prop-types'

import { nodePropType } from '../propTypes'

/**
 * Tree item content
 * @param {Object} props
 * @param {Object} props.node
 * @param {number} props.tabIndex
 * @param {string} props.className
 * @param {boolean} props.isSelected
 * @return {ReactElement}
 */
// eslint-disable-next-line react/display-name
const TreeItemLeafContent = React.forwardRef(({ node, tabIndex, className, isSelected }, ref) => {
  return (
    <div tabIndex={tabIndex} role="treeitem"
      className={className}
      aria-selected={isSelected}
      ref={ref}
    >
      {node.label}
    </div>
  )
})

TreeItemLeafContent.propTypes = {
  node: nodePropType.isRequired,
  tabIndex: PropTypes.number.isRequired,
  className: PropTypes.string,
  isSelected: PropTypes.bool,
}

TreeItemLeafContent.defaultProps = {
  className: undefined,
  isSelected: false,
}

export default TreeItemLeafContent
