import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

const getClasses = createBem('lib-countdown-wrapper')

const MODIFIERS = {
  INLINE: 'inline',
}

/**
 * Countdown wrapper
 */
export default class CountdownWrapper extends Component {
  static MODIFIERS = MODIFIERS

  static propTypes = {
    countdownMessage: PropTypes.func.isRequired,
    interval: PropTypes.number.isRequired,
    modifiers: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
    wrapperClassName: PropTypes.string,
    messageClassName: PropTypes.string,
    contentClassName: PropTypes.string,
    periodic: PropTypes.bool,
  }

  static defaultProps = {
    periodic: true,
    modifiers: undefined,
    wrapperClassName: undefined,
    messageClassName: undefined,
    contentClassName: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.ticker = undefined

    this.state = {
      remainingSeconds: 0,
    }

    this.countdown = bindFunction(this.countdown, this)
    this.startCountdown = bindFunction(this.startCountdown, this)
    this.stopCountdown = bindFunction(this.stopCountdown, this)
    this.handleOnClick = bindFunction(this.handleOnClick, this)
  }

  /**
   * React lifecycle method
   */
  componentDidMount() {
    this.startCountdown()
  }

  /**
   * Component changed
   * @param {Object} prevProps
   */
  componentDidUpdate(prevProps) {
    const {
      interval,
    } = this.props

    const {
      interval: prevInterval,
    } = prevProps

    if (interval !== prevInterval) {
      this.startCountdown()
    }
  }

  /**
   * React lifecycle method
   */
  componentWillUnmount() {
    this.stopCountdown()
  }

  /**
   * Handle resend
   */
  handleOnClick() {
    const {
      periodic,
    } = this.props

    if (periodic) {
      this.startCountdown()
    }
  }

  /**
   * Start countdown timer
   */
  startCountdown() {
    const {
      interval,
    } = this.props

    this.setState(() => ({
      remainingSeconds: interval,
    }))

    this.stopCountdown()
    this.ticker = setInterval(
      this.countdown,
      1000
    )
  }

  /**
   * Stop countdown timer
   */
  stopCountdown() {
    clearInterval(this.ticker)
  }

  /**
   * Countdown function
   */
  countdown() {
    this.setState(prevState => ({
      remainingSeconds: --prevState.remainingSeconds,
    }))

    if (this.state.remainingSeconds === 0) {
      this.stopCountdown()
    }
  }

  /**
   * Component render method
   * @returns {ReactElement}
   */
  render() {
    const {
      children,
      countdownMessage,
      wrapperClassName,
      messageClassName,
      contentClassName,
      modifiers,
    } = this.props

    const remainingSeconds = this.state.remainingSeconds

    const counterWrapperClassName = composeClassName(
      getClasses(undefined, modifiers),
      wrapperClassName,
    )

    const counterContentClassName = composeClassName(
      getClasses('countdown-content', modifiers),
      contentClassName,
    )

    const counterMessageClassName = composeClassName(
      getClasses('countdown-message', modifiers),
      messageClassName,
    )

    return (
      <div
        className={counterWrapperClassName}
        onClick={this.handleOnClick}
      >

        {remainingSeconds <= 0 &&
          <div className={counterContentClassName}>
            {children}
          </div>
        }

        {remainingSeconds > 0 &&
          <div className={counterMessageClassName}>
            {countdownMessage(remainingSeconds)}
          </div>
        }
      </div>
    )
  }
}
