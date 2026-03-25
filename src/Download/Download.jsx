import React, { Component } from 'react'
import { Map } from 'immutable'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import { composeClassName } from '@leveris/library-utils/components'
import { isFunction } from '@leveris/library-utils/common'
import Anchor from '@leveris/library-anchor'

import {
  registerDownloadToken,
  removeDownloadToken,
} from './actions'
import { REDUCER_NAME } from './reducer'
import { LIB_DOWNLOAD_PROPS } from './constants'
import { createCombinedId, createDownloadUrl } from './utils'

const BLOCK_NAME = 'download'

/**
 * Component providing file download capabilities
 */
export class Download extends Component {

  static MODIFIERS = Anchor.MODIFIERS

  static propTypes = {
    downloadToken: PropTypes.string,
    combinedId: PropTypes.string,
    registerDownloadToken: PropTypes.func,
    removeDownloadToken: PropTypes.func,
    downloadURL: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.func,
    ]),
    prolongedToken: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.bool,
    ]),
    modifiers: PropTypes.oneOfType([
      PropTypes.array,
      PropTypes.string,
    ]),
    skipTokenRegistration: PropTypes.bool,
  }

  static defaultProps = {
    downloadToken: '',
    combinedId: '',
    registerDownloadToken: () => {},
    removeDownloadToken: () => {},
    downloadURL: '',
    prolongedToken: false,
    modifiers: undefined,
    skipTokenRegistration: false,
  }

  /**
   * Register download token
   */
  componentDidMount() {
    const {
      downloadToken,
      combinedId,
      registerDownloadToken,
      skipTokenRegistration,
    } = this.props

    if (!skipTokenRegistration) {
      registerDownloadToken(combinedId, downloadToken)
    }
  }

  /**
   * Unregister download token
   */
  componentWillUnmount() {
    const {
      combinedId,
      removeDownloadToken,
      skipTokenRegistration,
    } = this.props

    if (!skipTokenRegistration) {
      removeDownloadToken(combinedId)
    }
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      className,
      children,
      downloadToken,
      prolongedToken,
      downloadURL,
      combinedId,
      modifiers,
    } = this.props

    const classes = composeClassName(
      BLOCK_NAME,
      className
    )
    let href = ''

    if (isFunction(downloadURL)) {
      href = downloadURL(combinedId)
    } else {
      href = `${downloadURL}/${prolongedToken || downloadToken}`
    }

    return (
      <Anchor
        href={href}
        className={classes}
        modifiers={modifiers}
      >
        {children}
      </Anchor>
    )
  }
}

export default connect((state, ownProps) => {
  const {
    [LIB_DOWNLOAD_PROPS.DOCUMENT_ID]: documentId,
    [LIB_DOWNLOAD_PROPS.FILE_ID]: fileId,
    skipTokenRegistration,
  } = ownProps

  const download = state.library[REDUCER_NAME] || Map()

  const combinedId = createCombinedId(documentId, fileId)
  const prolongedToken = download
    .getIn(['tokens', combinedId, 'downloadToken'], false)

  return {
    combinedId,
    prolongedToken,
    skipTokenRegistration,
    downloadURL: ownProps.downloadURL
      ? ownProps.downloadURL
      : createDownloadUrl(state),
  }
}, {
  registerDownloadToken,
  removeDownloadToken,
})(Download)
