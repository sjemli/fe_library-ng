import React from 'react'
import PropTypes from 'prop-types'

import Icon from '@leveris/library-icon'
import { createBem } from '@leveris/library-utils/bem'
import { isDefined } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'

import { nodePropTypes } from './propTypes'

const BLOCK_NAME = 'lib-navigation-tree-item-node'
const bem = createBem(BLOCK_NAME)

/**
 * Tree item content
 * @param {Object} props
 * @param {Object} props.node
 * @param {string} props.className
 * @param {string} props.iconClassName
 * @param {boolean} props.isExpanded
 * @return {ReactElement}
 */
const NavigationTreeItemNode = ({ node, className, iconClassName, isExpanded }) => {

  const hasIcon = isDefined(node.icon)

  const iconClasses = composeClassName(
    bem('icon', isExpanded && 'expanded'),
    iconClassName,
  )

  return (
    <div className={className}>
      {hasIcon && (
        <Icon
          icon={node.icon}
          useMask
          className={iconClasses}
        />
      )}
      {
        <div className={bem('title', hasIcon && 'has-icon')}>{node.title}</div>
      }
    </div>
  )
}

NavigationTreeItemNode.propTypes = {
  node: nodePropTypes.isRequired,
  className: PropTypes.string,
  iconClassName: PropTypes.string,
  isExpanded: PropTypes.bool,
}

NavigationTreeItemNode.defaultProps = {
  className: undefined,
  iconClassName: undefined,
  isExpanded: false,
}

export default NavigationTreeItemNode
