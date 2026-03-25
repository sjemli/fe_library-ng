import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { push } from 'connected-react-router'

import { bindFunction } from '@leveris/library-utils/errors'
import { composeClassName } from '@leveris/library-utils/components'

import { navigationMenuSelector } from './selectors'

import './NavigationMenu.scss'

const BASE_CLASS_NAME = 'navigation-menu'

/**
 * Displays navigation items in header
 */
export class NavigationMenu extends Component {

  static propTypes = {
    activeItem: PropTypes.string,
    items: ImmutablePropTypes.list,
    push: PropTypes.func.isRequired,
  }

  static defaultProps = {
    activeItem: undefined,
    items: undefined,
  }

  /**
   * Handle click on menu item
   * @param {string} url
   * @param {SyntheticEvent} event
   */
  handleClick(url, event) {
    event.preventDefault()

    this.props.push(url)
  }

  /**
   * Renders menu items
   *
   * @returns {ReactNode}
   */
  renderMenuItems() {
    const {
      activeItem,
      items,
    } = this.props

    return items && items.map(menuItem => {

      const baseMenuItemClassName = `${BASE_CLASS_NAME}__item`
      const isActive = menuItem.id === activeItem

      const classes = composeClassName(
        baseMenuItemClassName,
        isActive && `${baseMenuItemClassName}_active`,
        `${baseMenuItemClassName}_${menuItem.id}`,
      )

      return (
        <a
          key={menuItem.url}
          href={menuItem.url}
          className={classes}
          onClick={bindFunction(this.handleClick, this, menuItem.url)}
        >
          {menuItem.title}
        </a>
      )
    })
  }

  /**
   * Renders top menu
   *
   * @returns {ReactNode}
   */
  render() {
    const {
      className,
    } = this.props

    const classes = composeClassName(
      BASE_CLASS_NAME,
      className,
    )

    return (
      <div className={classes}>
        {this.renderMenuItems()}
      </div>
    )
  }

}

const mapDipatchToProps = {
  push,
}

export default connect(navigationMenuSelector, mapDipatchToProps)(NavigationMenu)
