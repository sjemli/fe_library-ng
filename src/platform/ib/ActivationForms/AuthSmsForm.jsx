import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'

import Form from '@leveris/library-form'
import Input from '@leveris/library-input'
import Button from '@leveris/library-button'
import FormMessage from '@leveris/library-form-message'

import messages from './messages'
import commonMessages from '@leveris/library-common/messages/common'
import { AUTH_INPUT_NAMES } from '@leveris/library-common/constants/authentication'

import AuthSmsFormResend from './AuthSmsFormResend'
import './AuthSmsForm.scss'

const FORM_NAME = 'sms'
const BASE_CLASSNAME = 'ldb-auth-sms-form'

/**
 * SMS auth form
 */
export class AuthSmsForm extends Component {

  static propTypes = {
    onSubmit: PropTypes.func.isRequired,
    onResend: PropTypes.func.isRequired,
    authParams: PropTypes.object,
  };

  static defaultProps = {
    authParams: {},
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleSubmit = this.handleSubmit.bind(this)
    this.handleResendClick = this.handleResendClick.bind(this)
  }

  /**
   * Handle submit
   * Create errorMappings
   *
   * @param  {Object} formValues
   * @param  {string} formName
   */
  handleSubmit(formValues, formName) {
    const {
      onSubmit,
    } = this.props

    const errorMappings = {
      messages,
      nameMappings: {
        'authProcessStepValues.value': AUTH_INPUT_NAMES.SMS,
      },
    }

    onSubmit(formValues, formName, errorMappings)
  }

  /**
   * Handle click on resend link
   */
  handleResendClick() {
    const {
      onResend,
    } = this.props

    onResend()
  }

  /**
   * Render form
   *
   * @return {ReactElement}
   */
  renderForm() {

    return (
      <Form
        formName={FORM_NAME}
        onSubmit={this.handleSubmit}
      >

        <div className={`${BASE_CLASSNAME}__login-steps`}>
          <Input
            inputName={AUTH_INPUT_NAMES.SMS}
            label={<FormattedMessage {...messages.smsInputLabel} />}
            formOptions={{
              validationOptions: {
                required: true,
              },
            }}
            autoFocus
          />
        </div>

        <FormMessage formStatus />

        <div className={`${BASE_CLASSNAME}__footer`}>
          <Button
            type="submit"
            className={`${BASE_CLASSNAME}__button_submit`}
            submittingText={<FormattedMessage {...commonMessages.saving} />}
            enableOnFormDirty
            formStatus
          >
            <FormattedMessage {...commonMessages.confirmationButton} />
          </Button>

        </div>
      </Form>
    )
  }

  /**
   * Renders
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      authParams: {
        nextSMSAfter,
      },
    } = this.props

    const resendText = (
      <AuthSmsFormResend
        onResend={this.handleResendClick}
        nextSMSAfter={nextSMSAfter}
      />
    )

    return (
      <div className={BASE_CLASSNAME}>
        <h1 className={`${BASE_CLASSNAME}__title`}>
          <FormattedMessage
            {...messages.smsTitle}
          />
        </h1>
        <p className={`${BASE_CLASSNAME}__description`}>
          <FormattedMessage {...messages.smsDescription}
            values={{
              resendText,
            }}
          />
        </p>

        {this.renderForm()}

      </div>
    )
  }
}
export default AuthSmsForm

