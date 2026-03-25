import { useEffect, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { getCodeLists } from './actions'
import { getCodeLists as codelistsSelector, getCodeListQueue } from './selectors'
import { getCodeList } from './utils'

/**
 * Get codelist from endpoint, load it if necessary
 * @param {Object} endpoint
 * @param {boolean} [force=false]
 * @return {Object} {data: any, apiState: Object}
 */
export const useCodelist = (endpoint, force = false) => {

  const dispatch = useDispatch()
  const codelists = useSelector(codelistsSelector)
  const queue = useSelector(getCodeListQueue)

  useEffect(() => {
    const isInQueue = queue.has(endpoint.path)
    const isListLoaded = codelists.has(endpoint.path)

    if ((isListLoaded === false || force) && isInQueue === false) {
      // load codelist
      dispatch(getCodeLists(endpoint))
    }
  // missing deps, because we want to do it just once
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return useMemo(() => getCodeList(codelists, endpoint), [codelists, endpoint])
}
