import React, { Component, createRef } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'

import { bindFunction } from '@leveris/library-utils/errors'

import Password from '@leveris/library-password'
import Button from '@leveris/library-button'
import FormMessage from '@leveris/library-form-message'
import commonMessages from '@leveris/library-common/messages/common'
import Form, { validators } from '@leveris/library-form'
import { AUTH_INPUT_NAMES } from '@leveris/library-common/constants/authentication'
import Pending from '@leveris/library-pending'

import messages from './messages'

const FORM_NAME = 'setNewPassword'
const BLOCK_NAME = 'ldb-set-password-form'
const PASSWORD_MAX_LENGTH = 100

/**
 * Operator activation root container
 */
export class SetPasswordForm extends Component {

  static propTypes = {
    onSubmit: PropTypes.func.isRequired,
    passwordPolicy: PropTypes.string,
    loading: PropTypes.bool,
  }

  static defaultProps = {
    passwordPolicy: undefined,
    loading: false,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleSubmit = bindFunction(this.handleSubmit, this)
    this.passwordRef = createRef()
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
        'password': AUTH_INPUT_NAMES.PASSWORD,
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
    const {
      passwordPolicy,
    } = this.props

    return (
      <Form
        formName={FORM_NAME}
        onSubmit={this.handleSubmit}
      >

        <div className={`${BLOCK_NAME}__login-steps`}>
          <Password
            inputName={AUTH_INPUT_NAMES.PASSWORD}
            label={<FormattedMessage {...messages.newPasswordLabel} />}
            secondaryLabel={passwordPolicy}
            autoFocus
            formOptions={{
              validationOptions: {
                required: true,
              },
              getValue: () => this.passwordRef.current.getValue(),
              incognito: true,
            }}
            validators={[
              validators.maxLength(PASSWORD_MAX_LENGTH),
            ]}
            autoComplete="off"
            ref={this.passwordRef}
          />
        </div>

        <FormMessage formStatus />

        <div className={`${BLOCK_NAME}__footer`}>
          <Button
            type="submit"
            className={`${BLOCK_NAME}__button_submit`}
            submittingText={<FormattedMessage {...commonMessages.saving} />}
            enableOnFormDirty
            formStatus
          >
            <FormattedMessage {...messages.setPassword} />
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
      loading,
    } = this.props

    return (
      <div className={BLOCK_NAME}>
        <h1 className={`${BLOCK_NAME}__title`}>
          <FormattedMessage
            {...messages.title}
          />
        </h1>

        {loading &&
          <Pending />
        }

        {!loading && this.renderForm()}

      </div>
    )
  }
}
export default SetPasswordForm

