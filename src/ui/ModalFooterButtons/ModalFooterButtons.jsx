import React, { Component } from 'react'

import { composeClassName } from '@leveris/library-utils/components'

import FooterButtons from '@leveris/library-footer-buttons'

const BLOCK_NAME = 'modal-footer-buttons'

/**
 * Modal footer buttons component
 */
export class ModalFooterButtons extends Component {

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      ...props
    } = this.props

    const classes = composeClassName(
      BLOCK_NAME,
      className,
    )

    return (
      <FooterButtons
        className={classes}
        {...props}
      />
    )
  }
}

export default ModalFooterButtons
