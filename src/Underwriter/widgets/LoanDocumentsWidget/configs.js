import React from 'react'

import { GeneratedTable } from '@leveris/library-table'
import commonMessages from '@leveris/library-common/messages/common'

import DocumentReviewButton from './DocumentReviewButton'
import {
  UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS,
} from '../../common/constants'
import messages from './messages'
import { fileMissingFormatter } from './formatters'

/**
 * Obtains document table columns config
 *
 * @param {function} bem
 *
 * @returns {Array}
 */
export const getColumns = bem => ([
  {
    headerMessage: messages[`header-${UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_TYPE}`],
    name: UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_TYPE,
    prop: UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_TYPE,
  },
  {
    headerMessage: messages[`header-${UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_GROUP}`],
    name: UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_GROUP,
    prop: UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_GROUP,
  },
  {
    headerMessage: messages[`header-${UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.FILES}`],
    name: UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.FILES,
    prop: UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.FILES,
    align: GeneratedTable.ALIGN.CENTER,
    formatter: fileMissingFormatter(bem),
  },
  {
    headerMessage: commonMessages.actions,
    name: 'ACTIONS',
    prop: 'ACTIONS',
    // eslint-disable-next-line react/display-name
    formatter: (value, item) => <DocumentReviewButton value={value} item={item} />,
  },
])
