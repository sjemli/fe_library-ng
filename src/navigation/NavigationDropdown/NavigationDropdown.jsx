import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import NavigationMenuItem from './NavigationMenuItem'

export const BASE_CLASS_NAME = 'navigation-dropdown'
const bem = createBem(BASE_CLASS_NAME)

/**
 * Navigation dropdown
 *
 * @property {String} menuTitle - is dropdown menu currently open
 * @property {Array.<Object>} menuItems - array of menu items
 * @property {String} activeItem - name of active menu item
 * @property {boolean} isOpen - whether the dropdown is open or not
 * @property {String} menuClassName - additional menu class name
 * @property {String} position - position of the dropdown
 * @property {boolean} showMenuTitle - show menu title instead of activeItem
 */
export default class NavigationDropdown extends Component {

  static propTypes = {
    openDropdownMenu: PropTypes.func.isRequired,
    closeDropdownMenu: PropTypes.func.isRequired,
    menuTitle: PropTypes.node,
    menuItems: PropTypes.array,
    activeItem: PropTypes.string,
    isOpen: PropTypes.bool.isRequired,
    menuClassName: PropTypes.string,
    titleClassName: PropTypes.string,
    position: PropTypes.string,
    hiddenXs: PropTypes.bool,
    showMenuTitle: PropTypes.bool,
  }

  static defaultProps = {
    isOpen: false,
    menuTitle: '',
    menuItems: [],
    activeItem: undefined,
    menuClassName: '',
    titleClassName: '',
    position: '',
    hiddenXs: false,
    showMenuTitle: false,
  }

  /**
   * Prebinds handle methods
   *
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleClickDropdownMenu = bindFunction(this.handleClickDropdownMenu, this)
    this.onBlur = bindFunction(this.onBlur, this)

    this.dropdownRef = React.createRef()
  }

  /**
   * Close dropdown menu on blur
   * @param {SyntheticEvent} event
   */
  onBlur(event) {
    const {
      isOpen,
      closeDropdownMenu,
    } = this.props

    if (isOpen && !this.dropdownRef.current.contains(event.relatedTarget)) {
      closeDropdownMenu()
    }
  }

  /**
   * Handle clicking dropdown menu
   * @param {SyntheticEvent} event
   */
  handleClickDropdownMenu(event) {
    const {
      isOpen,
      openDropdownMenu,
      closeDropdownMenu,
    } = this.props

    event.preventDefault()

    if (isOpen) {
      closeDropdownMenu()
    } else {
      openDropdownMenu()
    }
  }

  /**
   * Get active item
   * @returns {?Object}
   */
  getActiveItem() {
    const {
      menuItems,
      activeItem,
    } = this.props

    return menuItems.find(item => item.id === activeItem)
  }

  /**
   * Returns title for dropdown
   * @returns {string|ReactElement}
   */
  getTitle() {
    const {
      menuTitle,
      showMenuTitle,
    } = this.props

    const activeItem = this.getActiveItem()

    return activeItem && !showMenuTitle
      ? activeItem.title
      : menuTitle
  }

  /**
   * Renders menu items
   * @returns {Array.<ReactElement>}
   */
  renderMenuItems() {
    const {
      menuItems,
    } = this.props

    return menuItems.map((menuItem, index) => {
      const hasSubItems = Array.isArray(menuItem['_children']) && menuItem['_children'].length > 0
      const isSeparator = !menuItem.url
      // do not render separator if has no subitems
      // or if it is first without title
      const canBeRendered = !(isSeparator && (!hasSubItems || (index === 0 && !menuItem.title)))

      return (
        <Fragment key={`navigation-menu-item-${menuItem.id}`}>
          {canBeRendered && <NavigationMenuItem
            key={`navigation-menu-item-${menuItem.id}`}
            className={bem('item', menuItem.id)}
            href={menuItem.url}
            onClick={this.handleClickDropdownMenu}
            separator={isSeparator}
          >
            {menuItem.title}
          </NavigationMenuItem>}
          {/* render second level */}
          {hasSubItems && (
            menuItem['_children'].map(subItem => (
              <NavigationMenuItem
                key={`navigation-menu-item-${subItem.id}`}
                className={bem('item', subItem.id)}
                href={subItem.url}
                onClick={this.handleClickDropdownMenu}
                separator={!subItem.url}
              >
                {subItem.title}
              </NavigationMenuItem>
            ))
          )}
        </Fragment>
      )
    })
  }

  /**
   * Renders additional content into header for every entry module
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      isOpen,
      className,
      menuClassName,
      titleClassName,
      children,
      position,
      hiddenXs,
    } = this.props

    const dropdownWrapperClass = composeClassName(
      bem(null, [
        position,
        hiddenXs && 'hidden-xs',
      ]),
      className,
    )

    const menuBaseClassName = bem('menu', isOpen && 'open')

    const dropdownClasses = composeClassName(
      menuBaseClassName,
      menuClassName,
    )

    const linkClassName = bem('link')
    const linkDropdownClasses = composeClassName(
      linkClassName,
      children && `${linkClassName}_additional-content`
    )

    const menuItems = this.renderMenuItems()

    const caretClassName = bem('caret', isOpen && 'open')

    const title = this.getTitle()

    return (
      <div
        className={dropdownWrapperClass}
        onBlur={this.onBlur}
        tabIndex="1"
      >
        <a
          className={linkDropdownClasses}
          href="#"
          onClick={this.handleClickDropdownMenu}
        >
          <div className={bem('content')}>
            <div className={composeClassName(bem('title'), titleClassName)}>
              {title}
            </div>
            {children && (
              <div className={bem('additional-content')}>
                {children}
              </div>
            )}
          </div>
          <div className={caretClassName} />
        </a>
        <ul
          className={dropdownClasses}
          ref={this.dropdownRef}
        >
          {menuItems}
        </ul>
      </div>
    )
  }

}
