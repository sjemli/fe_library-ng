import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { composeClassName } from '@leveris/library-utils/components'
import { isFunction } from '@leveris/library-utils/common'
import Button from '@leveris/library-button'
import Icon from '@leveris/library-icon'

import DropdownMenuItem from './DropdownMenuItem'
import { DROPDOWN_ALIGN } from './constants'

const BASE_CLASS_NAME = 'lib-dropdown-button'

/**
 * Navigation dropdown
 *
 * @property {String} menuTitle
 * @property {Array.<Object>} menuItems - array of menu items
 * @property {String} menuClassName - additional menu class name
 * @property {String} align - align of the dropdown
 * @property {boolean} disabled
 * @property {Object} buttonOptions - options of main button
 * @property {function} onMenuItemClick - common click handler
 */
export default class DropdownButton extends Component {

  static BUTTON_OPTIONS = Button.BUTTON_OPTIONS
  static ALIGN = DROPDOWN_ALIGN

  static propTypes = {
    menuTitle: PropTypes.node,
    menuItems: PropTypes.array,
    menuClassName: PropTypes.string,
    onMenuItemClick: PropTypes.func,
    buttonOption: PropTypes.string,
    disabled: PropTypes.bool,
    align: PropTypes.string,
  }

  static defaultProps = {
    menuTitle: '',
    menuItems: [],
    menuClassName: '',
    onMenuItemClick: () => {},
    buttonOption: '',
    disabled: false,
    align: '',
  }

  /**
   * Prebinds handle methods
   *
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.state = {
      open: false,
    }

    this.handleClickDropdownMenu = bindFunction(this.handleClickDropdownMenu, this)
    this.closeDropdownMenu = bindFunction(this.closeDropdownMenu, this)
    this.onBlur = bindFunction(this.onBlur, this)

    this.dropdownRef = React.createRef()
  }

  /**
   * handle isComponentMounted
   */
  componentDidMount() {
    this.isComponentMounted = true
  }

  /**
   * handle isComponentMounted
   */
  componentWillUnmount() {
    this.isComponentMounted = false
  }

  /**
   * Close dropdown menu on blur
   * @param {SyntheticEvent} event
   */
  onBlur(event) {
    if (this.state.open && !this.dropdownRef.current.contains(event.relatedTarget)) {
      this.closeDropdownMenu()
    }
  }

  /**
   * Handle clicking on menu item
   * @param {Object} menuItem
   * @param {SyntheticEvent} event
   */
  handleClickMenuItem(menuItem, event) {
    const {
      onMenuItemClick,
    } = this.props

    event.preventDefault()

    if (isFunction(onMenuItemClick)) {
      onMenuItemClick(menuItem)
    }
  }

  /**
   * Handle clicking dropdown menu
   * @param {SyntheticEvent} event
   */
  handleClickDropdownMenu(event) {
    const {
      open,
    } = this.state

    event.preventDefault()

    this.setOpen(!open)
  }

  /**
   * Close dropdown menu
   */
  closeDropdownMenu() {
    if (this.isComponentMounted) {
      this.setOpen(false)
    }
  }

  /**
   * Set open state
   * @param {boolean} open
   */
  setOpen(open) {
    this.setState({ open })
  }

  /**
   * Renders menu items
   * @param {String} menuClassName
   * @returns {Array.<ReactElement>}
   */
  renderMenuItems(menuClassName) {
    const {
      menuItems,
      align,
    } = this.props

    return menuItems.filter(item => !!item).map(menuItem => (
      <DropdownMenuItem
        key={`my-dropdown-menu-item-${menuItem.id}`}
        listClassName={`${menuClassName}__item`}
        className={`my-dropdown-button-menu__item-${menuItem.id}`}
        title={menuItem.title}
        onClick={menuItem.onClick || bindFunction(this.handleClickMenuItem, this, menuItem)}
        option={menuItem.option}
        align={menuItem.align || align}
        disabled={menuItem.disabled}
      />
    ))
  }

  /**
   * Renders additional content into header for every entry module
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      className,
      menuClassName,
      menuTitle,
      buttonOption,
      disabled,
      align,
    } = this.props

    const {
      open: isOpen,
    } = this.state

    const dropdownWrapperClass = composeClassName(
      BASE_CLASS_NAME,
      className,
    )

    const menuBaseClassName = `${BASE_CLASS_NAME}__menu`

    const dropdownClasses = composeClassName(
      menuBaseClassName,
      isOpen && `${menuBaseClassName}_open`,
      menuClassName,
      align && `${menuBaseClassName}_${align}`,
    )

    var icon = Icon.ICONS.MORE_ACTIONS

    if (disabled) {
      icon = Icon.ICONS.MORE_ACTIONS_DISABLED
    } else if (buttonOption === Button.BUTTON_OPTIONS.SECONDARY) {
      icon = Icon.ICONS.MORE_ACTIONS_SECONDARY
    }

    return (
      <div
        className={dropdownWrapperClass}
        onBlur={this.onBlur}
      >
        <Button
          className={`${BASE_CLASS_NAME}__button`}
          option={buttonOption}
          onClick={this.handleClickDropdownMenu}
          disabled={disabled}
        >
          {menuTitle}
          <Icon
            icon={icon}
            className={`${BASE_CLASS_NAME}__icon`}
          />
        </Button>
        <div
          className={dropdownClasses}
          ref={this.dropdownRef}
        >
          {this.renderMenuItems()}
        </div>
      </div>
    )
  }

}
