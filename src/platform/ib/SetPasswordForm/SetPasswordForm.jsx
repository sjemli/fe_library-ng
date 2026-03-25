import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List } from 'immutable'

import { bindFunction } from '@leveris/library-utils/errors'
import Button from '@leveris/library-button'
import { createBem } from '@leveris/library-utils/bem'
import Form, { validators } from '@leveris/library-form'
import FormMessage from '@leveris/library-form-message'
import Password from '@leveris/library-password'

import { VALIDATE_ON } from '@leveris/form'
import { AUTH_INPUT_NAMES } from '@leveris/library-common/constants/authentication'

import ProgressBar from '../common/components/ProgressBar'
import messages from './messages'

const getClasses = createBem('ldb-auth-input-password')
const FORM_NAME = 'suSetPasswordForm'
const PASSWORD_MAX_LENGTH = 100

/**
 * Input password page
 */
export class SetPasswordForm extends Component {

  static propTypes = {
    stepsProgress: ImmutablePropTypes.list,
    onSubmit: PropTypes.func.isRequired,
    title: PropTypes.string,
    passwordPolicy: PropTypes.string,
  }

  static defaultProps = {
    stepsProgress: List(),
    title: <FormattedMessage {...messages.pageTitle} />,
    passwordPolicy: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.passwordRef = React.createRef()
    this.handleSubmit = bindFunction(this.handleSubmit, this)
  }

  /**
   * Prepare data for submitting
   *
   * @param {Object} formValues
   * @param {string} formName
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
   * Component render
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      stepsProgress,
      title,
      passwordPolicy,
    } = this.props

    return (
      <div className={getClasses()}>
        <h1 className={getClasses('title')}>
          {title}
        </h1>

        <ProgressBar stepsProgress={stepsProgress} />

        <Form
          formName={FORM_NAME}
          onSubmit={this.handleSubmit}
          className={getClasses('form')}
          formOptions={{
            fieldsValidateOn: [
              VALIDATE_ON.SUBMIT,
            ],
          }}
        >

          <Password
            inputName={'password'}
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
            label={<FormattedMessage {...messages.passwordLabel} />}
            secondaryLabel={passwordPolicy}
            key={'password'}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            autoFocus
            ref={this.passwordRef}
          />

          <FormMessage formStatus />

          <div className={getClasses('footer')}>
            <Button
              type="submit"
              className={getClasses('button_submit')}
              disabled={false}
              enableOnFormDirty
            >
              <FormattedMessage {...messages.continue} />
            </Button>
          </div>
        </Form>

      </div>
    )
  }
}
export default SetPasswordForm
