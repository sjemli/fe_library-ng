import { useCallback } from 'react'
import { useDispatch } from 'react-redux'

import {
  showModal,
  hideModal,
} from './actions'

/**
 * Hook for create show modal dispatch callback
 * @param {string} modalId
 * @param {Object} [data={}]
 * @return {function}
 */
export const useShowModalCallback = (modalId, data = {}) => {
  const dispatch = useDispatch()
  return useCallback(() => dispatch(showModal(modalId, data)), [ dispatch, modalId, data ])
}

/**
 * Hook for create hide modal dispatch callback
 * @param {string} modalId
 * @return {function}
 */
export const useHideModalCallback = modalId => {
  const dispatch = useDispatch()
  return useCallback(() => dispatch(hideModal(modalId)), [ dispatch, modalId ])
}
