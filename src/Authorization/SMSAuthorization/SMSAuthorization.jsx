import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { injectIntl } from 'react-intl'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Map, List } from 'immutable'

import { intlShape } from '@leveris/library-common/constants/propTypes'
import { createBem } from '@leveris/library-utils/bem'
import { decorate } from '@leveris/library-utils/common'
import { bindFunction } from '@leveris/library-utils/errors'
import Input from '@leveris/library-input'
import Button from '@leveris/library-button'
import ConnectedField from '@leveris/library-connected-field'
import FormattedMessage from '@leveris/library-formatted-message'
import CountdownWrapper from '@leveris/library-countdown-wrapper'

import {
  LIB_AUTH_DETAIL_TYPE,
  LIB_AUTH_HINTS,
} from '../common/enums'

import messages from './messages'
import mapStateToProps from './selectors'

const bem = createBem('auth-sms-authorization')

/**
 * SMS Authorization modal form
 */
export class SMSAuthorization extends Component {

  static propTypes = {
    intl: intlShape.isRequired,
    hints: ImmutablePropTypes.map,
    onResend: PropTypes.func.isRequired,
    noValidation: PropTypes.bool,
    initialValue: PropTypes.string,
  }

  static defaultProps = {
    hints: Map(),
    noValidation: undefined,
    initialValue: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleResend = bindFunction(this.handleResend, this)
  }

  /**
   * Handle resend
   */
  handleResend() {
    const {
      onResend,
    } = this.props

    onResend(LIB_AUTH_DETAIL_TYPE.SMS, <FormattedMessage {...messages.newCodeSent} />)
  }

  /**
   * Renders appropriate hints
   * @param {Array<string>} hintCodes
   * @returns {string}
   */
  renderHints(hintCodes) {
    const {
      hints,
    } = this.props

    const hintProps = hints.get('properties', List())

    return hintProps.map(prop => {
      const propKey = prop.get('key')
      const propValue = prop.get('value')

      if (Array.isArray(hintCodes) && hintCodes.indexOf(propKey) === -1) {
        return false
      }

      switch (propKey) {
        case LIB_AUTH_HINTS.NEXT_SEND:
          return (
            <CountdownWrapper
              key={LIB_AUTH_HINTS.NEXT_SEND}
              interval={parseInt(propValue)}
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
                className={bem('resend-button')}
              >
                <FormattedMessage {...messages.verifyPhoneResendTitle} />
              </Button>
            </CountdownWrapper>
          )
        case LIB_AUTH_HINTS.CONTACT:
          return (
            <FormattedMessage
              key={LIB_AUTH_HINTS.CONTACT}
              {...messages.informationText}
              values={{ phone: propValue }}
            />
          )
      }
    })
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      intl: {
        formatMessage,
      },
      noValidation,
      initialValue,
    } = this.props

    return (
      <Fragment>
        <div className={bem('information')}>
          {this.renderHints([LIB_AUTH_HINTS.CONTACT])}
        </div>

        <ConnectedField
          autoFocus
          key={LIB_AUTH_DETAIL_TYPE.SMS}
          inputName={LIB_AUTH_DETAIL_TYPE.SMS}
          noValidation={noValidation}
          inputComponent={Input}
          label={<FormattedMessage {...messages.securityCode} />}
          placeholder={formatMessage(messages.inputPlaceholder)}
          groupClassName={bem('sms-code')}
          initialValue={initialValue}
          modifiers={[
            Input.WIDTH_MODIFIER.FULL,
          ]}
          formOptions={{
            validationOptions: {
              required: true,
              requiredMessage: messages.inputRequiredMessage,
            },
          }}
        />

        <div className={bem('resend-otp')}>
          {this.renderHints([LIB_AUTH_HINTS.NEXT_SEND])}
        </div>
      </Fragment>
    )
  }
}

export default decorate(
  injectIntl,
  connect(mapStateToProps)
)(SMSAuthorization)
