import React, { memo } from 'react'
import { shallowEqual, useSelector } from 'react-redux'

import FormattedMessage from '@leveris/library-formatted-message'
import { GeneratedTable } from '@leveris/library-table'
import Widget from '@leveris/library-widget'
import { createBem } from '@leveris/library-utils/bem'

import ReviewDocumentModal from '../../modals/ReviewDocumentModal'
import { UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS } from '../../common/constants'
import { documentsLoanApplicationPropType } from '../../common/propTypes'
import { getColumns } from './configs'
import messages from './messages'
import selectors from './selectors'

const bem = createBem('uw-loan-documents-widget')

const columns = getColumns(bem)

/**
 * Loan documents widget
 *
 * @param {Object} props
 * @param {Immutable.List} props.data
 *
 * @returns {ReactElement}
 */
export const LoanDocumentsWidget = ({ data }) => {
  const { reviewDocumentModal } = useSelector(selectors, shallowEqual)

  return (
    <Widget
      className={bem()}
      title={<FormattedMessage {...messages.widgetTitle} />}
      modifiers={[
        Widget.WIDTH_MODIFIER[15],
        Widget.HEIGHT_MODIFIER.auto,
        Widget.HORIZONTALLY_SCROLLABLE,
      ]}
    >
      <GeneratedTable
        baseClassName={bem('table')}
        prefix={'loan-documents'}
        columns={columns}
        data={data}
      />
      {reviewDocumentModal && (
        <ReviewDocumentModal
          id={reviewDocumentModal.getIn([
            'data',
            UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.ID,
          ])}
          idDocument={reviewDocumentModal.getIn([
            'data',
            UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_ID,
          ])}
          documentGroup={reviewDocumentModal.getIn([
            'data',
            UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_GROUP,
          ])}
        />
      )}
    </Widget>
  )
}

LoanDocumentsWidget.propTypes = {
  data: documentsLoanApplicationPropType.isRequired,
}

export default memo(LoanDocumentsWidget)
