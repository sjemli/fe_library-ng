import React, { Component } from 'react'
import PropTypes from 'prop-types'
import {
  Document as PDFDocument,
  Page as PDFPage,
  pdfjs,
} from 'react-pdf'

import FormattedMessage from '@leveris/library-formatted-message'
import LoadStatus from '@leveris/library-load-status'
import EmptyList from '@leveris/library-ui-empty-list'
import { createBem } from '@leveris/library-utils/bem'
import { prefixedRelativeUrl } from '@leveris/library-utils/common'
import { isPlainObject } from '@leveris/library-utils/object'
import { bindFunction } from '@leveris/library-utils/errors'
import { composeClassName } from '@leveris/library-utils/components'

import {
  RENDER_MODE,
  NON_LATIN_SUPPORT,
} from './constants'
import messages from './messages'

// pdfjs web worker source path
pdfjs.GlobalWorkerOptions.workerSrc = prefixedRelativeUrl('workers/pdf.worker.js')

const BLOCK_NAME = 'lib-pdf-viewer'
const bem = createBem(BLOCK_NAME)

/**
 * PDF viewer component
 *
 * Component usage
 * @example
 *
 * 1. Component usage for files loaded from DMS
 * import { createDownloadUrl, createCombinedId } from '@leveris/library-download'
 * const combinedId = createCombinedId(idDocument, idFile)
 *
 * <PDFViewer
 *  file={createDownloadUrl(combinedId)}
 * />
 *
 * 2. Component usage when file is an instance of Blob
 *
 * <PDFViewer
 *   file={{
 *     size: 85409,
 *     type: 'application/octet-stream',
 *   }}
 * />
 */
export default class PDFViewer extends Component {

  static RENDER_MODE = RENDER_MODE

  static propTypes = {
    file: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.object,
    ]).isRequired,
    containerRef: PropTypes.object,
    loadingComp: PropTypes.node,
    errorComp: PropTypes.node,
    noDataComp: PropTypes.node,
    renderMode: PropTypes.string,
    documentClassName: PropTypes.string,
    width: PropTypes.number,
    options: PropTypes.object,
  }

  static defaultProps = {
    containerRef: undefined,
    loadingComp: <LoadStatus loading />,
    errorComp: <LoadStatus error />,
    noDataComp: (
      <EmptyList
        message={<FormattedMessage {...messages.noDataMessage} />}
        image={EmptyList.IMAGES.NEUTRAL_EMOJI}
      />
    ),
    renderMode: RENDER_MODE.SVG,
    documentClassName: undefined,
    width: undefined,
    options: {},
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.state = {
      numPages: 0,
      width: this.getContainerWidth(),
    }

    this.onLoadSuccess = bindFunction(this.onLoadSuccess, this)
  }

  /**
   * Sets document numPages to state on PDF load success
   *
   * @param {Object} document
   */
  onLoadSuccess(document) {
    this.setState({
      numPages: document.numPages,
    })
  }

  /**
   * Gets width passed as a prop or calculated from container width
   *
   * @returns {number}
   */
  getContainerWidth() {
    const {
      containerRef,
      width,
    } = this.props

    return width || (
      isPlainObject(containerRef) && containerRef.hasOwnProperty('current')
        ? containerRef.current.getBoundingClientRect().width
        : undefined
    )
  }

  /**
   * Renderer
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      file,
      loadingComp,
      errorComp,
      noDataComp,
      renderMode,
      documentClassName,
      options,
    } = this.props

    const {
      numPages,
      width,
    } = this.state

    const documentClasses = composeClassName(
      bem('document'),
      documentClassName
    )

    return (
      <PDFDocument
        file={file}
        loading={loadingComp}
        error={errorComp}
        noData={noDataComp}
        onLoadSuccess={this.onLoadSuccess}
        renderMode={renderMode}
        className={documentClasses}
        options={{ ...NON_LATIN_SUPPORT, ...options }}
      >
        {[...new Array(numPages)].map((item, index) => (
          <PDFPage
            loading={loadingComp}
            error={errorComp}
            noData={noDataComp}
            key={`page_${index + 1}`}
            pageNumber={index + 1}
            width={width}
          />
        ))}
      </PDFDocument>
    )
  }
}
