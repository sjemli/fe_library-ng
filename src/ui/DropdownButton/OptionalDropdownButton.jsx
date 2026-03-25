import React from 'react'
import PropTypes from 'prop-types'

import Button from '@leveris/library-button'
import DropdownButton from '@leveris/library-dropdown-button'
import { composeClassName } from '@leveris/library-utils/components'

/**
 * Optional dropdown button
 * @param {Object} props
 * @param {array} props.menuItems
 * @param {string} props.menuClassName
 * @param {function} props.onMenuItemClick
 * @param {string} props.buttonOption
 * @param {boolean} props.disabled
 * @return {ReactElement}
 */
const OptionalDropdownButton = props => {
  const {
    menuItems,
    menuClassName,
    onMenuItemClick,
    buttonOption,
    disabled: buttonDisabled,
    ...otherProps
  } = props

  if (!Array.isArray(menuItems) || menuItems.length === 0) {
    return null
  }

  const [
    {
      id,
      option = Button.BUTTON_OPTIONS.SECONDARY,
      disabled,
      onClick,
      title,
    } = {},
  ] = menuItems

  const buttonClasses = composeClassName(
    menuClassName,
    `my-dropdown-button-menu__item-${id}`
  )

  return (menuItems.length === 1
    ? <Button
      option={option || buttonOption}
      disabled={disabled || buttonDisabled}
      className={buttonClasses}
      onClick={onClick || onMenuItemClick}
    >
      {title}
    </Button>
    : <DropdownButton
      menuItems={menuItems}
      menuClassName={menuClassName}
      onMenuItemClick={onMenuItemClick}
      buttonOption={buttonOption}
      disabled={disabled}
      {...otherProps}
    />
  )
}

OptionalDropdownButton.propTypes = {
  menuItems: PropTypes.arrayOf(
    PropTypes.objectOf({
      id: PropTypes.string,
      title: PropTypes.node,
      onClick: PropTypes.func,
      option: PropTypes.string,
      align: PropTypes.string,
      disabled: PropTypes.bool,
    })
  ),
  menuClassName: PropTypes.string,
  onMenuItemClick: PropTypes.func,
  buttonOption: PropTypes.string,
  disabled: PropTypes.bool,
}

OptionalDropdownButton.defaultProps = {
  menuItems: [],
  menuClassName: '',
  onMenuItemClick: () => {},
  buttonOption: Button.BUTTON_OPTIONS.SECONDARY,
  disabled: false,
}

export default OptionalDropdownButton
