import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'

import messages from './messages'

import Anchor from '@leveris/library-anchor'
import { isDefined } from '@leveris/library-utils/common'

/**
 * SMS auth form - resend link
 */
export class AuthSmsForm extends Component {

  static propTypes = {
    onResend: PropTypes.func.isRequired,
    nextSMSAfter: PropTypes.number,
  };

  static defaultProps = {
    nextSMSAfter: 30,
  };

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleResend = this.handleResend.bind(this)
    this.tick = this.tick.bind(this)

    this.state = {
      seconds: 0,
    }
    this.ticker = undefined
  }

  /**
   * Before remove component remove timer
   */
  componentWillUnmount() {
    this.uninstallTicker()
  }

  /**
   * Handle resend link click
   * Start ticker and call action
   */
  handleResend() {
    const {
      onResend,
      nextSMSAfter,
    } = this.props

    this.installTicker(nextSMSAfter)
    onResend()
  }

  /**
   * Initialize interval for count down
   *
   * @param {number} initSeconds - unix timestamp
   */
  installTicker(initSeconds) {
    if (initSeconds > 0) {
      this.setState({ seconds: initSeconds }, () => {
        this.ticker = setInterval(this.tick, 1000)
      })
    }
  }

  /**
   * Timer tick
   * decrease seconds timer
   */
  tick() {
    const seconds = this.state.seconds
    if (seconds === 0) {
      this.uninstallTicker()
    }

    this.setState({ seconds: seconds - 1 })
  }

  /**
   * Remove interval
   */
  uninstallTicker() {
    if (isDefined(this.ticker)) {
      clearInterval(this.ticker)
    }
  }

  /**
   * Rener countdown
   *
   * @return {ReactElement}
   */
  renderCountDown() {
    return (
      <FormattedMessage
        {...messages.countdownWaitText}
        values={{
          seconds: this.state.seconds,
        }}
      />
    )
  }

  /**
   * Render resend link
   *
   * @return {ReactElement}
   */
  renderLink() {
    return (
      <Anchor onClick={this.handleResend}>
        <FormattedMessage {...messages.smsDescriptionResend} />
      </Anchor>
    )
  }

  /**
   * Renders
   *
   * @returns {ReactElement}
   */
  render() {
    const resendText = this.state.seconds > 0
      ? this.renderCountDown()
      : this.renderLink()

    return resendText
  }
}
export default AuthSmsForm
