import { createSelector } from 'reselect'

import { REDUCER_NAME } from './reducer'

const LIBRARY_GROUP_NAME = 'library'

/**
 * Get breadcrumbs menu from state
 * @param {Object} state
 * @return {Imuutable.Map}
 */
const getBreadcrumbs = state => state[LIBRARY_GROUP_NAME][REDUCER_NAME].menus

export const breadcrumbsSelector = createSelector(
  getBreadcrumbs,
  menus => ({ menus })
)
