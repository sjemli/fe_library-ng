import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import { bindFunction } from '@leveris/library-utils/errors'

import {
  navigationDropdownOpen,
  navigationDropdownClose,
} from './actions'
import { navigationDropdownSelector } from './selectors'
import NavigationDropdown from './NavigationDropdown'

/**
 * Navigation Dropdown container
 *
 */
export class NavigationDropdownContainer extends Component {

  static propTypes = {
    navigationDropdownOpen: PropTypes.func.isRequired,
    navigationDropdownClose: PropTypes.func.isRequired,
    id: PropTypes.string,
    isOpen: PropTypes.bool,
    menuTitle: PropTypes.node,
    menuItems: PropTypes.array,
    activeItem: PropTypes.string,
    menuClassName: PropTypes.string,
    titleClassName: PropTypes.string,
    position: PropTypes.string,
    hiddenXs: PropTypes.bool,
    showMenuTitle: PropTypes.bool,
  }

  static defaultProps = {
    id: '',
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
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.openDropdownMenu = bindFunction(this.openDropdownMenu, this)
    this.closeDropdownMenu = bindFunction(this.closeDropdownMenu, this)
  }

  /**
   * Opens navigation dropdown
   */
  openDropdownMenu() {
    this.props.navigationDropdownOpen(this.props.id)
  }

  /**
   * Closes navigation dropdown
   */
  closeDropdownMenu() {
    this.props.navigationDropdownClose(this.props.id)
  }

  /**
   * Renderer
   *
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      menuClassName,
      isOpen,
      menuItems,
      menuTitle,
      titleClassName,
      position,
      activeItem,
      hiddenXs,
      showMenuTitle,
    } = this.props

    return (
      <NavigationDropdown
        className={className}
        menuClassName={menuClassName}
        titleClassName={titleClassName}
        isOpen={isOpen}
        openDropdownMenu={this.openDropdownMenu}
        closeDropdownMenu={this.closeDropdownMenu}
        menuItems={menuItems}
        menuTitle={menuTitle}
        position={position}
        activeItem={activeItem}
        hiddenXs={hiddenXs}
        showMenuTitle={showMenuTitle}
      >
        {this.props.children}
      </NavigationDropdown>
    )
  }

}

const mapDispatchToProps = {
  navigationDropdownOpen,
  navigationDropdownClose,
}

export default connect(navigationDropdownSelector, mapDispatchToProps)(NavigationDropdownContainer)
