import React, { useEffect, useMemo, useCallback } from 'react'
import PropTypes from 'prop-types'
import { useDispatch } from 'react-redux'
import {
  useLocation,
} from 'react-router'

import Tree from '@leveris/library-tree'
import { createBem } from '@leveris/library-utils/bem'
import { useSelector } from '@leveris/library-utils/hooks'
import {
  NAVIGATION_DROPDOWN_ID,
} from '@leveris/platform-backoffice/navigation/constants'
import { isUndefined } from '@leveris/library-utils/common'
import { getActiveItem } from '@leveris/library-navigation-dropdown/selectors'

import NavigationTreeItemLeaf from './NavigationTreeItemLeaf'
import NavigationTreeItemNode from './NavigationTreeItemNode'
import { findActiveMenuItem } from './utils'
import { navigationTreeSetActive } from './actions'
import {
  getActiveTreeItem,
} from './selectors'

const BLOCK_NAME = 'lib-navigation-tree'
const bem = createBem(BLOCK_NAME)

/**
 * Navigation tree component
 * @param {Object} props
 * @param {Array} props.menuItems
 * @param {string} props.id
 * @return {ReactElement}
 */
const NavigationTree = ({ menuItems, id }) => {
  const dispatch = useDispatch()
  const activeItem = useSelector(state => getActiveTreeItem(state, { id }))
  const accountMenuActiveItem
    = useSelector(state => getActiveItem(state, { id: NAVIGATION_DROPDOWN_ID.RIGHT }))

  const location = useLocation()
  const { pathname } = location

  /**
   * Create url
   * @param {Object} node
   * @param {string} parentUrl
   * @return {Object}
   */
  const createUrl = useCallback((node, parentUrl = '') => {
    const url = (node.url === '')
      ? `${parentUrl}${node.link}`
      : node.url

    const children = (Array.isArray(node['_children']))
      ? node['_children'].map(item => createUrl(item, url))
      : []
    return { ...node, url, ['_children']: children }
  }, [])

  const stringifiedMenuItems = JSON.stringify(menuItems)

  const menuItemsWithLinks = useMemo(
    () => menuItems.map(item => createUrl(item)),
    // disabled because menuItems is an array
    // instead of menuItems in dependency array is used stringified menuItems
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [stringifiedMenuItems, createUrl]
  )

  // set active item in navigation tree
  // in case item in account menu is active, reset active item in navigation tree
  useEffect(() => {
    if (isUndefined(accountMenuActiveItem)) {
      const active = findActiveMenuItem(menuItemsWithLinks, pathname)
      dispatch(navigationTreeSetActive(
        id,
        active
      ))
    }

    else {
      dispatch(navigationTreeSetActive(
        id,
        undefined
      ))
    }
  }, [pathname, menuItemsWithLinks, dispatch, accountMenuActiveItem, id])

  return (
    <Tree
      tree={menuItemsWithLinks}
      className={bem()}
      ariaLabel={'Main navigation'}
      selected={activeItem}
      nodeComponent={NavigationTreeItemNode}
      leafComponent={NavigationTreeItemLeaf}
      getChildren={node => node['_children']}
    />
  )
}

NavigationTree.propTypes = {
  menuItems: PropTypes.array.isRequired,
  id: PropTypes.string.isRequired,
}

export default NavigationTree
