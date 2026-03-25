import PropTypes from 'prop-types'

export const initialDocumentPropType = PropTypes.shape({
  idDocument: PropTypes.string,
  documentType: PropTypes.string,
  documentTypeLabel: PropTypes.string,
  editable: PropTypes.bool,
  files: PropTypes.arrayOf(PropTypes.shape({
    code: PropTypes.string,
    fileName: PropTypes.string,
    idFile: PropTypes.string,
    downloadToken: PropTypes.shape({
      token: PropTypes.string,
    }),
    contentType: PropTypes.string,
  })),
})
