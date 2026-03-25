import { useSelector } from 'react-redux'

import { getActiveTab } from './utils'

/**
 * Equality function for immutable and useSelector hook
 * @param {Immutable.Map} next
 * @param {Immutable.Map} prev
 * @return {boolean}
 */
const equalityFn = (next, prev) => next.equals(prev)

/**
 * Hook for get active tab
 * @param {string} tabsName
 * @return {Immutable.Map}
 */
export const useActiveTab = tabsName =>
  useSelector(state => getActiveTab(state, tabsName), equalityFn)
