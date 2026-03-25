import React from 'react'
import { Map } from 'immutable'

import Button from '@leveris/library-button'
import FormattedMessage from '@leveris/library-formatted-message'
import { useShowModalCallback } from '@leveris/library-modal'
import { EMPTY_VALUE } from '@leveris/library-common/constants/general'
import { createBem } from '@leveris/library-utils/bem'
import { isDefined } from '@leveris/library-utils/common'

import { UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS } from '../../common/constants'
import { UW_DOCUMENT_REVIEW_MODAL_ID } from '../../modals/ReviewDocumentModal/constants'
import messages from './messages'
import { documentLoanApplicationPropType } from '../../common/propTypes'

const bem = createBem('uw-document-review-button')

/**
 * Document review button
 *
 * @param {Object} props
 * @param {Immutable.Map} item
 *
 * @returns {ReactElement|string}
 */
export const DocumentReviewButton = ({ item }) => {
  const id = item.get(UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.ID)
  const documentId = item.get(UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_ID)
  const documentGroup = item.get(UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_GROUP)

  const showModal = useShowModalCallback(
    UW_DOCUMENT_REVIEW_MODAL_ID,
    Map({
      id,
      documentId,
      documentGroup,
    })
  )

  return isDefined(documentId)
    ? (
      <Button
        className={bem()}
        option={Button.BUTTON_OPTIONS.REAL_LINK}
        onClick={showModal}
      >
        <FormattedMessage {...messages.reviewButtonlabel} />
      </Button>
    )
    : EMPTY_VALUE
}

DocumentReviewButton.propTypes = {
  item: documentLoanApplicationPropType,
}

DocumentReviewButton.defaultProps = {
  item: Map(),
}

export default DocumentReviewButton
