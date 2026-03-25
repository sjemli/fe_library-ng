import { useEffect } from 'react'

import {
  generateActionStructure,
  useCallbackDispatchAction,
} from '@leveris/library-utils/hooks'

import { navigationDropdownSetActive } from './actions'

/**
 * Hook for set active in dropdown
 *
 * @param {string} dropdownId
 * @param {string} dropdownItem
 */
export const useNavigateDropdownSetActive = (dropdownId, dropdownItem) => {
  const actionStructure = generateActionStructure(
    navigationDropdownSetActive, dropdownId, dropdownItem
  )
  const setAction = useCallbackDispatchAction(actionStructure)
  useEffect(
    () => {
      setAction()
    }, [setAction, dropdownId, dropdownItem]
  )
}
