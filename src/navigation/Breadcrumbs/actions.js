import {
  NAVIGATION_BREADCRUMBS_SET_LINKS,
} from './constants'

/**
 * Set breadcrumbs content
 *
 * @param {string} menuName
 * @param {Object} content
 * @return {Object}
 */
export const breadcrumbsSetContent = (menuName, content = {}) => ({
  type: NAVIGATION_BREADCRUMBS_SET_LINKS,
  menuName,
  content,
})

