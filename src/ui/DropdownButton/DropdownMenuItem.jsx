import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import Button from '@leveris/library-button'

const BASE_CLASS_NAME = 'lib-dropdown-button-menu-item'
const bem = createBem(BASE_CLASS_NAME)

/**
 * Dropdown menu item
 *
 * @property {boolean=} separator Separate menu Default: false
 * @property {boolean=} disabled Disabled navigation item Default: false
 *
 * @module
 */
export class DropdownMenuItem extends Component {

  static propTypes = {
    separator: PropTypes.bool,
    disabled: PropTypes.bool,
    onClick: PropTypes.func,
    title: PropTypes.node,
    option: PropTypes.string.isRequired,
    align: PropTypes.string,
  }

  static defaultProps = {
    separator: false,
    disabled: false,
    option: Button.BUTTON_OPTIONS.LINK,
    onClick: () => {},
    title: '',
    align: '',
  }

  /**
   * Render menu item component
   * @returns {ReactElement}
   */
  render() {
    const {
      separator,
      disabled,
      className,
      onClick,
      title,
      option,
      align,
    } = this.props

    let role = 'presentation'

    if (separator) {
      role = 'divider'
    }

    const classes = bem(null, [
      separator && 'divider',
      disabled && 'disabled',
      align,
    ])

    const htmlClasses = composeClassName(
      classes,
      className,
    )

    return (
      <Button
        option={option}
        disabled={disabled}
        className={htmlClasses}
        onClick={onClick}
        role={role}
      >
        {!separator && title}
      </Button>
    )
  }

}

export default DropdownMenuItem
