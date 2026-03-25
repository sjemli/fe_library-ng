import { defineMessages } from 'react-intl'

export default defineMessages({
  maxFiles: {
    id: 'documentFilesUploader.filesUploader.maxFiles',
    description: 'Maximum possible files to upload',
    defaultMessage: 'Max. {count, plural, one {1 file} other {# files}}',
  },
  maxSizeLabel: {
    id: 'documentFilesUploader.filesUploader.maxSizeLabel',
    description: 'Max size label',
    defaultMessage: ', max {limit}MB',
  },
  changeDocumentType: {
    id: 'documentFilesUploader.filesUploader.changeDocumentType',
    description: 'Label for change document type button',
    defaultMessage: 'Change document type',
  },
  addAttachment:  {
    id: 'documentFilesUploader.filesUploader.addAttachment',
    description: 'Label for add files button',
    defaultMessage: 'add attachment',
  },
  fileSizeLimitExceeded:  {
    id: 'documentFilesUploader.filesUploader.sizeLimitExceeded',
    description: 'Validation message when files size are exceeded',
    defaultMessage: 'File not uploaded because it exceeded {maxRequestSizeMegabytes}MB limit.',
  },
  pleaseAddAllRequiredAttachments:  {
    id: 'documentFilesUploader.filesUploader.pleaseAddAllRequiredAttachments',
    description: 'Validation message when files are not selected',
    defaultMessage: 'Please add all required attachments.',
  },
  fileNameIsNotUnique: {
    id: 'dog.templateSelectFile.fileNameIsNotUnique',
    description: 'Validation shown when user selects files with equal names',
    defaultMessage: 'File of the same name is already uploaded, please delete one of the files.',
  },
})
