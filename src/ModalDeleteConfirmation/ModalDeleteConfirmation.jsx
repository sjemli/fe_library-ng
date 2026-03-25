import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { Map } from 'immutable'

import {
  FormattedMessage,
  messageShape,
} from '@leveris/library-formatted-message'
import Confirm from '@leveris/library-confirm'
import Button from '@leveris/library-button'
import { bindFunction } from '@leveris/library-utils/errors'
import { decorate, isIntlMessage } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import { hideModal, modalPropType } from '@leveris/library-modal'
import commonMessages from '@leveris/library-common/messages/common'

import messages from './messages'
import mapStateToProps from './selectors'

const bem = createBem('lib-modal-delete-confirmation')

/**
 * Modal delete confirmation component
 */
export class ModalDeleteConfirmation extends Component {
  static propTypes = {
    id: PropTypes.string.isRequired,
    hideModal: PropTypes.func.isRequired,
    confirmHandler: PropTypes.func,
    cancelHandler: PropTypes.func,
    className: PropTypes.string,
    children: PropTypes.node,
    titleMessage: messageShape,
    titleClassName: PropTypes.string,
    confirmMessage: messageShape,
    cancelMessage: messageShape,
    confirmationModal: modalPropType,
  }

  static defaultProps = {
    confirmHandler: () => {},
    cancelHandler: () => {},
    className: undefined,
    children: false,
    titleClassName: undefined,
    titleMessage: messages.defaultTitle,
    confirmMessage: commonMessages.delete,
    cancelMessage: commonMessages.cancel,
    confirmationModal: Map(),
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleConfirmClick = bindFunction(this.handleConfirmClick, this)
    this.handleCancelClick = bindFunction(this.handleCancelClick, this)
  }

  /**
   * Handle click on confirmation button
   */
  handleConfirmClick() {
    const {
      id,
      hideModal,
      confirmHandler,
    } = this.props

    confirmHandler()

    hideModal(id)
  }

  /**
   * Handle click on cancel button
   */
  handleCancelClick() {
    const {
      id,
      hideModal,
      cancelHandler,
    } = this.props
    cancelHandler()

    hideModal(id)
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      id,
      className,
      children,
      titleMessage,
      titleClassName,
      confirmMessage,
      cancelMessage,
      confirmationModal,
      ...props
    } = this.props

    if (confirmationModal.isEmpty()) {
      return false
    }

    const classes = composeClassName(
      bem(),
      className,
    )

    const titleClasses = composeClassName(
      bem('title'),
      titleClassName
    )

    return (
      <Confirm
        dismissButtonClass={bem('dismiss-button')}
        {...props}
        id={id}
        className={classes}
        sectionHeader={isIntlMessage(titleMessage)}
        headerText={(
          <FormattedMessage
            {...titleMessage}
            className={titleClasses}
          />
        )}
        footerButtonsProps={{
          confirmClick: this.handleConfirmClick,
          cancelClick: this.handleCancelClick,
          confirmText: <FormattedMessage {...confirmMessage} />,
          cancelText: <FormattedMessage {...cancelMessage} />,
          confirmButtonProps: {
            type: 'button',
            option: Button.BUTTON_OPTIONS.ALERT,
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

export default decorate(
  connect(mapStateToProps, mapDispatchToProps)
)(ModalDeleteConfirmation)
