import React, { Component } from 'react'
import { FormattedMessage } from 'react-intl'
import PropTypes from 'prop-types'

import authEndpoints from '@leveris/endpoints-mw-auth-ib-auth-public-ib'
import sessionEndpoints from '@leveris/endpoints-mw-session-ib-session-ib'

import { decorate } from '@leveris/library-utils/common'
import {
  injectRouter,
  MatchPropType,
} from '@leveris/platform-router'
import { bindFunction } from '@leveris/library-utils/errors'
import Module from '@leveris/library-module'
import Button from '@leveris/library-button'
import { createBem } from '@leveris/library-utils/bem'

import {
  IB_LOGIN_MODULE,
  IB_MOBILE_LOGIN_PATH,
} from '../constants'

import messages from './messages'

const getClasses = createBem('ldb-ib-login-page')

/**
 * Login page component
 *
 * Wrapper over Login form adding create new account button
 */
export class LoginPage extends Component {

  static propTypes = {
    goTo: PropTypes.func.isRequired,
    match: MatchPropType.isRequired,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleCreateAccountMobileClick = bindFunction(this.handleCreateAccountMobileClick, this)
  }

  /**
   * Create account onClick handler
   * @param {boolean} isMobile
   */
  handleCreateAccountClick(isMobile) {
    const {
      goTo,
    } = this.props

    if (isMobile) {
      goTo('root.mobileActivation')
    } else {
      goTo('root.activation')
    }
  }

  /**
   * Create account with mobile device onClick handler
   */
  handleCreateAccountMobileClick() {
    const {
      goTo,
    } = this.props

    goTo('root.mobileActivation')
  }

  /**
     * Renders Login page
     * @returns {ReactElement}
     */
  render() {
    const {
      match: {
        url,
      } = {},
    } = this.props

    const isMobile = url.indexOf(IB_MOBILE_LOGIN_PATH) !== -1

    return (
      <div className={getClasses()}>

        <Module
          name={IB_LOGIN_MODULE}
          options={{
            isMobile,
            authEndpoints,
            sessionEndpoints,
          }}
        />

        <div className={getClasses('footer')}>
          <Button
            type="button"
            className={getClasses('button', 'create-account')}
            onClick={bindFunction(this.handleCreateAccountClick, this, isMobile)}
            option={Button.BUTTON_OPTIONS.SECONDARY}
            modifiers={Button.NO_HORIZONTAL_PADDING}
          >
            <FormattedMessage {...messages.createNewAccount} />
          </Button>
        </div>
      </div>
    )
  }
}

export default decorate(injectRouter)(LoginPage)
