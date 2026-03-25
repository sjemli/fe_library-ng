import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List } from 'immutable'

import Button from '@leveris/library-button'
import commonMessages from '@leveris/library-common/messages/common'
import { AUTH_INPUT_NAMES } from '@leveris/library-common/constants/authentication'
import { bindFunction } from '@leveris/library-utils/errors'
import ProgressBar from '../common/components/ProgressBar'

import messages from './messages'
import './AuthEmailForm.scss'

const BLOCK_NAME = 'ldb-auth-email-form'

/**
 * Email auth form
 */
export class AuthEmailForm extends Component {

  static propTypes = {
    onSubmit: PropTypes.func.isRequired,
    authParams: PropTypes.object,
    stepsProgress: ImmutablePropTypes.listOf({
      code: PropTypes.string,
      finished: PropTypes.boolean,
    }),
  }

  static defaultProps = {
    authParams: {},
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
      nameMappings: {
        'authProcessStepValues.value': AUTH_INPUT_NAMES.EMAIL,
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
    } = this.props

    return (
      <div className={BLOCK_NAME}>
        <h1 className={`${BLOCK_NAME}__title`}>
          <FormattedMessage
            {...messages.emailTitle}
          />
        </h1>

        <ProgressBar stepsProgress={stepsProgress} />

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
    )
  }
}
export default AuthEmailForm

