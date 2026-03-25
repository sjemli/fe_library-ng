import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

import Icon from '@leveris/library-icon'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import { isDefined } from '@leveris/library-utils/common'

import { nodePropTypes } from './propTypes'

const BLOCK_NAME = 'lib-navigation-tree-item-leaf'
const bem = createBem(BLOCK_NAME)

/**
 * Navigation tree item content
 * @param {Object} props
 * @param {Object} props.node
 * @param {Number} props.tabIndex
 * @param {String} props.className
 * @param {Boolean} props.isSelected
 * @return {ReactElement}
 */
// eslint-disable-next-line react/display-name
const NavigationTreeItemLeafContent = React.forwardRef(({
  node,
  tabIndex,
  className,
  isSelected,
}, ref) => {

  const classes = composeClassName(
    BLOCK_NAME,
    className,
  )

  const hasIcon = isDefined(node.icon)

  return (
    <Link
      tabIndex={tabIndex} role="treeitem"
      className={classes}
      to={node.url}
      aria-selected={isSelected}
      ref={ref}
    >
      {hasIcon && (
        <Icon
          icon={node.icon}
          useMask
          className={bem('icon', isSelected && 'selected')}
        />
      )}
      {
        <div className={bem('title', hasIcon && 'has-icon')}>{node.title}</div>
      }

      {isDefined(node.view) && (
        <div className={bem('additional-info')}>
          {node.view}
        </div>
      )}
    </Link>
  )
})

NavigationTreeItemLeafContent.propTypes = {
  node: nodePropTypes.isRequired,
  tabIndex: PropTypes.number.isRequired,
  className: PropTypes.string,
  isSelected: PropTypes.bool,
}

NavigationTreeItemLeafContent.defaultProps = {
  className: undefined,
  isSelected: false,
}

export default NavigationTreeItemLeafContent
