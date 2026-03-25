import React, { useCallback } from 'react'
import { useDispatch } from 'react-redux'

import SearchCore from '../SearchCore'
import { doSearch } from './actions'

/**
 * ListSearch component with one-step !list API
 *
 * @param {Object} props
 * @returns {ReactElement}
 */
const ListSearch = props => {
  const dispatch = useDispatch()
  const doSearchAction = useCallback(
    (...args) => dispatch(doSearch(...args)),
    [dispatch],
  )

  return (
    <SearchCore
      doSearch={doSearchAction}
      {...props}
    />
  )
}

export default ListSearch
