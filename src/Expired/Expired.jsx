import React, { Component } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import ErrorPage from '@leveris/library-error-page'

import messages from './messages'

/**
 * Component for expired link
 */
export default class Expired extends Component {
  static propTypes = {
    onLeave: PropTypes.func,
  }

  static defaultProps = {
    onLeave: undefined,
  }

  /**
   * Render component
   *
   * @return {ReactNode}
   */
  render() {
    const {
      onLeave,
    } = this.props

    return (
      <ErrorPage
        title={<FormattedMessage {...messages.expiredTitle} />}
        description={<FormattedMessage {...messages.expired} />}
        onLeave={onLeave}
      />
    )
  }
}
