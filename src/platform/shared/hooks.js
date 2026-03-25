import { useMemo, useCallback } from 'react'
import { Map } from 'immutable'
import { useDispatch } from 'react-redux'

import { useSelector } from '@leveris/library-utils/hooks'

import {
  setSharedKey,
} from './actions'
import {
  getSharedConfigAll,
  getModuleShared,
} from './utils'

/**
 * Hook for access to shared
 * @param {string} [moduleName]
 * @return {array<Object>} [moduleShared, sharedConfig]
 */
export const useShared = moduleName => {
  const moduleStateMap = useSelector(state => getModuleShared(state, moduleName))
  const config = useSelector(getSharedConfigAll)
  const moduleState = useMemo(() => {
    if (Map.isMap(moduleStateMap)) {
      return moduleStateMap.toJS()
    }
  }, [moduleStateMap])
  const dispatch = useDispatch()
  const setShared = useCallback(
    (moduleName, key, value) => {
      dispatch(setSharedKey(moduleName, key, value))
    },
    [dispatch],
  )
  return [moduleState, config, setShared]
}
