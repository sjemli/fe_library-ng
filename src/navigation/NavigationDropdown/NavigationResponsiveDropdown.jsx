import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import Icon from '@leveris/library-icon'
import CurrentDate from '@leveris/library-current-date'

import NavigationMenuItem from './NavigationMenuItem'
import {
  navigationDropdownOpen,
  navigationDropdownClose,
} from './actions'
import { navigationResponsiveDropdownSelector } from './selectors'
import { NAVIGATION_DROPDOWN_ID } from './constants'

const BLOCK_NAME = 'navigation-responsive-dropdown'
const bem = createBem(BLOCK_NAME)

/**
   * Navigation dropdown
   *
   * @property {Array.<Object>} menuItems - array of menu items
   * @property {String} activeItem - name of active menu item
   * @property {boolean} isOpen - whether the dropdown is open or not
   * @property {String} menuClassName - additional menu class name
   * @property {String} position - position of the dropdown
   *
   */
export class NavigationResponsiveDropdown extends Component {

  static propTypes = {
    menuItems: PropTypes.object,
    activeItemPrimary: PropTypes.string,
    activeItemSecondary: PropTypes.string,
    isOpen: PropTypes.bool,
    dropdownClassName: PropTypes.string,
    primaryMenuClassName: PropTypes.string,
    secondaryMenuClassName: PropTypes.string,
    secondaryMenuHeading: PropTypes.node,
    id: PropTypes.string,
    navigationDropdownOpen: PropTypes.func.isRequired,
    navigationDropdownClose: PropTypes.func.isRequired,
  }

  static defaultProps = {
    isOpen: false,
    menuItems: {},
    activeItemPrimary: '',
    activeItemSecondary: '',
    dropdownClassName: '',
    primaryMenuClassName: '',
    secondaryMenuClassName: '',
    secondaryMenuHeading: '',
    id: '',
  }

  /**
   * Prebinds handle methods
   *
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleClickToggleButton = bindFunction(this.handleClickToggleButton, this)

  }

  /**
   * Handle clicking dropdown menu
   * @param {SyntheticEvent} event
   */
  handleClickToggleButton(event) {
    const {
      id,
      isOpen,
      navigationDropdownOpen,
      navigationDropdownClose,
    } = this.props

    event.preventDefault()

    if (isOpen) {
      document.body.classList.remove('no-scroll')
      navigationDropdownClose(id)
    } else {
      document.body.classList.add('no-scroll')
      navigationDropdownOpen(id)
    }
  }

  /**
   * Renders menu items
   * @param {String} type
   * @returns {Array.<ReactElement>}
   */
  renderMenuItems(type) {
    const {
      menuItems: {
        [type]: realMenuItems = [],
      } = {},
      activeItemPrimary,
      activeItemSecondary,
    } = this.props

    return realMenuItems.map((menuItem, index) => {
      const active = (activeItemPrimary || activeItemSecondary) === menuItem.id
      const hasSubItems = Array.isArray(menuItem['_children']) && menuItem['_children'].length > 0
      const isSeparator = !menuItem.url
      // do not render separator if has no subitems
      // or if it is first without title
      const canBeRendered = !(isSeparator && (!hasSubItems || (index === 0 && !menuItem.title)))

      return (
        <Fragment key={`navigation-menu-item-${menuItem.id}`}>
          {canBeRendered && <NavigationMenuItem
            active={active}
            key={`navigation-menu-item-${menuItem.id}`}
            href={menuItem.url}
            onClick={this.handleClickToggleButton}
            className={bem('item', menuItem.id)}
            separator={isSeparator}
            hasResponsiveDropdownStyles
          >
            {menuItem.title}
          </NavigationMenuItem>}
          {/* render second level */}
          {hasSubItems && (
            menuItem['_children'].map(subItem => (
              <NavigationMenuItem
                active={active}
                key={`navigation-menu-item-${subItem.id}`}
                href={subItem.url}
                onClick={this.handleClickToggleButton}
                className={bem('item', subItem.id)}
                hasResponsiveDropdownStyles
              >
                {subItem.title}
              </NavigationMenuItem>
            ))
          )}
        </Fragment>
      )})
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
      dropdownClassName,
      primaryMenuClassName,
      secondaryMenuClassName,
      secondaryMenuHeading,
    } = this.props

    const dropdownWrapperClass = composeClassName(
      BLOCK_NAME,
      className,
    )

    const dropdownBaseClassName = `${BLOCK_NAME}__dropdown`

    const dropdownClasses = composeClassName(
      dropdownBaseClassName,
      isOpen && `${dropdownBaseClassName}_open`,
      dropdownClassName,
    )

    const toggleButtonClassName = `${BLOCK_NAME}__toggle`

    const toggleButtonIconClassName = `${BLOCK_NAME}__toggle__icon`
    const toggleIconClasses = composeClassName(
      toggleButtonIconClassName,
      isOpen && `${toggleButtonIconClassName}_open`
    )

    const menuBaseClassName = `${BLOCK_NAME}__menu`

    const primaryMenuClasses = composeClassName(
      `${menuBaseClassName}_primary`,
      primaryMenuClassName
    )

    const secondaryMenuClasses = composeClassName(
      `${menuBaseClassName}_secondary`,
      secondaryMenuClassName
    )

    const blockClassName = composeClassName(
      `${BLOCK_NAME}__bottom-block`
    )

    const menuItemsLeft = this.renderMenuItems(NAVIGATION_DROPDOWN_ID.LEFT)
    const menuItemsRight = this.renderMenuItems(NAVIGATION_DROPDOWN_ID.RIGHT)

    var toggleIcon = Icon.ICONS.THREE_DOTS_WHITE

    if (isOpen) {
      toggleIcon = Icon.ICONS.CLOSE_WHITE
    } else {
      toggleIcon = Icon.ICONS.THREE_DOTS_WHITE
    }

    return (
      <div
        className={dropdownWrapperClass}
        tabIndex="1"
      >
        <button
          className={toggleButtonClassName}
          onClick={this.handleClickToggleButton}
        >
          <Icon
            icon={toggleIcon}
            className={toggleIconClasses}
          />
        </button>
        <div className={dropdownClasses}>

          <ul className={primaryMenuClasses}>
            {menuItemsLeft}
          </ul>

          <div className={blockClassName}>
            <div className={`${blockClassName}__heading`}>
              <div className={`${blockClassName}__heading__content`}>
                {secondaryMenuHeading}
              </div>
              <div className={`${blockClassName}__heading__date`}>
                <CurrentDate />
              </div>
            </div>
            <ul className={secondaryMenuClasses}>
              {menuItemsRight}
            </ul>
          </div>

        </div>
      </div>
    )
  }
}

const mapDispatchToProps = {
  navigationDropdownClose,
  navigationDropdownOpen,
}

export default connect(navigationResponsiveDropdownSelector,
  mapDispatchToProps)(NavigationResponsiveDropdown)
