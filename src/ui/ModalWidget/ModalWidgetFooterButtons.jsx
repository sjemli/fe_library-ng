import React, { Component } from 'react'

import FooterButtons from '@leveris/library-footer-buttons'

const BLOCK_NAME = 'ldb-lib-modal-widget-footer-buttons'

/**
 * Modal Widget Footer Buttons
 */
export default class ModalWidgetFooterButtons extends Component {

  /**
   * renders
   * @returns {ReactElement}
   */
  render() {
    return (
      <FooterButtons
        className={BLOCK_NAME}
        {...this.props}
      />
    )
  }
}
