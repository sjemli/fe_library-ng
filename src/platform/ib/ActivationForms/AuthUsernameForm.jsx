import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'

import Input from '@leveris/library-input'
import Button from '@leveris/library-button'
import FormMessage from '@leveris/library-form-message'
import commonMessages from '@leveris/library-common/messages/common'
import { AUTH_INPUT_NAMES } from '@leveris/library-common/constants/authentication'

import Form from '@leveris/library-form'

import messages from './messages'
import './AuthUsernameForm.scss'

const FORM_NAME = 'username'
const BASE_CLASS_NAME = 'ldb-auth-username-form'

/**
 * SMS auth form
 */
export class AuthUsernameForm extends Component {

  static propTypes = {
    onSubmit: PropTypes.func.isRequired,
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

        <div className={`${BASE_CLASS_NAME}__steps-username`}>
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
          />
        </div>

        <FormMessage formStatus />

        <div className={`${BASE_CLASS_NAME}__footer`}>
          <Button
            type="submit"
            className={`${BASE_CLASS_NAME}__button_submit`}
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
    return (
      <div className={BASE_CLASS_NAME}>
        <h1 className={`${BASE_CLASS_NAME}__title`}>
          <FormattedMessage
            {...messages.usernameTitle}
          />
        </h1>

        {this.renderForm()}

      </div>
    )
  }
}

export default AuthUsernameForm
