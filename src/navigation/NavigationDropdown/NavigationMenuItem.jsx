import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

import Icon from '@leveris/library-icon'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import './NavigationMenuItem.scss'

const BLOCK_NAME = 'navigation-menu-item'
const bem = createBem(BLOCK_NAME)

/**
 * Navigation menu item
 *
 * @property {boolean=} active Active navigation item Default: false
 * @property {boolean=} separator Separate menu Default: false
 * @property {boolean=} disabled Disabled navigation item Default: false
 *
 * @module
 */
export class NavigationMenuItem extends PureComponent {

  static propTypes = {
    active: PropTypes.bool,
    separator: PropTypes.bool,
    disabled: PropTypes.bool,
    onClick: PropTypes.func,
    hasResponsiveDropdownStyles: PropTypes.bool,
    hasSubItems: PropTypes.bool,
    href: PropTypes.string,
    linkClassName: PropTypes.string,
  }

  static defaultProps = {
    active: false,
    separator: false,
    disabled: false,
    hasResponsiveDropdownStyles: false,
    hasSubItems: false,
    onClick: () => {},
    href: undefined,
    linkClassName: undefined,
  }

  /**
   * Render menu item component
   * @returns {ReactElement}
   */
  render() {
    const {
      children,
      active,
      separator,
      disabled,
      className,
      onClick,
      hasResponsiveDropdownStyles,
      hasSubItems,
      href,
      linkClassName,
    } = this.props

    let role = 'presentation'

    if (separator) {
      role = 'divider'
    }

    const htmlClasses = composeClassName(
      BLOCK_NAME,
      active && `${BLOCK_NAME}_active`,
      separator && bem('divider'),
      disabled && `${BLOCK_NAME}_disabled`,
      hasResponsiveDropdownStyles && `${BLOCK_NAME}_responsive-dropdown`,
      className,
    )

    const linkClasses = composeClassName(
      bem('link'),
      linkClassName,
    )

    return (
      <li
        role={role}
        className={htmlClasses}
        onClick={onClick}
      >
        {!separator && (
          <Link
            disabled={disabled}
            className={linkClasses}
            to={href}
          >
            {children}
            {hasSubItems && (
              <Icon
                icon={Icon.ICONS.ARROW_RIGHT_WHITE}
                className={`${BLOCK_NAME}__icon`}
                size={Icon.SIZES.S}
              />
            )}
          </Link>
        )}
        {separator && children}
      </li>
    )
  }

}

export default NavigationMenuItem
