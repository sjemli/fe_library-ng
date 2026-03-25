import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { FormattedMessage } from 'react-intl'

import sessionEndpoints from '@leveris/endpoints-mw-session-ib-session-private-ib'
import { logout } from '@leveris/platform-session/actions'

import commonMessages from '@leveris/library-common/messages/common'
import { ALERT_TYPES } from '@leveris/library-alert'

/**
 * Logout container
 */
export class LogoutContainer extends Component {

  static propTypes = {
    logout: PropTypes.func.isRequired,
  };

  /**
   * Logout user
   */
  componentDidMount() {

    this.props.logout(
      sessionEndpoints,
      {},
      {
        text: <FormattedMessage {...commonMessages.selfLogout} />,
        type: ALERT_TYPES.SUCCESS,
      }
    )
  }

  /**
   * Renders backoffice layout
   * @returns {ReactNode}
   */
  render() {
    return (
      <div>
        <FormattedMessage {...commonMessages.loggingOut} />
      </div>
    )
  }
}

export default connect(undefined, {
  logout,
})(LogoutContainer)

