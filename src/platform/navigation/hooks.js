import { useMemo, useCallback } from 'react'

import { useSelector } from '@leveris/library-utils/hooks'
import {
  useShared,
} from '@leveris/platform-shared'
import {
  getModuleLoadedStatus,
} from '@leveris/platform-modules'
import {
  useRights,
} from '@leveris/platform-rights'
import {
  useLinkTo,
} from '@leveris/platform-router'

import {
  LIB_SHARED_NAVIGATION,
} from './constants'

import {
  getNavigationMenus,
} from './utils'

/**
 * Hook to get navigation menu items
 * @param {string} menuId
 * @return {array} menuItems
 */
export const useNavigation = menuId => {
  const [, shareConfig] = useShared()
  const items = shareConfig[LIB_SHARED_NAVIGATION]?.[menuId] || []
  const { getNavigationItems } = useNavigationUtils()
  const navigationItems = getNavigationItems(items)
  return useMemo(() => navigationItems, [navigationItems])
}

/**
 * Return object with navitation utils
 * @return {Object}
 */
export const useNavigationUtils = () => {
  const modulesLoadedStatus = useSelector(getModuleLoadedStatus)
  const { hasRights } = useRights()
  const linkTo = useLinkTo()

  /**
   * Decorated getNavigationItems
   * @param {array} items
   * @return {array} menuItems
   */
  const decoratedGetNavigationItems = useCallback(items => (
    getNavigationItems(items, modulesLoadedStatus, hasRights, linkTo)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ), [modulesLoadedStatus])

  return {
    getNavigationItems: decoratedGetNavigationItems,
  }
}

/**
 * Convert and filter menu items definition to items for dropdown menu
 * @param {array} items
 * @param {Object} modulesLoadedStatus
 * @param {function} hasRights
 * @param {function} linkTo
 * @return {array} menuItems
 */
export const getNavigationItems = (items, modulesLoadedStatus, hasRights, linkTo) => {
  return getNavigationMenus(items, modulesLoadedStatus, hasRights, linkTo)
}
