import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'

import { bindFunction } from '@leveris/library-utils/errors'
import { injectRouter } from '@leveris/platform-router'

import Input from '@leveris/library-input'
import Button from '@leveris/library-button'
import FormMessage from '@leveris/library-form-message'
import commonMessages from '@leveris/library-common/messages/common'
import { AUTH_INPUT_NAMES } from '@leveris/library-common/constants/authentication'
import { hasValue } from '@leveris/library-utils/inputUtils'

import Form from '@leveris/library-form'

import messages from './messages'
import './AuthUsernameForm.scss'

const FORM_NAME = 'username'
const BLOCK_NAME = 'ldb-auth-username-form'

/**
 * SMS auth form
 */
export class AuthUsernameForm extends Component {

  static propTypes = {
    goTo: PropTypes.func.isRequired,
    onSubmit: PropTypes.func.isRequired,
    authParams: PropTypes.object,
  }

  static defaultProps = {
    authParams: {},
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleSubmit = bindFunction(this.handleSubmit, this)
    this.handleCancelClick = bindFunction(this.handleCancelClick, this)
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
        'authProcessStepValues.value': AUTH_INPUT_NAMES.USERNAME,
      },
    }

    onSubmit(formValues, formName, errorMappings)
  }

  /**
   * Go back to login
   */
  handleCancelClick() {
    const {
      goTo,
    } = this.props

    goTo('login')
  }

  /**
   * Render form
   *
   * @return {ReactElement}
   */
  renderForm() {
    const queryParams = window.location.search
    const isDefinedUsername = hasValue(queryParams)
    const initialValue = isDefinedUsername
      ? queryParams.slice(queryParams.lastIndexOf('=') + 1)
      : ''

    return (
      <Form
        formName={FORM_NAME}
        onSubmit={this.handleSubmit}
      >

        <div className={`${BLOCK_NAME}__steps-username`}>
          <Input
            inputName={AUTH_INPUT_NAMES.USERNAME}
            label={<FormattedMessage {...messages.usernameInputLabel} />}
            formOptions={{
              validationOptions: {
                required: true,
              },
            }}
            autoCapitalize="none"
            autoCorrect="off"
            autoFocus
            initialValue={initialValue}
          />
        </div>

        <FormMessage formStatus />

        <div className={`${BLOCK_NAME}__footer`}>
          <Button
            type="submit"
            className={`${BLOCK_NAME}__button_submit`}
            submittingText={<FormattedMessage {...messages.sendingInstructions} />}
            enableOnFormDirty={!isDefinedUsername}
            formStatus
          >
            <FormattedMessage {...messages.sendInstructions} />
          </Button>

          <Button
            className={`${BLOCK_NAME}__button_cancel`}
            option={Button.BUTTON_OPTIONS.LINK}
            onClick={this.handleCancelClick}
          >
            <FormattedMessage {...commonMessages.cancel} />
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
    return (
      <div className={BLOCK_NAME}>
        <h1 className={`${BLOCK_NAME}__title`}>
          <FormattedMessage
            {...messages.usernameTitle}
          />
        </h1>

        <div className={`${BLOCK_NAME}__instructions`}>
          <FormattedMessage
            {...messages.forgottenPasswordMessage}
          />
        </div>

        {this.renderForm()}
      </div>
    )
  }
}

export default injectRouter(AuthUsernameForm)

