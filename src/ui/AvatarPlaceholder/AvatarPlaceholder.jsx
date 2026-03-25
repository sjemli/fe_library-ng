import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { objectValues } from '@leveris/library-utils/object'
import Icon from '@leveris/library-icon'

import { PLACEHOLDERS } from './constants'

const BLOCK_NAME = 'lib-avatar-placeholder'

/**
 * Avatar placeholder
 */
export class AvatarPlaceholder extends PureComponent {
  static PLACEHOLDERS = PLACEHOLDERS

  static SIZES = Icon.SIZES

  static propTypes = {
    icon: PropTypes.oneOf(objectValues(PLACEHOLDERS)),
    placeholder: PropTypes.oneOf(objectValues(PLACEHOLDERS)),
    size: PropTypes.string,
    className: PropTypes.string,
    tagName: PropTypes.string,
  }

  static defaultProps = {
    icon: undefined,
    placeholder: undefined,
    size: Icon.SIZES.M,
    tagName: 'div',
    className: undefined,
  }

  /**
   * Renderer
   *
   * @return {ReactElement}
   */
  render() {
    const {
      icon,
      placeholder,
      size,
      tagName,
      className,
    } = this.props

    const classes = composeClassName(
      BLOCK_NAME,
      className
    )

    return (
      <Icon
        className={classes}
        icon={icon || placeholder}
        size={size}
        tagName={tagName}
        noHover
      />
    )
  }
}

export default AvatarPlaceholder
