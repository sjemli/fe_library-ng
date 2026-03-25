import React from 'react'
import PropTypes from 'prop-types'

import Document from '@leveris/library-document'
import FormattedMessage from '@leveris/library-formatted-message'
import Modal from '@leveris/library-modal'
import endpoints from '@leveris/endpoints-mw-underwriter-bo-underwriter-bo'
import commonMessages from '@leveris/library-common/messages/common'
import { createBem } from '@leveris/library-utils/bem'

import { UW_DOCUMENT_REVIEW_MODAL_ID } from './constants'
import messages from './messages'

const bem = createBem('uw-review-document-modal')

/**
 * Review document modal
 *
 * @param {Object} props
 * @param {string} props.id
 * @param {string} props.idDocument
 * @param {string} props.documentGroup
 *
 * @returns {ReactElement}
 */
export const ReviewDocumentModal = ({ id, idDocument, documentGroup }) => (
  <Modal
    id={UW_DOCUMENT_REVIEW_MODAL_ID}
    className={bem()}
    size={Modal.SIZES.FULL}
    dismissButton
    dismissButtonText={<FormattedMessage {...commonMessages.close} />}
    sectionHeader
    headerText={<FormattedMessage {...messages.modalTitle} />}
  >
    <Document
      idDocument={idDocument}
      getEndpoint={endpoints.postApplicationsDocumentsPreview}
      setEndpoint={endpoints.patchApplicationsDocuments}
      params={{ id }}
      headerText={documentGroup}
      documentGetPayload={{ editable: false }}
    />
  </Modal>
)

ReviewDocumentModal.propTypes = {
  id: PropTypes.string.isRequired,
  idDocument: PropTypes.string.isRequired,
  documentGroup: PropTypes.string,
}

ReviewDocumentModal.defaultProps = {
  documentGroup: '',
}

export default ReviewDocumentModal
