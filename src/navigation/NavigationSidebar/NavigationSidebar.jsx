/* eslint-disable react/display-name */
import React, { memo } from 'react'
import PropTypes from 'prop-types'

import LibNavigation from '@leveris/library-navigation'
import NavigationLogo from '@leveris/library-navigation-logo'
import Icon from '@leveris/library-icon'
import CurrentDate from '@leveris/library-current-date'
import Module from '@leveris/library-module'
import partyEndpoints from '@leveris/endpoints-mw-party-bo-party-user-bo'
import logoSrc from '@leveris/library-common/assets/leveris-logo-dark.svg'
import {
  useNavigation,
} from '@leveris/platform-navigation'
import { createBem } from '@leveris/library-utils/bem'
import {
  NAVIGATION_DROPDOWN_ID,
} from '@leveris/library-navigation-dropdown/constants'
import { useSelector } from '@leveris/library-utils/hooks'
import {
  isDropdownOpen,
} from '@leveris/library-navigation-dropdown/selectors'

import NavigationSidebarAppMenu from './NavigationSidebarAppMenu'
import NavigationSidebarUserMenu from './NavigationSidebarUserMenu'
import NavigationTree from './NavigationTree'

const BLOCK_NAME = 'lib-navigation-sidebar'
const bem = createBem(BLOCK_NAME)

/**
 * Navigation with sidebar component
 * @param {Object} props
 * @param {String} props.logoLink
 * @param {String} props.viewModuleName
 * @param {String} props.viewName
 * @return {ReactElement}
 */
const NavigationSidebar = ({ logoLink, viewModuleName, viewName, children }) => {
  const userMenuItems = useNavigation(NAVIGATION_DROPDOWN_ID.RIGHT)
  const appMenuItems = useNavigation(NAVIGATION_DROPDOWN_ID.LEFT)

  const showMenu = appMenuItems.length > 0 && (appMenuItems.reduce((acc, menuItem) => {
    const hasChildren = Array.isArray(menuItem['_children']) && menuItem['_children'].length > 0
    return acc || hasChildren
  }, false))

  const view = (
    <Module
      name={viewModuleName}
      view={viewName}
      options={{
        endpoints: partyEndpoints,
      }}
    />
  )

  const userMenuClasses = bem('nav-content', 'user-menu')
  const appMenuClasses = bem('nav-content', ['app-menu', !showMenu && 'hidden'])

  const updatedAppMenuItems = appMenuItems.reduce((acc, item) => {
    if (item['_children']) {
      return [...acc, ...item['_children']]
    }

    return acc
  }, [])

  const isAppMenuOpen
    = useSelector(state => isDropdownOpen(state, { id: NAVIGATION_DROPDOWN_ID.LEFT }))

  return (
    <>
      <LibNavigation className={bem(!showMenu && 'hidden')}>

        <div className={bem('nav')}>
          <div className={userMenuClasses}>
            {(
              <NavigationSidebarUserMenu
                id={NAVIGATION_DROPDOWN_ID.RIGHT}
                menuItems={userMenuItems}
                icon={Icon.ICONS.PERSON}
              >
                <CurrentDate />
              </NavigationSidebarUserMenu>
            )}
          </div>
          <NavigationLogo
            src={logoSrc}
            linkTo={logoLink}
            imageClassName={bem('logo')}
            aria-label={'Homepage'}
          />
          <div className={appMenuClasses}>
            <NavigationSidebarAppMenu
              id={NAVIGATION_DROPDOWN_ID.LEFT}
            />
          </div>
        </div>
        <div className={bem('sidebar-menu', [
          !showMenu && 'hidden',
          !isAppMenuOpen && 'closed',
        ])}
        >
          <NavigationTree
            menuItems={updatedAppMenuItems}
            id={NAVIGATION_DROPDOWN_ID.LEFT}
          />
        </div>
      </LibNavigation>
      <div className={bem('page-content', !showMenu && 'sidebar-hidden')}>
        {children}
        {view}
      </div>
    </>
  )
}

NavigationSidebar.propTypes = {
  logoLink: PropTypes.string.isRequired,
  viewModuleName: PropTypes.string,
  viewName: PropTypes.string,
}

NavigationSidebar.defaultProps = {
  viewModuleName: undefined,
  viewName: undefined,
}

export default memo(NavigationSidebar)
