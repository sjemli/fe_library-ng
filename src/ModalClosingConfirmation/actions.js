import {
  showModal,
  hideModal,
} from '@leveris/library-modal'

import {
  FORM_REDUCER_LOCATION,
} from '@leveris/library-utils/forms'

import { isFunction } from '@leveris/library-utils/common'

/**
 * If any of the passed forms are dirty, show closing Confirmation modal,
 * otherwise continue closing the modal
 *
 * @param {string} modalId
 * @param {function} [closingCallback]
 * @param {string[]} [formNames]
 * @param {string} [confirmationModalId]
 * @return {Object}
 */
export const conditionallyHideModal = (modalId, closingCallback, formNames, confirmationModalId) =>
  (dispatch, getState) => {
    if (confirmationModalId && Array.isArray(formNames) && formNames.length > 0) {
      const formStore = FORM_REDUCER_LOCATION.split('.').reduce((reduced, current) => {
        return reduced[current]
      }, getState())

      const dirtyForms = formStore.get('forms')
        .filter(form =>
          formNames.indexOf(form.get('formName')) !== -1
          && form.get('dirty')
        )

      if (dirtyForms.size > 0) {
        return dispatch(showModal(confirmationModalId))
      }
    }

    if (isFunction(closingCallback)) {
      closingCallback()
    }
    return dispatch(hideModal(modalId))
  }

