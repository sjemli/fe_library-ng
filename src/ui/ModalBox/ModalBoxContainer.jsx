import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'

const BLOCK_NAME = 'ldb-lib-modal-box-container'
/**
 * Modal Box Container
 */
export default class ModalBoxContainer extends Component {

  static propTypes = {
    className: PropTypes.string,
    children: PropTypes.node,
  }

  static defaultProps = {
    className: undefined,
    children: false,
  }

  /**
   * renders modal box container
   * @returns {ReactElement}
   */
  render() {
    const {
      className,
      children,
    } = this.props
    const classes = composeClassName(BLOCK_NAME, className)

    return (
      <div className={classes}>
        {children}
      </div>
    )
  }
}
