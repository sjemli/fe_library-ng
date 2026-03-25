import React, { useEffect, memo } from 'react'

import { useDispatch } from 'react-redux'

import LibNavigation from '@leveris/library-navigation'
import NavigationLogo from '@leveris/library-navigation-logo'
import FormattedMessage from '@leveris/library-formatted-message'
import NavigationDropdown, {
  NavigationResponsiveDropdown,
  NAVIGATION_DROPDOWN_POSITION,
} from '@leveris/library-navigation-dropdown'

import NavigationMenu, {
  navigationMenuSetItems,
} from '@leveris/library-navigation-menu'
import CurrentDate from '@leveris/library-current-date'
import partyEndpoints from '@leveris/endpoints-mw-party-bo-party-user-bo'

import logoSrc from '@leveris/library-common/assets/leveris-logo-light.svg'
import Module from '@leveris/library-module'
import {
  useNavigation,
  useNavigationUtils,
} from '@leveris/platform-navigation'
import { createBem } from '@leveris/library-utils/bem'

import {
  LDB_BO_USER_SETTINGS,
} from '../constants/modules'

import {
  NAVIGATION_DROPDOWN_ID,
  PATH_NAMES,
  NAVIGATION_MENU,
} from './constants'
import messages from './messages'

const BLOCK_NAME = 'backoffice-container'
const bem = createBem(BLOCK_NAME)
const USER_SETTINGS_OPERATOR_NAME_VIEW = 'operatorName'

/**
 * Backoffice navigation bar
 *
 * @return {ReactElement}
 */
const BackofficeNavigation = () => {
  const rightDropdownMenuItems = useNavigation(NAVIGATION_DROPDOWN_ID.RIGHT)
  const leftDropdownMenuItems = useNavigation(NAVIGATION_DROPDOWN_ID.LEFT)

  // set custom elements into navigation bar (like 'task count' element)
  const { getNavigationItems } = useNavigationUtils()
  const dispatch = useDispatch()
  useEffect(() => {
    const menuNavigationItems = getNavigationItems(NAVIGATION_MENU)
    dispatch(navigationMenuSetItems(menuNavigationItems))
  }, [dispatch, getNavigationItems])

  const operatorName = (
    <Module
      name={LDB_BO_USER_SETTINGS}
      view={USER_SETTINGS_OPERATOR_NAME_VIEW}
      options={{
        endpoints: partyEndpoints,
      }}
    />
  )

  const navContentLeftClasses = bem('nav-content', 'left')
  const navContentRightClasses = bem('nav-content', 'right')

  return (
    <LibNavigation>
      <div className={bem('nav')}>
        <div className={navContentLeftClasses}>
          <NavigationResponsiveDropdown
            id={NAVIGATION_DROPDOWN_ID.RESPONSIVE}
            menuItems={{
              [NAVIGATION_DROPDOWN_ID.LEFT]: leftDropdownMenuItems,
              [NAVIGATION_DROPDOWN_ID.RIGHT]: rightDropdownMenuItems,
            }}
            secondaryMenuHeading={operatorName}
          />
          {leftDropdownMenuItems && (
            <NavigationDropdown
              id={NAVIGATION_DROPDOWN_ID.LEFT}
              menuItems={leftDropdownMenuItems}
              position={NAVIGATION_DROPDOWN_POSITION.LEFT}
              menuTitle={(<FormattedMessage {...messages.menuTitle} />)}
              hiddenXs
              showMenuTitle
            />
          )}
        </div>
        <NavigationLogo
          src={logoSrc}
          linkTo={PATH_NAMES.DASHBOARD}
        />
        <div className={navContentRightClasses}>
          <NavigationMenu />
          {rightDropdownMenuItems && (
            <NavigationDropdown
              id={NAVIGATION_DROPDOWN_ID.RIGHT}
              menuItems={rightDropdownMenuItems}
              menuTitle={operatorName}
              position={NAVIGATION_DROPDOWN_POSITION.RIGHT}
              hiddenXs
            >
              <CurrentDate />
            </NavigationDropdown>
          )}
        </div>
      </div>
    </LibNavigation>
  )
}

export default memo(BackofficeNavigation)
