import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Map, List } from 'immutable'

import { createBem } from '@leveris/library-utils/bem'
import { decorate } from '@leveris/library-utils/common'
import { bindFunction } from '@leveris/library-utils/errors'
import Button from '@leveris/library-button'
import FormattedMessage from '@leveris/library-formatted-message'
import CountdownWrapper from '@leveris/library-countdown-wrapper'

import {
  LIB_AUTH_DETAIL_TYPE,
  LIB_AUTH_HINTS,
} from '../common/enums'

import messages from './messages'
import mapStateToProps from './selectors'

const bem = createBem('auth-email-authorization')

/**
 * Email Authorization modal form
 */
export class EmailAuthorization extends Component {

  static propTypes = {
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

    onResend(LIB_AUTH_DETAIL_TYPE.EMAIL, <FormattedMessage {...messages.newEmailSent} />)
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
                  {...messages.verifyEmailResendLabel}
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
                <FormattedMessage {...messages.verifyEmailResendTitle} />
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
    return (
      <Fragment>
        <div className={bem('information')}>
          {this.renderHints([LIB_AUTH_HINTS.CONTACT])}
        </div>

        <div className={bem('resend-otp')}>
          {this.renderHints([LIB_AUTH_HINTS.NEXT_SEND])}
        </div>
      </Fragment>
    )
  }
}

export default decorate(
  connect(mapStateToProps)
)(EmailAuthorization)
