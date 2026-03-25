import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { injectIntl } from 'react-intl'

import Button from '@leveris/library-button'
import { composeClassName } from '@leveris/library-utils/components'
import { isDefined } from '@leveris/library-utils/common'
import CommonMessages from '@leveris/library-common/messages/common'

const BLOCK_NAME = 'footer-buttons'

/**
 * Buttons for confirming or canceling the changes in the bottom of an element,
 * e.g. modal dialog
 *
 * @property {string|ReactNode} orText - "or" text
 * @property {*} confirmButtonProps - props for confirm button
 * @property {string|ReactNode} confirmText - text for confirm button
 * @property {function} confirmClick - click callback for confirm button
 * @property {*} cancelButtonProps - props for cancel button
 * @property {string|ReactNode} cancelText - text for cancel button
 * @property {function} cancelClick - click callback for cancel button
 * @property {boolean} confirmDisabled - should confirm button be disabled
 * @property {string} orTextClasses - classes for "or" text between buttons
 * @property {string|ReactNode|boolean} sugmittingText - text for confirm button
 * @property {Object} formStatusProps - props for form status
 * @property {Object} confirmButtonOnTheRight - render confirm button on the right side
 *
 * @example
 * <FooterButtons
 *  confirmText={submitButtonText}
 *   submittingText={submittingText}
 *   confirmButtonProps={{
 *     option: 'primary'
 *   }}
 *   cancelText={cancelButtonText}
 *   cancelClick={onCancel}
 * />
 *
 * @module
 */
export class FooterButtons extends Component {

  static propTypes = {
    orText: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.element,
    ]),
    confirmButtonProps: PropTypes.object,
    confirmText: PropTypes.node,
    confirmClick: PropTypes.func,
    cancelButtonProps: PropTypes.object,
    cancelText: PropTypes.node,
    cancelClick: PropTypes.func,
    confirmDisabled: PropTypes.bool,
    orTextClasses: PropTypes.string,
    submittingText: PropTypes.node,
    middleContent: PropTypes.node,
    formStatusProps: PropTypes.object,
    hideCancelButton: PropTypes.bool,
    confirmButtonOnTheRight: PropTypes.bool,
  }

  static defaultProps = {
    orText: undefined,
    confirmButtonProps: {},
    confirmText: '',
    cancelButtonProps: undefined,
    cancelText: '',
    confirmDisabled: undefined,
    orTextClasses: '',
    submittingText: '',
    middleContent: '',
    formStatusProps: {},
    confirmClick: () => {},
    cancelClick: () => {},
    hideCancelButton: false,
    confirmButtonOnTheRight: false,
  }

  /**
   * The water poured in slowly
   *
   * @returns {ReactElement}
   */
  render() {
    var {
      confirmClick,
      cancelClick,
      confirmText,
      orText,
      cancelText,
      className,
      confirmButtonProps = {},
      orTextClasses,
      cancelButtonProps = {},
      confirmDisabled,
      hideCancelButton,
      submittingText,
      formStatusProps,
      middleContent,
      intl: { formatMessage },
      confirmButtonOnTheRight,
    } = this.props

    const {
      className: confirmClassName,
    } = confirmButtonProps
    const {
      className: cancelClassName,
    } = cancelButtonProps

    const classes = composeClassName(
      BLOCK_NAME,
      className
    )

    const orClasses = composeClassName(
      `${BLOCK_NAME}__or-text`,
      orTextClasses,
    )

    const confirmClasses = composeClassName(
      `${BLOCK_NAME}__confirm`,
      confirmClassName
    )

    const cancelClasses = composeClassName(
      `${BLOCK_NAME}__cancel`,
      cancelClassName
    )

    const submitting = submittingText === true
      ? formatMessage(CommonMessages.saving)
      : submittingText

    const confirmButton = (
      <Button
        onClick={confirmClick}
        disabled={confirmDisabled}
        formStatusProps={formStatusProps}
        submittingText={submitting}
        type="submit"
        {...confirmButtonProps}
        className={confirmClasses}
      >
        {confirmText || formatMessage(CommonMessages.save)}
      </Button>
    )

    const cancelButton = hideCancelButton === false && (
      <Button
        option="link"
        onClick={cancelClick}
        {...cancelButtonProps}
        className={cancelClasses}
      >
        {cancelText || formatMessage(CommonMessages.cancel)}
      </Button>
    )

    const leftButton = !confirmButtonOnTheRight
      ? confirmButton
      : cancelButton

    const rightButton = !confirmButtonOnTheRight
      ? cancelButton
      : confirmButton

    return (
      <div className={classes}>
        {leftButton}
        {isDefined(orText) &&
          <span className={orClasses}>
            {orText || formatMessage(CommonMessages.or)}
          </span>
        }
        {middleContent}
        {rightButton}
      </div>
    )
  }

}


export default injectIntl(FooterButtons)
