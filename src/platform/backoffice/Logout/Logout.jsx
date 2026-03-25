import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import sessionEndpoints from '@leveris/endpoints-mw-session-bo-session-private-bo'

import { FormattedMessage } from '@leveris/library-formatted-message'
import { logout } from '@leveris/platform-session/actions'

import commonMessages from '@leveris/library-common/messages/common'
import { NOTIFICATION_TYPES } from '@leveris/library-notifications'

/**
 * Logout container
 */
export class LogoutContainer extends Component {

  static propTypes = {
    logout: PropTypes.func.isRequired,
  }

  /**
   * Logout user
   */
  async componentDidMount() {
    const {
      logout,
    } = this.props

    logout(
      sessionEndpoints,
      {},
      {
        text: <FormattedMessage {...commonMessages.selfLogout} />,
        type: NOTIFICATION_TYPES.SUCCESS,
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

const mapDispatchToProps = {
  logout,
}

export default connect(undefined, mapDispatchToProps)(LogoutContainer)
