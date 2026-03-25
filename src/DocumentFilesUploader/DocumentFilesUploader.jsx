import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { Iterable, List, Map } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'

import LoadStatus from '@leveris/library-load-status'
import FormattedMessage from '@leveris/library-formatted-message'
import { getApiStateObject } from '@leveris/library-utils/reducer'
import { bindFunction } from '@leveris/library-utils/errors'
import { generateKey } from '@leveris/library-utils/math'

import { documentTypesPropType } from './propTypes'
import FileTypesUploader from './FileTypesUploader'
import DocumentTypeSelect from './DocumentTypeSelect'
import { REDUCER_NAME } from './reducer'
import messages from './messages'
import {
  DOCUMENT_UPLOAD_API_STATE_PREFIX,
  LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES,
} from './constants'
import {
  documentUploadReset,
  documentUploadInit,
} from './actions'

/**
 * Document files uploader
 * @example
 */
export class DocumentFilesUploader extends Component {
  static propTypes = {
    documentTypes: documentTypesPropType,
    fileTypesUploaderTitle: PropTypes.node,
    fileTypesUploaderDescription: PropTypes.node,
    documentTypeSelectDescription: PropTypes.node,
    documentSelectLabel: PropTypes.node,
    documentUploadReset: PropTypes.func.isRequired,
    initEndpoint: PropTypes.shape({
      path: PropTypes.string,
      method: PropTypes.string,
      upload: PropTypes.bool,
    }).isRequired,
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
    submitSuccessCallback: PropTypes.func,
    uploadSuccessCallback: PropTypes.func,
    hideAttributes: PropTypes.bool,
    notStandalone: PropTypes.bool,
    inputName: PropTypes.string,
    documentUploadInit: PropTypes.func.isRequired,
    addFileLabel: PropTypes.node,
    requestParams: PropTypes.object,
    filesValidators: PropTypes.array,
    fileUploaderState: ImmutablePropTypes.map,
    uploadRequestParams: PropTypes.object,
    shouldHideFileLabels: PropTypes.bool,
    isAllFilesRequired: PropTypes.bool,
  }

  static defaultProps = {
    documentTypes: List(),
    documentTypeSelectDescription: '',
    fileTypesUploaderDescription: '',
    fileTypesUploaderTitle: '',
    documentSelectLabel: '',
    submitSuccessCallback: undefined,
    uploadSuccessCallback: undefined,
    hideAttributes: false,
    notStandalone: false,
    inputName: undefined,
    submitEndpoint: undefined,
    addFileLabel: undefined,
    requestParams: {},
    filesValidators: [],
    fileUploaderState: undefined,
    uploadRequestParams: undefined,
    shouldHideFileLabels: false,
    isAllFilesRequired: false,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.componentKey = generateKey()
    this.state = { selectedDocumentTypeKey: null }
    this.uploaderRef = React.createRef()

    this.handleDocumentTypeSelect = bindFunction(this.handleDocumentTypeSelect, this)
    this.handleBackAnchorClick = bindFunction(this.handleBackAnchorClick, this)
    this.handleFormSubmit = bindFunction(this.handleFormSubmit, this)
  }

  /**
   * Make a call to get document types, upload size limits and idUpload
   */
  componentDidMount() {
    const {
      documentUploadInit,
      initEndpoint,
      requestParams,
    } = this.props

    documentUploadInit(initEndpoint, requestParams, this.componentKey)
  }

  /**
   * Remove component instance data from the store
   */
  componentWillUnmount() {
    this.props.documentUploadReset(this.componentKey)
  }

  /**
   * Go back to document type selection
   */
  handleBackAnchorClick() {
    this.setState({ selectedDocumentTypeKey: null })
  }

  /**
   * Choose a document type
   *
   * @param  {string} documentTypeKey
   */
  handleDocumentTypeSelect(documentTypeKey) {
    this.setState({ selectedDocumentTypeKey: documentTypeKey })
  }

  /**
   * Function initiates file uploading
   *
   * @param {Object} formValues
   * @param {String} formName
   */
  handleFormSubmit(formValues, formName) {
    this.uploaderRef.current.handleFormSubmit(formValues, formName)
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      documentSelectLabel,
      fileTypesUploaderDescription,
      documentTypeSelectDescription,
      uploadRequestParams,
      fileUploaderState,
      initEndpoint,
      uploadEndpoint,
      confirmEndpoint,
      discardEndpoint,
      submitEndpoint,
      submitSuccessCallback,
      uploadSuccessCallback,
      hideAttributes,
      notStandalone,
      inputName,
      addFileLabel,
      requestParams,
      filesValidators,
      shouldHideFileLabels,
      isAllFilesRequired,
    } = this.props

    const instanceState = fileUploaderState.get(this.componentKey)

    if (!Iterable.isIterable(instanceState)) {
      return false
    }

    const documentTypes = instanceState.get('documentTypes', List())
    const idUpload = instanceState.get('idUpload', '')
    const fileTypeLimits = instanceState.get('fileTypeLimits', Map())
    const {
      documentTypesRequesting,
      documentTypesError,
    } = getApiStateObject(
      instanceState,
      DOCUMENT_UPLOAD_API_STATE_PREFIX,
      DOCUMENT_UPLOAD_API_STATE_PREFIX
    )

    const {
      selectedDocumentTypeKey,
    } = this.state

    if (!idUpload && (documentTypesRequesting || documentTypesError)) {
      return (
        <LoadStatus
          loading={documentTypesRequesting}
          error={documentTypesError}
          errorMessage={<FormattedMessage {...messages.cannotRetrieveDocTypes} />}
          searchStatus
        />
      )
    }

    const isOnlyOneDocumentType = documentTypes.size === 1
    const documentType = isOnlyOneDocumentType
      ? documentTypes.first()
      : documentTypes.find(docType =>
        docType.get(LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.CODE) === selectedDocumentTypeKey)

    return documentType
      ? (
        <FileTypesUploader
          ref={this.uploaderRef}
          isBackButtonDisabled={isOnlyOneDocumentType}
          documentType={documentType}
          description={fileTypesUploaderDescription}
          onBackButtonClick={this.handleBackAnchorClick}
          uploadRequestParams={uploadRequestParams}
          idUpload={idUpload}
          componentKey={this.componentKey}
          initEndpoint={initEndpoint}
          uploadEndpoint={uploadEndpoint}
          confirmEndpoint={confirmEndpoint}
          discardEndpoint={discardEndpoint}
          submitEndpoint={submitEndpoint}
          fileTypeLimits={fileTypeLimits}
          submitSuccessCallback={submitSuccessCallback}
          uploadSuccessCallback={uploadSuccessCallback}
          hideAttributes={hideAttributes}
          notStandalone={notStandalone}
          inputName={inputName}
          addFileLabel={addFileLabel}
          requestParams={requestParams}
          filesValidators={filesValidators}
          shouldHideFileLabels={shouldHideFileLabels}
          isAllFilesRequired={isAllFilesRequired}
        />
      )
      : (
        <DocumentTypeSelect
          description={documentTypeSelectDescription}
          selectLabel={documentSelectLabel}
          documentTypes={documentTypes}
          onDocumentTypeSelect={this.handleDocumentTypeSelect}
        />
      )
  }
}

/**
 * State to props mapper
 *
 * @param {Object} state
 * @returns {Object}
 */
const mapStateToProps = state => {
  return {
    fileUploaderState: state.library[REDUCER_NAME] || {},
  }
}

const mapDispatchToProps = {
  documentUploadReset,
  documentUploadInit,
}

export default connect(
  mapStateToProps,
  mapDispatchToProps,
  null,
  {
    forwardRef: true,
  }
)(DocumentFilesUploader)
