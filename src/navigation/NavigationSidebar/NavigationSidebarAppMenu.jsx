import React, { useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router'

import Icon from '@leveris/library-icon'
import Button from '@leveris/library-button'
import { createBem } from '@leveris/library-utils/bem'
import {
  isDropdownOpen,
} from '@leveris/library-navigation-dropdown/selectors'
import {
  navigationDropdownOpen,
  navigationDropdownClose,
} from '@leveris/library-navigation-dropdown'
import { useSelector } from '@leveris/library-utils/hooks'

const BLOCK_NAME = 'lib-navigation-sidebar-app-menu'
const bem = createBem(BLOCK_NAME)

/**
 * Navigation sidebar app menu
 * @param {Object} props
 * @param {String} props.id
 * @return {ReactElement}
 */
export const NavigationSidebarAppMenu = ({ id }) => {
  const dispatch = useDispatch()

  const isOpen = useSelector(state => isDropdownOpen(state, { id }))

  const toggleIcon = isOpen
    ? Icon.ICONS.CLOSE_BLACK
    : Icon.ICONS.MENU

  const { pathname } = useLocation()

  /**
   * Close sidebar when location is changed
   */
  useEffect(() => {
    if (isOpen) {
      dispatch(navigationDropdownClose(id))
    }
    // isOpen is excluded - prevent closing menu after opening
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, dispatch, id])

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

  return (
    <div className={bem()}>
      <Button
        onClick={handleToggle}
        option={Button.BUTTON_OPTIONS.REAL_LINK}
        className={bem('button', 'app-menu')}
        aria-label={isOpen ? 'Close application menu' : 'Open application menu'}
        aria-expanded={isOpen}
      >
        <Icon
          icon={toggleIcon}
          modifiers={Icon.MODIFIERS.BUTTON}
          size={Icon.SIZES.M}
        />
      </Button>
    </div>
  )
}

NavigationSidebarAppMenu.propTypes = {
  id: PropTypes.string.isRequired,
}

export default NavigationSidebarAppMenu
