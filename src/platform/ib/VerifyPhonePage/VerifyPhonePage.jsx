import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List } from 'immutable'
import { connect } from 'react-redux'

import { bindFunction } from '@leveris/library-utils/errors'
import Button from '@leveris/library-button'
import CountdownWrapper from '@leveris/library-countdown-wrapper'

import { createBem } from '@leveris/library-utils/bem'
import Input from '@leveris/library-input'
import FormMessage from '@leveris/library-form-message'
import { setInputValidationStatus } from '@leveris/form'
import Form, { validators } from '@leveris/library-form'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'
import { AUTH_INPUT_NAMES } from '@leveris/library-common/constants/authentication'

import ProgressBar from '../common/components/ProgressBar'

import messages from './messages'

const getClasses = createBem('ldb-auth-verify-phone')
const DEFAULT_FORM_NAME = 'verifyPhonePageForm'
const VERIFY_PHONE_FORM_SMS_MAX_LENGTH = 100

/**
 * Verify phone page
 */
export class VerifyPhonePage extends Component {

  static propTypes = {
    onResend: PropTypes.func.isRequired,
    onSubmit: PropTypes.func.isRequired,
    setInputValidationStatus: PropTypes.func.isRequired,
    stepsProgress: ImmutablePropTypes.list,
    authParams: PropTypes.shape({
      nextSMSAfter: PropTypes.number,
    }),
    formName: PropTypes.string,
  }

  static defaultProps = {
    authParams: {
      nextSMSAfter: 0,
    },
    stepsProgress: List(),
    formName: DEFAULT_FORM_NAME,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleExecuteStep = bindFunction(this.handleExecuteStep, this)
    this.handleResend = bindFunction(this.handleResend, this)
  }

  /**
   * Handle resend
   */
  handleResend() {
    const {
      formName,
      onResend,
      setInputValidationStatus,
    } = this.props

    onResend(<FormattedMessage {...messages.newCodeSent} />)
    setInputValidationStatus(formName, AUTH_INPUT_NAMES.SMS, undefined)

  }

  /**
   * Prepare data for submitting
   *
   * @param {Object} formValues
   * @param {string} formName
   */
  handleExecuteStep(formValues, formName) {
    const {
      onSubmit,
    } = this.props

    const errorMappings = messages

    onSubmit(
      formValues,
      formName,
      <FormattedMessage
        {...messages.phoneVerified}
      />,
      errorMappings
    )
  }

  /**
   * Component render
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      stepsProgress,
      formName,
      authParams: {
        nextSMSAfter,
      },
    } = this.props

    return (
      <div className={getClasses()}>
        <h1 className={getClasses('title')}>
          <FormattedMessage
            {...messages.verifyPhoneTitle}
          />
        </h1>

        <ProgressBar stepsProgress={stepsProgress} />

        <Form
          formName={formName}
          onSubmit={this.handleExecuteStep}
          className={getClasses('form')}
        >

          <Input
            inputName={AUTH_INPUT_NAMES.SMS}
            formOptions={{
              validationOptions: {
                required: true,
                requiredMessage: messages.smsCodeRequiredValidationMessage,
              },
            }}
            validators={[
              validators.required(),
              validators.maxLength(VERIFY_PHONE_FORM_SMS_MAX_LENGTH),
            ]}
            validationClassName={getClasses('validation', 'sms')}
            label={<FormattedMessage {...messages.smsCodeLabel} />}
            modifiers={[WIDTH_MODIFIER.FULL]}
            inputClassName={getClasses('step', 'sms')}
            key={AUTH_INPUT_NAMES.SMS}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            autoFocus
          />

          <FormMessage
            className={getClasses('sign-up-alert')}
            formStatus
          />

          <CountdownWrapper
            interval={nextSMSAfter}
            periodic={true}
            countdownMessage={seconds => (
              <FormattedMessage
                {...messages.verifyPhoneResendLabel}
                values={{ seconds }}
              />
            )}
          >
            <Button
              modifiers={Button.BUTTON_OPTIONS.LINK}
              option={Button.BUTTON_OPTIONS.LINK}
              type="button"
              onClick={this.handleResend}
              disabled={false}
              className={getClasses('resend-button')}
            >
              <FormattedMessage {...messages.verifyPhoneResendTitle} />
            </Button>
          </CountdownWrapper>

          <div className={getClasses('footer')}>
            <Button
              formStatus
              type="submit"
              className={getClasses('button', 'submit')}
              disabled={false}
            >
              <FormattedMessage {...messages.continue} />
            </Button>

          </div>
        </Form>

      </div >
    )
  }
}
export default connect(
  undefined,
  {
    setInputValidationStatus,
  }
)(VerifyPhonePage)
