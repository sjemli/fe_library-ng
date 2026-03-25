import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import Button from '@leveris/library-button'
import Pending from '@leveris/library-pending'

import messages from './messages'

const bem = createBem('lib-ui-load-status')

/**
 * Component class
 */
export default class LoadStatus extends Component {
  static propTypes = {
    loading: PropTypes.bool,
    error: PropTypes.bool,
    onRefresh: PropTypes.func,
    refreshLinkMessage: PropTypes.node,
    errorMessage: PropTypes.node,
    pageStatus: PropTypes.bool,
    searchStatus: PropTypes.bool,
    widgetStatus: PropTypes.bool,
    children: PropTypes.func,
  }

  static defaultProps = {
    loading: false,
    error: false,
    onRefresh: undefined,
    refreshLinkMessage: <FormattedMessage {...messages.pleaseTryAgain} />,
    errorMessage: undefined,
    pageStatus: false,
    searchStatus: false,
    widgetStatus: false,
    children: () => false,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleRefresh = this.handleRefresh.bind(this)
  }

  /**
   * Handle refresh
   * @param {SyntheticEvent} event
   */
  handleRefresh(event) {
    const {
      onRefresh,
    } = this.props

    event.preventDefault()

    if (onRefresh) {
      onRefresh()
    }
  }

  /**
   * Render status
   *
   * @returns {ReactElement|boolean}
   */
  renderStatus() {
    const {
      loading,
      error,
      errorMessage,
      pageStatus,
      searchStatus,
      widgetStatus,
      onRefresh,
    } = this.props

    let errorMessageContent

    if (errorMessage) {
      errorMessageContent = errorMessage
    } else {
      if (pageStatus) {
        errorMessageContent = <FormattedMessage {...messages.cannotLoadPage} />
      } else if (searchStatus) {
        errorMessageContent = <FormattedMessage {...messages.cannotSearch} />
      } else if (widgetStatus) {
        errorMessageContent = <FormattedMessage {...messages.cannotLoadWidget} />
      } else {
        errorMessageContent = <FormattedMessage {...messages.cannotLoadData} />
      }
    }

    if (error) {
      return (
        <div className={bem('error')}>
          <div className={bem('error-icon')} />
          <div className={bem('error-text')}>
            {errorMessageContent}
          </div>

          {onRefresh && this.renderRefreshLink()}
        </div>
      )
    }

    if (loading) {
      return <Pending />
    }

    return false
  }

  /**
   * Render refresh link/button
   *
   * @returns {ReactElement}
   */
  renderRefreshLink() {
    const {
      refreshLinkMessage,
      searchStatus,
    } = this.props

    if (searchStatus) {
      return (
        <Button
          onClick={this.handleRefresh}
          className={bem('refresh-button')}
        >
          {refreshLinkMessage}
        </Button>
      )

    } else {
      return (
        <Button
          option={Button.BUTTON_OPTIONS.REAL_LINK}
          onClick={this.handleRefresh}
          className={bem('refresh-link')}
        >
          {refreshLinkMessage}
        </Button>
      )
    }
  }

  /**
   * Render component
   *
   * @return {ReactElements}
   */
  render() {
    const status = this.renderStatus()

    const {
      error,
      searchStatus,
      pageStatus,
      className,
      children,
    } = this.props

    if (status) {
      const classes = composeClassName(
        bem(undefined, [
          error && 'error',
          (pageStatus || searchStatus) && 'center',
          searchStatus && 'search',
        ]),
        className,
      )

      return (
        <div className={classes}>
          {status}
        </div>
      )
    }

    return children()
  }
}

