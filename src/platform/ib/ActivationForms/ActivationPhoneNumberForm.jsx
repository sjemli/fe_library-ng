import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List } from 'immutable'

import { bindFunction } from '@leveris/library-utils/errors'
import Input from '@leveris/library-input'
import Button from '@leveris/library-button'
import FormMessage from '@leveris/library-form-message'
import commonMessages from '@leveris/library-common/messages/common'
import { AUTH_INPUT_NAMES } from '@leveris/library-common/constants/authentication'

import ProgressBar from '../common/components/ProgressBar'

import Form from '@leveris/library-form'

import messages from './messages'
import './AuthEmailForm.scss'

const FORM_NAME = 'phone-number'
const BLOCK_NAME = 'ldb-activate-phone-number-form'

/**
 * Activation Phone number form
 */
export class ActivationPhoneNumberForm extends Component {

  static propTypes = {
    onSubmit: PropTypes.func.isRequired,
    stepsProgress: ImmutablePropTypes.listOf({
      code: PropTypes.string,
      finished: PropTypes.boolean,
    }),
  }

  static defaultProps = {
    stepsProgress: List(),
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleSubmit = bindFunction(this.handleSubmit, this)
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
    }

    onSubmit(formValues, formName, errorMappings)
  }

  /**
   * Form render
   *
   * @return {ReactElement}
   */
  renderForm() {

    return (
      <Form
        formName={FORM_NAME}
        onSubmit={this.handleSubmit}
      >

        <div className={`${BLOCK_NAME}__steps-phone-number`}>
          <Input
            inputName={AUTH_INPUT_NAMES.EMAIL}
            label={<FormattedMessage {...messages.phoneNumberInputLabel} />}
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

        <div className={`${BLOCK_NAME}__footer`}>
          <Button
            type="submit"
            className={`${BLOCK_NAME}__button_submit`}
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
   * Component render
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      stepsProgress,
    } = this.props

    return (
      <div className={BLOCK_NAME}>
        <h1 className={`${BLOCK_NAME}__title`}>
          <FormattedMessage
            {...messages.emailTitle}
          />
        </h1>

        <ProgressBar stepsProgress={stepsProgress} />

        {this.renderForm()}

      </div>
    )
  }
}

export default ActivationPhoneNumberForm

