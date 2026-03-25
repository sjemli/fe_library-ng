import React, { Component } from 'react'
import { connect } from 'react-redux'
import PropTypes from 'prop-types'

import Confirm from '@leveris/library-confirm'
import {
  FormattedMessage,
  messageShape,
} from '@leveris/library-formatted-message'
import { bindFunction } from '@leveris/library-utils/errors'
import { isFunction, isIntlMessage } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import {
  hideModal,
} from '@leveris/library-modal'
import commonMessages from '@leveris/library-common/messages/common'

import messages from './messages'

const BLOCK_NAME = 'lib-modal-closing-confirmation'
const bem = createBem(BLOCK_NAME)

/**
 * Modal closing confirmation component
 */
export class ModalClosingConfirmation extends Component {

  static propTypes = {
    id: PropTypes.string.isRequired,
    confirmHandler: PropTypes.func.isRequired,
    cancelHandler: PropTypes.func,
    hideModal: PropTypes.func,
    titleMessage: messageShape,
    titleClasseName: PropTypes.string,
    confirmMessage: messageShape,
    cancelMessage: messageShape,
  }

  static defaultProps = {
    hideModal: () => {},
    cancelHandler: () => {},
    titleMessage: messages.defaultTitle,
    titleClasseName: '',
    confirmMessage: messages.defaultConfirmationButtonText,
    cancelMessage: commonMessages.cancel,
  }

  /**
   * Bind handlers
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.confirmHandler = bindFunction(this.confirmHandler, this)
    this.closeHandler = bindFunction(this.closeHandler, this)
  }

  /**
   * Confirm closing main modal handler
   */
  confirmHandler() {
    const {
      id,
      confirmHandler,
      hideModal,
    } = this.props

    if (isFunction(confirmHandler)) {
      confirmHandler()
    }

    hideModal(id)
  }

  /**
   * Close confirmation modal
   */
  closeHandler() {
    const {
      hideModal,
      cancelHandler,
      id,
    } = this.props

    cancelHandler()

    hideModal(id)
  }

  /**
   * Renderer
   *
   * @return {ReactElement}
   */
  render() {
    const {
      children,
      titleMessage,
      titleClasseName,
      className,
      confirmMessage,
      cancelMessage,
      ...props
    } = this.props

    const titleClasses = composeClassName(
      bem('title'),
      titleClasseName
    )

    const classes = composeClassName(
      bem(),
      className
    )

    return (
      <Confirm
        {...props}
        className={classes}
        sectionHeader={isIntlMessage(titleMessage)}
        headerText={(
          <FormattedMessage
            {...titleMessage}
            className={titleClasses}
          />
        )}
        footerButtonsProps={{
          confirmClick: this.confirmHandler,
          cancelClick: this.closeHandler,
          confirmText: <FormattedMessage {...confirmMessage} />,
          cancelText: <FormattedMessage {...cancelMessage} />,
          confirmButtonProps: {
            type: 'button',
          },
        }}
      >
        {children}
      </Confirm>
    )
  }
}

const mapDispatchToProps = {
  hideModal,
}

export default connect(undefined, mapDispatchToProps)(ModalClosingConfirmation)
