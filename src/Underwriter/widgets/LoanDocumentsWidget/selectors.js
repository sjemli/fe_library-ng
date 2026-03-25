import { createStructuredSelector } from 'reselect'

import { getModal } from '@leveris/library-modal'

import { UW_DOCUMENT_REVIEW_MODAL_ID } from '../../modals/ReviewDocumentModal/constants'

/**
 * Review document modal selector
 *
 * @param {Immutable.Map} state
 *
 * @returns {Immutable.Map}
 */
export const reviewDocumentModalSelector = state => getModal(state, UW_DOCUMENT_REVIEW_MODAL_ID)

export default createStructuredSelector({
  reviewDocumentModal: reviewDocumentModalSelector,
})

