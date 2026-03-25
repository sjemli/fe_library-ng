import React, { Component, Fragment, createRef } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { Map, Iterable, List } from 'immutable'
import { injectIntl } from 'react-intl'
import ImmutablePropTypes from 'react-immutable-proptypes'

import Form, { GeneratedForm, createFormBlueprint } from '@leveris/library-form'
import Tabs from '@leveris/library-tabs'
import Button from '@leveris/library-button'
import Textarea from '@leveris/library-textarea'
import PDFViewer from '@leveris/library-pdf-viewer'
import FormattedMessage from '@leveris/library-formatted-message'
import Download, {
  createDownloadUrl,
  createCombinedId,
} from '@leveris/library-download'
import LoadStatus from '@leveris/library-load-status'
import EmptyList from '@leveris/library-ui-empty-list'
import { WIDTH_MODIFIER, MODIFIER } from '@leveris/library-common/constants/input'
import { fieldTypes } from '@leveris/library-form/constants'
import { isDefined, decorate, isUndefined } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'
import { bindFunction } from '@leveris/library-utils/errors'

import {
  getApiStateObject,
} from '@leveris/library-utils/reducer'

import commonMessages from '@leveris/library-common/messages/common'

import {
  DOCUMENT_TYPE_FIELD,
  DOCUMENT_NAMES_PREFIX,
  DOCUMENT_FILE_TYPES,
  DOCUMENT_ATTRIBUTE_TYPES,
  DOCUMENT_API_STATE_PREFIX,
  FILE_API_STATE_PREFIX,
  mimeTypesMap,
} from './constants'

import {
  REDUCER_NAME,
} from './reducer'

import {
  setInitialDocument,
  setSelectedFile,
  documentSet,
  documentGet,
  downloadFile,
  documentReset,
  setFileError,
} from './actions'

import messages from './messages'
import { initialDocumentPropType } from './propTypes'
import { generateFieldsFromAttributes } from './utils'

const BLOCK_NAME = 'lib-document'
const bem = createBem(BLOCK_NAME)

/**
 * DMS document editor component
 *
 * Component configuration
 *
 * 1. Add component reducer to application index.js
 * @example
 * import {
 *   REDUCER_NAME as LIB_DOCUMENT_REDUCER_NAME,
 *   reducer as libDocumentReducer,
 * } from '@leveris/library-document'
 *
 * start({
 *  ...
 *   libraryReducer: combineReducers({
 *     [LIB_DOCUMENT_REDUCER_NAME]: libDocumentReducer}, MainView)
 *   })
 *  ...
 * )}
 * 2a. Component usage with static endpoints
 *
 * Define component endpoints in a target module
 * @example
 * getDocument: {
 *   service: 'DMS-BO',
 *   endpoint: '/private/dms/documents/:idDocument',
 *   method: 'get'
 * },
 * setDocument: {
 *   service: 'DMS-BO',
 *   endpoint: '/private/dms/documents/:idDocument',
 *   method: 'patch'
 * }
 *
 * Use the component
 * @example
 * import moduleApiCall from '../api'
 * <Document
 *   idDocument={'5be04078b0b3ce4d907655b2'}
 *   moduleApiCall={moduleApiCall}
 *   setEndpointName="setDocument"
 *   getEndpointName="getDocument"
 * />
 *
 * 2b. Component usage with generated endpoints
 * @example
 * import endpoints from '@leveris/endpoints-mw-some-endpoints-package'
 * <Document
 *   idDocument={'5be04078b0b3ce4d907655b2'}
 *   getEndpoint={endpoints.getDocument}
 *   setEndpoint={endpoints.setDocument}
 * />
 *
 * 2c. Component usage with initial pdf document
 * @example
 * <Document
 *   idDocument={'idDocument'}
 *   initialDocument={{
 *     idDocument: 'idDocument',
 *     files: [
 *       {
 *         code: 'fileCode',
 *         fileName: 'filename',
 *         idFile: 'idFile',
 *         contentType: 'PDF',
 *         downloadToken: { token: 'token' },
 *       },
 *     ],
 *   }}
 * />
 *
 * 2d. Component usage with initial pdf document as a Blob instance
 * @example
 * <Document
 *   idDocument={'idDocument'}
 *   initialDocument={{
 *     idDocument: 'idDocument',
 *     files: [
 *       {
 *         code: 'fileCode',
 *         fileName: 'filename',
 *         idFile: 'idFile',
 *         contentType: 'PDF',
 *         blob: {
 *           size: 85409,
 *           type: 'application/octet-stream',
 *         }
 *       },
 *     ],
 *   }}
 * />
 */
export class Document extends Component {

  static propTypes = {
    idDocument: PropTypes.string.isRequired,
    initialDocument: initialDocumentPropType,
    moduleApiCall: PropTypes.func,
    getEndpointName: PropTypes.string,
    setEndpointName: PropTypes.string,
    headerText: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.element,
    ]),
    setInitialDocument: PropTypes.func.isRequired,
    setSelectedFile: PropTypes.func.isRequired,
    documentSet: PropTypes.func.isRequired,
    documentGet: PropTypes.func.isRequired,
    params: PropTypes.object,
    documentRequesting: PropTypes.bool,
    documentError: PropTypes.bool,
    documentLoaded: PropTypes.bool,
    fileRequesting: PropTypes.bool,
    fileError: PropTypes.bool,
    documentGetPayload: PropTypes.object,
    skipTokenRegistration: PropTypes.bool,
    hideDownloadButton: PropTypes.bool,
    hideAttributes: PropTypes.bool,
    getEndpoint: PropTypes.object,
    setEndpoint: PropTypes.object,
    document: ImmutablePropTypes.map,
    fetchedFiles: ImmutablePropTypes.map,
    documentReset: PropTypes.func.isRequired,
    downloadFile: PropTypes.func.isRequired,
    setFileError: PropTypes.func.isRequired,
    createDownloadUrl: PropTypes.func.isRequired,
    selectedFile: PropTypes.string,
  }

  static defaultProps = {
    headerText: <FormattedMessage {...messages.reviewDocument} />,
    initialDocument: undefined,
    moduleApiCall: undefined,
    setEndpointName: undefined,
    getEndpointName: undefined,
    params: undefined,
    documentRequesting: undefined,
    documentError: undefined,
    documentLoaded: undefined,
    fileRequesting: undefined,
    fileError: undefined,
    documentGetPayload: undefined,
    skipTokenRegistration: false,
    hideDownloadButton: false,
    hideAttributes: false,
    getEndpoint: undefined,
    setEndpoint: undefined,
    document: undefined,
    fetchedFiles: undefined,
    selectedFile: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleSelectTab = bindFunction(this.handleSelectTab, this)
    this.createFileRelativeUrl = bindFunction(this.createFileRelativeUrl, this)
    this.handleFormSubmit = bindFunction(this.handleFormSubmit, this)

    this.previewInnerRef = createRef()
  }

  /**
   * Component mount handler
   */
  componentDidMount() {
    const {
      initialDocument,
      setInitialDocument,
      documentGet,
      moduleApiCall,
      getEndpointName: endpointName,
      idDocument,
      params,
      documentGetPayload,
      getEndpoint: endpoint,
      skipTokenRegistration,
    } = this.props

    const callConfig = {
      moduleApiCall,
      endpoint,
      endpointName,
    }

    if (isDefined(initialDocument)) {
      setInitialDocument(initialDocument, skipTokenRegistration)
    } else {
      documentGet(
        callConfig,
        idDocument,
        params,
        documentGetPayload
      )
    }
  }

  /**
   * Component unmount handler
   */
  componentWillUnmount() {
    const {
      skipTokenRegistration,
      documentReset,
      document,
    } = this.props

    documentReset(document, skipTokenRegistration)
  }

  /**
   * Function handles tab selection
   *
   * @param {string} idTab
   * @param {Immutable.Map} file
   */
  handleSelectTab(idTab, file) {
    const {
      downloadFile,
      setSelectedFile,
      fetchedFiles,
    } = this.props

    const token = file.get('downloadToken')
    const idFile = file.get('idFile')
    const fileType = this.getFileType(file.get('contentType'))

    if (fileType === DOCUMENT_FILE_TYPES.TEXT && !fetchedFiles.has(idFile)) {
      downloadFile(idFile, token.get('token'))
    }

    setSelectedFile(idFile)
  }

  /**
   * Handle form submit
   *
   * @param {Object} formData
   * @param {string} formName
   */
  handleFormSubmit(formData, formName) {
    const {
      document,
      moduleApiCall,
      setEndpoint: endpoint,
      setEndpointName: endpointName,
      documentSet,
      params,
    } = this.props

    const attributes = Iterable.isIterable(document.get('attributes'))
      ? document.get('attributes')
      : List()

    const attributeTypeMap = attributes.reduce(
      (map, attr) => map.set(attr.get('code'), attr.get('type', attr.get('dataType'))),
      Map()
    )

    const formAttributes = Object.keys(formData)
      .filter(attr => attr !== DOCUMENT_TYPE_FIELD)
      .map(attr => {
        if (isUndefined(formData[attr]) || formData[attr] === '') {
          return undefined
        }

        return {
          type: attributeTypeMap.get(attr),
          code: attr,
          value: formData[attr],
        }
      }).filter(removeUndefined => removeUndefined)

    const callConfig = {
      moduleApiCall,
      endpoint,
      endpointName,
    }

    documentSet(
      callConfig,
      document.get('idDocument'),
      params,
      formAttributes,
      formName
    )
  }

  /**
   * Determine document type by its mime type
   *
   * @param {string} contentType
   * @return {string}
   */
  getFileType(contentType = '') {
    const type = contentType.toLowerCase().trim()
    return isDefined(mimeTypesMap[type])
      ? mimeTypesMap[type]
      : DOCUMENT_FILE_TYPES.UNKNOWN
  }

  /**
   * Function creates tabs array
   *
   * @returns {Array.<Object>}
   */
  createTabs() {
    const {
      document,
    } = this.props

    const files = Iterable.isIterable(document.get('files'))
      ? document.get('files')
      : List()

    return files
      .filter(file => Iterable.isIterable(file))
      .map((file, index) => ({
        id: `tab_${file.get('idFile')}`,
        label: file.get('code'),
        payload: file,
        default: index === 0,
      })).toJS()
  }

  /**
   * Function render document file preview
   *
   * @returns {React.Component}
   */
  renderPreview() {
    const {
      selectedFile,
      document,
      fileRequesting,
      fileError,
      setFileError,
      createDownloadUrl,
      fetchedFiles,
    } = this.props

    if (fileRequesting || fileError) {
      return (
        <LoadStatus
          loading={fileRequesting}
          error={fileError}
        />
      )
    }

    const files = Iterable.isIterable(document.get('files'))
      ? document.get('files')
      : List()

    if (!isDefined(selectedFile) || files.count() === 0) {
      return (
        <EmptyList
          message={<FormattedMessage {...messages.noFilesMessage} />}
          image={EmptyList.IMAGES.NEUTRAL_EMOJI}
        />
      )
    }

    const file = files.find(file => file.get('idFile') === selectedFile)

    if (!Iterable.isIterable(file)) {
      return
    }

    const fileType = this.getFileType(file.get('contentType'))
    const combineId = createCombinedId(document.get('idDocument'), file.get('idFile'))

    switch (fileType) {
      case DOCUMENT_FILE_TYPES.IMAGE: {
        return (
          <img
            className={bem('preview-image')}
            src={createDownloadUrl(combineId)}
            onError={bindFunction(setFileError, this, true)}
          />
        )
      }
      case DOCUMENT_FILE_TYPES.TEXT: {
        return (
          <Textarea
            value={fetchedFiles.get(selectedFile)}
            groupClassName={bem('preview-text-container')}
            inputClassName={bem('preview-text-element')}
            noValidation
            readOnly
            modifiers={[
              Textarea.WIDTH_MODIFIER.FULL,
              MODIFIER.NO_MARGIN,
            ]}
          />
        )
      }
      case DOCUMENT_FILE_TYPES.PDF: {
        return (
          <PDFViewer
            file={
              file.has('blob')
                ? file.get('blob')
                : createDownloadUrl(combineId)
            }
            containerRef={this.previewInnerRef}
            documentClassName={bem('preview-pdf-document')}
          />
        )
      }
    }

    return (
      <EmptyList
        message={<FormattedMessage {...messages.previewUnavalable} />}
        image={EmptyList.IMAGES.NEUTRAL_EMOJI}
        className={bem('preview-unsupported')}
      />
    )
  }

  /**
   * Function renders attributes form
   *
   * @returns {React.Component}
   */
  renderAttributes() {
    const {
      document,
    } = this.props

    const documentTypeOptions = [ {
      value: document.get('documentType'),
      label: document.get('documentTypeLabel'),
    } ]

    const documentTypeField = {
      inputName: DOCUMENT_TYPE_FIELD,
      type: fieldTypes.select,
      label: <FormattedMessage {...messages.documentType} />,
      groupClassName: bem('documentType'),
      options: documentTypeOptions,
      disabled: true,
      modifiers: [
        MODIFIER.NO_MARGIN,
        WIDTH_MODIFIER.M,
      ],
    }

    const attributes = Iterable.isIterable(document.get('attributes'))
      ? document.get('attributes')
      : List()

    const formFields =
      generateFieldsFromAttributes(attributes.toJS(), !document.get('editable'), '', bem)

    const formFieldValues = attributes
      .reduce((acc, attr) => {
        const fieldValue =
          attr.get('type', attr.get('dataType')) === DOCUMENT_ATTRIBUTE_TYPES.BOOLEAN
            ? `${attr.get('value', 'true')}`
            : attr.get('value')
        return acc.set(attr.get('code'), fieldValue)
      }, Map())
      .toJS()

    const formBlueprint = createFormBlueprint(
      {
        fields: [
          documentTypeField,
          ...formFields,
        ],
      },
      {},
      {
        DOCUMENT_TYPE_FIELD: document.get('documentType'),
        ...formFieldValues,
      })

    return (
      <div className={bem('params')}>
        <GeneratedForm
          blueprint={formBlueprint}
          subform
        />
      </div>
    )
  }

  /**
   * Render params and preview sections
   *
   * @returns {React.Component}
   */
  renderDocumentBody() {
    const {
      idDocument,
      document,
      fileRequesting,
      selectedFile,
      hideAttributes,
      hideDownloadButton,
    } = this.props

    const files = Iterable.isIterable(document.get('files'))
      ? document.get('files')
      : List()

    const file = files.find(file => file.get('idFile') === selectedFile)

    return (
      <Fragment>
        <div className={bem('preview')}>
          <Tabs
            name={`${DOCUMENT_NAMES_PREFIX}-tabs-${idDocument}`}
            tabs={this.createTabs()}
            onSelect={this.handleSelectTab}
            className={bem('preview-tabs')}
          />
          <div className={bem('preview-content')}>
            <div
              className={bem('preview-inner')}
              ref={this.previewInnerRef}
            >
              {this.renderPreview()}
            </div>
          </div>
          {selectedFile && Iterable.isIterable(file) && !fileRequesting && !hideDownloadButton && (
            <Download
              idDocument={idDocument}
              idFile={file.get('idFile')}
              downloadToken={file.getIn([ 'downloadToken', 'token' ])}
              skipTokenRegistration
              className={bem('preview-download')}
            >
              <FormattedMessage {...messages.download} />
            </Download>
          )}
        </div>
        {!hideAttributes && this.renderAttributes()}
      </Fragment>
    )
  }

  /**
   * Component renderer
   *
   * @returns {React.Component}
   */
  render() {
    const {
      headerText,
      documentRequesting,
      documentError,
      documentLoaded,
      idDocument,
      document,
      hideAttributes,
    } = this.props

    const documentLoading = documentRequesting || !documentLoaded
    const documentBody = documentLoading || documentError
      ? (
        <div
          className={bem('loading')}
        >
          <LoadStatus
            loading={documentLoading}
            error={documentError}
          />
        </div>
      )
      : this.renderDocumentBody()

    const documentFoooter = !documentRequesting && !documentError && (
      <div className={bem('footer')}>
        {document.get('editable') && !hideAttributes && (
          <Button
            formStatus
            option={Button.BUTTON_OPTIONS.SECONDARY}
            type="submit"
            enableOnFormDirty={true}
          >
            <FormattedMessage {...commonMessages.saveChanges} />
          </Button>
        )}
      </div>
    )

    return (
      <div className={bem()}>
        <div className={bem('header')}>
          <h3 className={bem('header-title')}>{headerText}</h3>
        </div>
        <Form
          formName={`${DOCUMENT_NAMES_PREFIX}-form-${idDocument}`}
          onSubmit={this.handleFormSubmit}
          inline
        >
          <div className={bem('body')}>
            {documentBody}
          </div>
          {documentFoooter}
        </Form>
      </div>
    )
  }
}

/**
 * State to props mapper
 *
 * @param {Immutable.Map} state
 * @returns {Object}
 */
const mapStateToProps = state => {
  const documentState = state.library[REDUCER_NAME]
  const document = documentState.get('document')
  const fetchedFiles = documentState.get('fetchedFiles')

  return {
    selectedFile: documentState.get('selectedFile'),
    document: Iterable.isIterable(document)
      ? document
      : Map(),
    fetchedFiles,
    createDownloadUrl: createDownloadUrl(state),
    ...getApiStateObject(documentState, DOCUMENT_API_STATE_PREFIX, DOCUMENT_API_STATE_PREFIX),
    ...getApiStateObject(documentState, FILE_API_STATE_PREFIX, FILE_API_STATE_PREFIX),
  }
}

const mapDispatchToProps = {
  setInitialDocument,
  setSelectedFile,
  documentGet,
  documentSet,
  downloadFile,
  documentReset,
  setFileError,
}

export default decorate(
  connect(mapStateToProps, mapDispatchToProps),
  injectIntl
)(Document)
