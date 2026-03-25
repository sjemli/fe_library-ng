import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List } from 'immutable'

import FormattedMessage from '@leveris/library-formatted-message'
import { createBem } from '@leveris/library-utils/bem'
import Icon from '@leveris/library-icon'
import CountdownWrapper from '@leveris/library-countdown-wrapper'
import IconText from '@leveris/library-ui-icon-text'
import Anchor from '@leveris/library-anchor'
import { bindFunction } from '@leveris/library-utils/errors'

import ProgressBar from '../common/components/ProgressBar'
import messages from './messages'

const getClasses = createBem('ldb-auth-verify-email')

/**
 * Verify email page
 */
export class VerifyEmailPage extends Component {

  static propTypes = {
    onResend: PropTypes.func.isRequired,
    stepsProgress: ImmutablePropTypes.list,
    authParams: PropTypes.shape({
      nextSMSAfter: PropTypes.number,
    }),
  }

  static defaultProps = {
    stepsProgress: List(),
    authParams: {
      nextSMSAfter: 0,
    },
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

    onResend(<FormattedMessage {...messages.newMailSent} />)
  }

  /**
   * Render e-mail provider icon
   * @param {string} label
   * @param {string} icon
   * @param {string} href
   * @returns {ReactElement}
   */
  renderProvider(label, icon, href) {
    return (
      <div className={getClasses('provider')}>
        <Anchor
          href={href}
          target={'_blank'}
        >
          <IconText
            icon={icon}
            size={IconText.SIZES.M}
            modifiers={IconText.MODIFIERS.COLUMN}
          >
            {label}
          </IconText>
        </Anchor>
      </div>)
  }

  /**
   * Component render
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      stepsProgress,
      authParams: {
        nextSMSAfter,
      },
    } = this.props

    return (
      <div className={getClasses()}>
        <h1 className={getClasses('title')}>
          <FormattedMessage
            {...messages.verifyEmailTitle}
          />
        </h1>

        <ProgressBar stepsProgress={stepsProgress} />

        <FormattedMessage
          {...messages.verifyEmailMessage}
        />
        {' '}

        <CountdownWrapper
          interval={nextSMSAfter}
          periodic={true}
          modifiers={[CountdownWrapper.MODIFIERS.INLINE]}
          countdownMessage={seconds => (
            <FormattedMessage
              {...messages.verifyEmailResendLabel}
              values={{ seconds }}
            />
          )}
        >
          <Anchor
            onClick={this.handleResend}
          >
            <FormattedMessage
              {...messages.verifyEmailResendTitle}
            />
          </Anchor>
        </CountdownWrapper>

        {'.'}

        <div className={getClasses('providers')}>
          {this.renderProvider(
            <FormattedMessage {...messages.mailProviderGmail} />,
            Icon.ICONS.MAIL_PROVIDER_GMAIL,
            'http://gmail.com')
          }
          {this.renderProvider(
            <FormattedMessage {...messages.mailProviderOutlook} />,
            Icon.ICONS.MAIL_PROVIDER_OUTLOOK,
            'http://outlook.com')
          }
          {this.renderProvider(
            <FormattedMessage {...messages.mailProviderYahoo} />,
            Icon.ICONS.MAIL_PROVIDER_YAHOO,
            'http://yahoo.com')
          }
        </div>

      </div >
    )
  }
}
export default VerifyEmailPage

