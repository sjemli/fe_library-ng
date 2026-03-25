import React, { Fragment, useCallback } from 'react'
import PropTypes from 'prop-types'
import { useDispatch } from 'react-redux'

import {
  NavigationMenuItem,
  navigationDropdownClose,
} from '@leveris/library-navigation-dropdown'
import { createBem } from '@leveris/library-utils/bem'
import { useSelector } from '@leveris/library-utils/hooks'
import {
  getActiveItem,
} from '@leveris/library-navigation-dropdown/selectors'

const BLOCK_NAME = 'lib-navigation-sidebar-dropdown-menu'
const bem = createBem(BLOCK_NAME)

/**
 * Navigation sidebar dropdown menu component
 * @param {Object} props
 * @return {ReactElement}
 */
export const NavigationSidebarDropdownMenu = ({ menuItems, id }) => {

  const dispatch = useDispatch()
  const activeItem = useSelector(state => getActiveItem(state, { id }))

  /**
   * Helper function for handle click on menu
   */
  const handleClickDropdownMenu = useCallback(() => {
    dispatch(navigationDropdownClose(id))
  }, [id, dispatch])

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
          onClick={handleClickDropdownMenu}
          separator={isSeparator}
          linkClassName={bem('link', [menuItem.id, menuItem.id === activeItem && 'active'])}
        >
          {menuItem.title}
        </NavigationMenuItem>}
        {/* render second level */}
        {hasSubItems && (
          menuItem['_children'].map(subItem => {
            return (
              <NavigationMenuItem
                key={`navigation-menu-item-${subItem.id}`}
                className={bem('item', [subItem.id, subItem.id === activeItem && 'active'])}
                href={subItem.url}
                onClick={handleClickDropdownMenu}
                separator={!subItem.url}
                linkClassName={bem('link', [subItem.id === activeItem && 'active'])}
              >
                {subItem.title}
              </NavigationMenuItem>
            )})
        )}
      </Fragment>
    )
  })
}

NavigationSidebarDropdownMenu.propTypes = {
  menuItems: PropTypes.array,
  id: PropTypes.string.isRequired,
}

export default NavigationSidebarDropdownMenu
