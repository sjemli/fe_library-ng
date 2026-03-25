import { useSelector } from '@leveris/library-utils/hooks'

import { getCheckRights } from './utils'
import { rightsSelector } from './selectors'

/**
 * Hook for get result of rights check
 *
 * @param {string} rightsSegment
 * @param {string|Array|function} requiredRight
 *
 * @returns {Boolean}
 */
export const useHasRights = (rightsSegment, requiredRight) => {
  const { rights } = useSelector(rightsSelector)

  if (!rights) {
    return false
  }

  const hasRights = getCheckRights(rights)
  return hasRights(rightsSegment, requiredRight)
}

/**
 * Hook export rights utils
 * @return {Object} return { hasRights }
 */
export const useRights = () => {
  const { rights } = useSelector(rightsSelector)

  const hasRights = rights
    ? getCheckRights(rights)
    : () => false

  return { hasRights }
}
