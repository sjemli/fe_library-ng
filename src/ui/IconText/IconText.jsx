import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { objectValues } from '@leveris/library-utils/object'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import Icon from '@leveris/library-icon'

import { MODIFIERS } from './constants'

const getClasses = createBem('ldb-lib-icon-text')

/**
 * Icon Text component
 */
export class IconText extends Component {
  static ICONS = Icon.ICONS

  static SIZES = Icon.SIZES

  static MODIFIERS = MODIFIERS

  static ICONS = Icon.ICONS

  static propTypes = {
    icon: PropTypes.oneOf(objectValues(Icon.ICONS)).isRequired,
    // Rendered function
    iconComponent: PropTypes.func,
    iconClassName: PropTypes.string,
    size: PropTypes.string,
    noHover: PropTypes.bool,
    modifiers: PropTypes.oneOfType([
      PropTypes.arrayOf(PropTypes.string),
      PropTypes.string,
    ]),
  }

  static defaultProps = {
    iconClassName: '',
    size: Icon.SIZES.S,
    noHover: false,
    modifiers: MODIFIERS.ROW,
    iconComponent: Icon,
  }

  /**
   * Render component
   *
   * @return {ReactNode}
   */
  render() {
    const {
      iconComponent: IconComponent,
      iconClassName,
      className,
      noHover,
      children,
      icon,
      size,
      modifiers,
      ...props
    } = this.props

    const mods = typeof modifiers === 'string'
      ? [modifiers]
      : modifiers || []

    const classes = composeClassName(
      getClasses(null, [
        !noHover && 'hover',
        ...mods,
      ]),
      className,
    )

    const iconClasses = composeClassName(
      getClasses('icon', size),
      iconClassName,
    )

    return (
      <div className={classes}>
        <IconComponent
          className={iconClasses}
          icon={icon}
          size={size}
          noHover={noHover}
          {...props}
        />
        <div className={getClasses('content')}>
          {children}
        </div>
      </div>
    )
  }
}

export default IconText
