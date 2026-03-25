import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'

import { isIntlMessage, isDefined } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'
import messages from '@leveris/library-common/messages/formValidation'
import {
  Alert,
  ALERT_TYPES,
} from '@leveris/library-alert'

/**
 * Form Error Message component
 *
 * @module
 */
export class FormMessage extends Component {

  static propTypes = {
    error: PropTypes.any,
    formStatusProps: PropTypes.object,
    showForFieldErrors: PropTypes.bool,
    fieldsErrorMessage: PropTypes.object,
  }

  static defaultProps = {
    error: false,
    formStatusProps: {},
    showForFieldErrors: false,
    fieldsErrorMessage: messages.fieldsValidationError,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.container = React.createRef()
  }

  /**
   * Component did update
   * @param {Object} oldProps
   */
  componentDidUpdate(oldProps) {
    // if we just got the message, scroll it into view
    if (this.props.error && !oldProps.error) {
      this.container.current.scrollIntoView(true)
    }
  }

  /**
   * Render error message
   * @param {Object} error
   * @param {number} index
   * @returns {ReactElement}
   */
  renderErrorMessage(error, index) {
    const message = error.message
    const isMessage = isIntlMessage(message)
    const key = isMessage
      ? message.id
      : message
    const values = isDefined(error.args)
      ? error.args
      : error.values

    const errorMessage = isMessage
      ? <FormattedMessage {...message} values={values} />
      : message

    if (isDefined(index)) {
      return (
        <li key={`${key}_${index}`}>
          {errorMessage}
        </li>
      )
    } else {
      return errorMessage
    }
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      formStatusProps = {},
      showForFieldErrors,
      fieldsErrorMessage,
    } = this.props

    const error = formStatusProps.error
    var errors, show = false
    var fieldsError = false

    if (showForFieldErrors) {
      const fieldsValid = formStatusProps.fieldsValid

      fieldsError = fieldsValid &&
        Object.keys(fieldsValid).find(key =>
          fieldsValid[key] === false
        )
    }

    if (error) {
      errors = Array.isArray(error) ? error : [error]
      if (fieldsError) {
        errors.push({
          key: 'fieldsError',
          message: fieldsErrorMessage,
        })
      }

      show = (!!errors.length)

    } else if (fieldsError) {
      errors = [{
        key: 'fieldsError',
        message: fieldsErrorMessage,
      }]

      show = true
    }

    const classes = composeClassName(
      'form-message',
      className,
    )

    return (
      <div className={classes} ref={this.container} >
        {show &&
          <Alert type={ALERT_TYPES.DANGER}>
            {/* if we have more that one message, render them with bullets */
              errors.length === 1
                ? this.renderErrorMessage(errors[0])
                : <ul>
                  {errors.map((error, index) => this.renderErrorMessage(error, index))}
                </ul>
            }
          </Alert>
        }
      </div>
    )
  }

}

export default FormMessage
