import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { List } from 'immutable'

import FormattedMessage from '@leveris/library-formatted-message'
import Form from '@leveris/form'
import GeneratedForm, { createFormBlueprint } from '@leveris/library-generated-form'
import Button, { BUTTON_OPTIONS } from '@leveris/library-button'
import Anchor from '@leveris/library-anchor'
import FileMultiUpload from '@leveris/library-file-multiupload'
import ConnectedField from '@leveris/library-connected-field'
import FormMessage from '@leveris/library-form-message'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'
import { DOCUMENT_ATTRIBUTE_TYPES } from '@leveris/library-document/constants'
import commonMessages from '@leveris/library-common/messages/common'
import { createBem } from '@leveris/library-utils/bem'
import { isDefined, isEmptyString } from '@leveris/library-utils/common'
import { bindFunction } from '@leveris/library-utils/errors'
import { generateFieldsFromAttributes } from '@leveris/library-document/utils'

import {
  LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES,
  LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES,
  LIB_DOC_UPLOAD_DOC_ATTRIBUTE_PROPERTIES,
} from '../constants'
import { uploadFiles } from '../actions'
import { documentTypePropType } from '../propTypes'
import messages from './messages'
import {
  validateFileNameUnique,
  validateFileSizes,
} from './validators'
import { convertBytesToMegabytes } from './utils'

const FORM_NAME = 'LIB_FILE_TYPES_UPLOADER_FORM'
const BLOCK_NAME = 'lib-file-types-uploader-form'
const bem = createBem(BLOCK_NAME)
const FILE_FIELD_NAME_PREFIX = 'dmsDocTypeFile_'
const ATTRIBUTE_FIELD_NAME_PREFIX = 'dmsDocTypeAttribute_'

/**
 * File types uploader component
 *
 * @example
 *
 * <FileTypesUploader
 *     documentType={{
 *       id: 'bankStatement23', label: 'Bank Statement',
 *       fileTypes: [
 *         {
 *           fileTypeCode: 'FRONT',
 *           fileTypeDisplayName: 'Front files',
 *           maxSize: 400,
 *           numberOfOccurrence: 1,
 *           required: false,
 *           allowMultipleSelection: true,
 *           allowedExtensions: ['.xml','image/'],
 *         },
 *         {
 *           fileTypeCode: 'BACK',
 *           fileTypeDisplayName: 'Back files',
 *           maxSize: 5000,
 *           numberOfOccurrence: 3,
 *           required: true,
 *           allowMultipleSelection: true,
 *           allowedExtensions: [],
 *         },
 *       ]
 *     }}
 * />
 *
 */
export class FileTypesUploader extends Component {

  static propTypes = {
    title: PropTypes.node,
    description: PropTypes.node,
    documentType: documentTypePropType,
    onBackButtonClick: PropTypes.func,
    isBackButtonDisabled: PropTypes.bool,
    idUpload: PropTypes.string.isRequired,
    componentKey: PropTypes.string.isRequired,
    uploadEndpoint: PropTypes.shape({
      path: PropTypes.string,
      method: PropTypes.string,
      upload: PropTypes.bool,
    }).isRequired,
    confirmEndpoint: PropTypes.shape({
      path: PropTypes.string,
      method: PropTypes.string,
      upload: PropTypes.bool,
    }).isRequired,
    discardEndpoint: PropTypes.shape({
      path: PropTypes.string,
      method: PropTypes.string,
      upload: PropTypes.bool,
    }).isRequired,
    submitEndpoint: PropTypes.shape({
      path: PropTypes.string,
      method: PropTypes.string,
      upload: PropTypes.bool,
    }),
    initEndpoint: PropTypes.shape({
      path: PropTypes.string,
      method: PropTypes.string,
      upload: PropTypes.bool,
    }).isRequired,
    submitSuccessCallback: PropTypes.func,
    uploadSuccessCallback: PropTypes.func,
    hideAttributes: PropTypes.bool,
    notStandalone: PropTypes.bool,
    uploadFiles: PropTypes.func.isRequired,
    addFileLabel: PropTypes.node,
    requestParams: PropTypes.object,
    filesValidators: PropTypes.array,
    shouldHideFileLabels: PropTypes.bool.isRequired,
    isAllFilesRequired: PropTypes.bool.isRequired,
  }

  static defaultProps = {
    isBackButtonDisabled: false,
    title: undefined,
    description: undefined,
    documentType: undefined,
    onBackButtonClick: undefined,
    submitSuccessCallback: undefined,
    uploadSuccessCallback: undefined,
    hideAttributes: false,
    notStandalone: false,
    inputName: undefined,
    submitEndpoint: undefined,
    addFileLabel: undefined,
    requestParams: undefined,
    filesValidators: [],
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleFormSubmit = bindFunction(this.handleFormSubmit, this)
    this.validateFilesSize = bindFunction(this.validateFilesSize, this)
  }

  /**
  * Handle form submit
  *
  * @param  {Object} formValues
  * @param  {String} formName
  */
  handleFormSubmit(formValues, formName) {
    const {
      documentType = {},
      uploadEndpoint,
      confirmEndpoint,
      discardEndpoint,
      submitEndpoint,
      initEndpoint,
      idUpload,
      componentKey,
      uploadFiles,
      submitSuccessCallback,
      uploadSuccessCallback,
      requestParams,
    } = this.props

    const docTypeCode = documentType.get(LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.CODE)

    const files = Object.keys(formValues).reduce((acc, fieldName) => {
      if (fieldName.match(`^${FILE_FIELD_NAME_PREFIX}.+`)) {
        const [
          ,
          fileTypeCode,
        ] = fieldName.split(FILE_FIELD_NAME_PREFIX)

        const filesArr = formValues[fieldName]

        if (fileTypeCode && Array.isArray(filesArr)) {
          filesArr.forEach(file =>
            acc.push({
              file,
              fileType: fileTypeCode,
            })
          )
        }
        delete formValues[fieldName]
      }

      return acc
    }, [])

    const attributes = (documentType.get(LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.ATTRIBUTES) || List())
      .reduce((acc, attr) => {
        const code = attr.get(LIB_DOC_UPLOAD_DOC_ATTRIBUTE_PROPERTIES.CODE)
        const type = attr.get(LIB_DOC_UPLOAD_DOC_ATTRIBUTE_PROPERTIES.DATA_TYPE)
        const fieldName =
          `${ATTRIBUTE_FIELD_NAME_PREFIX}${attr.get(LIB_DOC_UPLOAD_DOC_ATTRIBUTE_PROPERTIES.CODE)}`

        if (!isEmptyString(formValues[fieldName]) || type === DOCUMENT_ATTRIBUTE_TYPES.BOOLEAN) {
          acc.push({
            code,
            type,
            value:
              type === DOCUMENT_ATTRIBUTE_TYPES.BOOLEAN && !isDefined(formValues[fieldName])
                ? 'true'
                : formValues[fieldName],
          })
          delete formValues[fieldName]
        }

        return acc
      }, [])

    uploadFiles(
      uploadEndpoint,
      requestParams,
      files,
      idUpload,
      docTypeCode,
      confirmEndpoint,
      discardEndpoint,
      initEndpoint,
      componentKey,
      submitEndpoint,
      {
        attributes,
        formName,
        formValues,
        submitSuccessCallback,
        uploadSuccessCallback,
      },
    )
  }

  /**
   * Function creates input name for the file type
   *
   * @param {Immutable.map} fileType
   * @returns {string}
   */
  createFileInputName(fileType) {
    return `${FILE_FIELD_NAME_PREFIX}${fileType.get(LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.CODE)}`
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      description,
      documentType,
      onBackButtonClick,
      isBackButtonDisabled,
      hideAttributes,
      notStandalone,
      addFileLabel,
      filesValidators,
      shouldHideFileLabels,
      isAllFilesRequired,
    } = this.props

    const attributes = documentType.get(LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.ATTRIBUTES, List())

    const attributesFormBlueprint = createFormBlueprint(
      {
        fields: generateFieldsFromAttributes(
          attributes.toJS() || [],
          false,
          ATTRIBUTE_FIELD_NAME_PREFIX,
        ),
      }
    )

    const Elem = notStandalone
      ? 'div'
      : Form

    const UploadElem = notStandalone
      ? ConnectedField
      : FileMultiUpload

    const formProps = !notStandalone
      ? {
        formName: FORM_NAME,
        onSubmit: this.handleFormSubmit,
        formOptions: { noResurrectOnSubmit: true },
      }
      : {}

    return (
      <Elem
        className={bem()}
        {...formProps}
      >
        {!isBackButtonDisabled && (
          <div className={bem('back-anchor')}>
            <Anchor onClick={onBackButtonClick}>
              <FormattedMessage {...messages.changeDocumentType} />
            </Anchor>
          </div>
        )}

        {description && (
          <div className={bem('description')}>
            {description}
          </div>
        )}

        {!hideAttributes &&
          <GeneratedForm
            blueprint={attributesFormBlueprint}
            subform
          />
        }

        {documentType.get(LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.FILE_TYPES, List()).map(fileType => {
          const code = fileType.get(LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.CODE)
          const label = !shouldHideFileLabels
            && fileType.get(LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.LABEL)
          const maxCount = fileType.get(LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.MAX_COUNT, 1)
          const required = isAllFilesRequired
            || fileType.get(LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.MANDATORY)
          const allowedExtensions = (
            fileType.get(LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.ALLOWED_EXTENSIONS) || []).toJS()
          const fileSizeLimit = fileType.get(LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.SIZE_LIMIT)
          const sizeLabel = Number.isInteger(fileSizeLimit)
            ? `, max ${convertBytesToMegabytes(fileSizeLimit)}MB`
            : ''
          const description = `${allowedExtensions.join(', ')}${sizeLabel}`

          return (
            <UploadElem
              key={code}
              inputComponent={FileMultiUpload}
              inputName={this.createFileInputName(fileType)}
              initialValue={[]}
              groupClassName={bem('multiupload-group')}
              label={label}
              addButtonLabel={isDefined(addFileLabel)
                ? addFileLabel
                : <FormattedMessage {...messages.addAttachment} />
              }
              secondaryLabel={maxCount > 1
                ? <FormattedMessage
                  {...messages.maxFiles}
                  values={{
                    count: maxCount,
                  }}
                />
                : ''
              }
              modifiers={WIDTH_MODIFIER.FULL}
              accept={allowedExtensions}
              description={description}
              maxFiles={maxCount}
              multiple={
                isDefined(fileType.allowMultipleSelection) && fileType.allowMultipleSelection
              }
              addButtonOption={BUTTON_OPTIONS.SECONDARY}
              formOptions={{
                validationOptions: {
                  required,
                  requiredMessage: messages.pleaseAddAllRequiredAttachments,
                },
                validators: [
                  validateFileNameUnique,
                  validateFileSizes(fileSizeLimit),
                  ...filesValidators,
                ],
              }}
              fileNameMaxChars={fileType.fileNameMaxChars}
            />
          )
        }).toJS()}

        {!notStandalone && (
          <Fragment>
            <FormMessage
              formStatus
            />

            <Button
              type="submit"
              className={bem('submit-button')}
              enableOnFormDirty
              formStatus
            >
              <FormattedMessage {...commonMessages.submit} />
            </Button>
          </Fragment>
        )}
      </Elem>
    )
  }
}

const mapDispatchToProps = {
  uploadFiles,
}

export default connect(
  undefined,
  mapDispatchToProps,
  null,
  {
    forwardRef: true,
  }
)(FileTypesUploader)

