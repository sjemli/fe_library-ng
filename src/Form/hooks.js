import { useSelector } from 'react-redux'

import {
  getFormStatus,
  getFormFieldValue,
} from '@leveris/library-utils/forms'

/**
 * Hook for get form status
 * @param {string} formName
 * @return {Object|undefined}
 */
export const useFormStatus = formName =>
  useSelector(state => getFormStatus(state, formName))

/**
 * Hook for get form field value
 * @param {string} formName
 * @param {string} fieldName
 * @return {string|number|undefined}
 */
export const useFormFieldValue = (formName, fieldName) =>
  useSelector(state => getFormFieldValue(state, formName, fieldName))
