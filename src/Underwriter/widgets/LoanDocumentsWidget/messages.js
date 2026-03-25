import { defineMessages } from 'react-intl'

import { UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS } from '../../common/constants'

export default defineMessages({
  widgetTitle: {
    id: 'uw.documentsDetails.widget.loanDocuments.widgetTitle',
    description: 'Underwriting application loan documents widget title',
    defaultMessage: 'Loan documents',
  },
  [`header-${UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_TYPE}`]: {
    id: 'uw.documentsDetails.widget.loanDocuments.tableHeader.documentType',
    description: 'Underwriting application loan documents table header label',
    defaultMessage: 'Document type',
  },
  [`header-${UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.DOCUMENT_GROUP}`]: {
    id: 'uw.documentsDetails.widget.loanDocuments.tableHeader.documentGroup',
    description: 'Underwriting application loan documents table header label',
    defaultMessage: 'Document group',
  },
  [`header-${UW_DOCUMENTS_LOAN_APPLICATIONS_PROPS.FILES}`]: {
    id: 'uw.documentsDetails.widget.loanDocuments.tableHeader.files',
    description: 'Underwriting application loan documents table header label',
    defaultMessage: 'Files',
  },
  fileMissing: {
    id: 'uw.documentsDetails.widget.loanDocuments.table.columns.files.fileMissing',
    description: 'Underwriting application loan documents table files column with missing file',
    defaultMessage: 'File missing',
  },
  reviewButtonlabel: {
    id: 'uw.documentsDetails.widget.loanDocuments.table.columns.actions.reviewButtonlabel',
    description: 'Underwriting application loan documents table actions column review button label',
    defaultMessage: 'Review',
  },
})
