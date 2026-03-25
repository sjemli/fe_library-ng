import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import Modal from '@leveris/library-modal'
import FooterButtons from '@leveris/library-footer-buttons'

const BLOCK_NAME = 'lib-confirm'


/**
 * Confirm modal component
 */
export class Confirm extends Component {
  static SIZES = Modal.SIZES
  static HEADER_SIZES = Modal.HEADER_SIZES

  static propTypes = {
    id: PropTypes.string.isRequired,
    size: PropTypes.string,
    footerButtonsProps: PropTypes.object,
    dismissButton: PropTypes.bool,
    hideFooterButtons: PropTypes.bool,
  }

  static defaultProps = {
    size: Modal.SIZES.BIG,
    dismissButton: true,
    footerButtonsProps: {},
    hideFooterButtons: false,
  }

  /**
   * Renderer
   *
   * @return {ReactElement}
   */
  render() {
    const {
      id,
      className,
      children,
      footerButtonsProps,
      hideFooterButtons,
      ...props
    } = this.props

    const classes = composeClassName(BLOCK_NAME, className)
    const footerButtonsClasses =
      composeClassName(`${BLOCK_NAME}__buttons`, footerButtonsProps.className)

    return (
      <Modal
        {...props}
        id={id}
        className={classes}
      >
        {children}
        {hideFooterButtons === false &&
          <FooterButtons
            {...footerButtonsProps}
            className={footerButtonsClasses}
          />
        }
      </Modal>
    )
  }
}

export default Confirm
