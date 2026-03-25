import { createSelector } from 'reselect'
import { Map } from 'immutable'

import { REDUCER_NAME } from './reducer'

const LIBRARY_GROUP_NAME = 'library'

/**
 * Navigation state getter
 * @param {Object} state
 * @return {Immutable.Map}
 */
const getNavigationMenuState = state => state[LIBRARY_GROUP_NAME][REDUCER_NAME] || Map()

/**
 * Menu items getter
 * @param {Object} state
 * @return {Immutable.List}
 */
const getMenuItems = state => getNavigationMenuState(state).get('items')

/**
 * Active item getter
 * @param {Object} state
 * @return {string}
 */
const getActiveItem = state => getNavigationMenuState(state).get('activeItem')

export const navigationMenuSelector = createSelector(
  getMenuItems,
  getActiveItem,
  (items, activeItem) => ({ items, activeItem })
)

