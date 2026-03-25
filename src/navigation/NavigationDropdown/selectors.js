import { createSelector } from 'reselect'
import { Map } from 'immutable'

import { REDUCER_NAME } from './reducer'
import { NAVIGATION_DROPDOWN_ID } from './constants'

const LIBRARY_GROUP_NAME = 'library'

/**
 * Dropdown state getter
 * @param {Object} state
 * @return {Immutable.Map}
 */
const getDropdownState = state => state[LIBRARY_GROUP_NAME][REDUCER_NAME] || Map()

/**
 * Is dropdown open getter
 * @param {Object} state
 * @param {string|number} id
 * @return {boolean}
 */
export const isDropdownOpen = (state, { id }) => getDropdownState(state).getIn([ 'open', id ])

/**
 * Active item getter
 * @param {Object} state
 * @param {string|number} id
 * @return {boolean}
 */
export const getActiveItem = (state, { id }) => getDropdownState(state).getIn([ 'active', id ])

/**
 * Any active item getter
 * @param {Object} state
 * @return {boolean}
 */
const getPrimaryActiveItem = state =>
  getDropdownState(state).getIn([ 'active', NAVIGATION_DROPDOWN_ID.LEFT ])

/**
 * Any active item getter
 * @param {Object} state
 * @return {boolean}
 */
const getSecondaryActiveItem = state =>
  getDropdownState(state).getIn([ 'active', NAVIGATION_DROPDOWN_ID.RIGHT ])

/**
 * Menu title getter
 * @param {Object} state
 * @param {Object} ownProps
 * @param {string|number} ownProps.id
 * @param {ReactNode} ownProps.menuTitle
 * @return {boolean}
 */
const getMenuTitle = (state, { id, menuTitle }) =>
  getDropdownState(state).getIn([ 'titles', id ], menuTitle)

export const navigationDropdownSelector = createSelector(
  isDropdownOpen,
  getActiveItem,
  getMenuTitle,
  (isOpen, activeItem, menuTitle) => ({ isOpen, activeItem, menuTitle })
)

export const navigationResponsiveDropdownSelector = createSelector(
  isDropdownOpen,
  getPrimaryActiveItem,
  getSecondaryActiveItem,
  (isOpen, activeItemPrimary, activeItemSecondary) =>
    ({ isOpen, activeItemPrimary, activeItemSecondary })
)
