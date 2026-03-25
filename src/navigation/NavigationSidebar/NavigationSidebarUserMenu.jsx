import React, { useCallback, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import PropTypes from 'prop-types'

import Button from '@leveris/library-button'
import { useSelector } from '@leveris/library-utils/hooks'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import { isDropdownOpen } from '@leveris/library-navigation-dropdown/selectors'
import {
  navigationDropdownOpen,
  navigationDropdownClose,
  NAVIGATION_DROPDOWN_POSITION,
} from '@leveris/library-navigation-dropdown'

import NavigationSidebarDropdownMenu from './NavigationSidebarDropdownMenu'
export const BASE_CLASS_NAME = 'lib-navigation-sidebar-user-menu'
const bem = createBem(BASE_CLASS_NAME)

/**
 * Navigation sidebar user menu component
 * @param {Object} props
 * @param {String} props.id
 * @param {Array} props.menuItems
 * @param {String} props.className
 * @param {String} props.menuClassName
 * @return {ReactElement}
 */
export const NavigationSidebarUserMenu = ({
  id,
  menuItems,
  className,
  menuClassName,
  children,
}) => {

  const dispatch = useDispatch()
  const isOpen = useSelector(state => isDropdownOpen(state, { id }))

  const dropdownRef = React.useRef()

  // Close user menu when user click outside
  useEffect(() => {
    /**
     * Handle mouse down
     * @param {SyntheticEvent} event
     */
    const handleMouseDown = event => {
      if (isOpen && !dropdownRef.current.contains(event.target)) {
        dispatch(navigationDropdownClose(id))
      }
    }

    window.addEventListener('mousedown', handleMouseDown)

    return () => [
      window.removeEventListener('mousedown', handleMouseDown),
    ]
  }, [dispatch, id, isOpen])

  /**
   * Helper function for handle toggle menu
   */
  const handleToggle = useCallback(() => {
    if (isOpen) {
      dispatch(navigationDropdownClose(id))
    }
    else {
      dispatch(navigationDropdownOpen(id))
    }
  }, [isOpen, dispatch, id])

  const dropdownWrapperClass = composeClassName(
    bem(null, NAVIGATION_DROPDOWN_POSITION.RIGHT),
    className,
  )

  const menuBaseClassName = bem('menu', isOpen && 'open')

  const dropdownClasses = composeClassName(
    menuBaseClassName,
    menuClassName,
  )

  return (
    <div
      className={dropdownWrapperClass}
      ref={dropdownRef}
    >
      <Button
        onClick={handleToggle}
        option={Button.BUTTON_OPTIONS.REAL_LINK}
        className={bem('user-menu', [isOpen ? 'opened' : 'closed'])}
        aria-label={isOpen ? 'Close user menu' : 'Open user menu'}
        aria-expanded={isOpen}
      />
      <ul
        className={dropdownClasses}
      >
        <div className={bem('content')}>
          {children && (
            <div className={bem('additional-content')}>
              {children}
            </div>
          )}
        </div>
        <NavigationSidebarDropdownMenu
          id={id}
          menuItems={menuItems}
        />
      </ul>
    </div>
  )
}

NavigationSidebarUserMenu.propTypes = {
  id: PropTypes.string.isRequired,
  className: PropTypes.string,
  menuClassName: PropTypes.string,
  menuItems: PropTypes.array,
}

NavigationSidebarUserMenu.defaultProps = {
  className: undefined,
  menuClassName: undefined,
  menuItems: [],
}

export default NavigationSidebarUserMenu
