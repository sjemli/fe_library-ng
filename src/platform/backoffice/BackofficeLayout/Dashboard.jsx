import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'
import { connect } from 'react-redux'

import {
  navigationDropdownSetActive,
} from '@leveris/library-navigation-dropdown'

import { CardDashboard } from '@leveris/library-card'
import Page from '@leveris/library-page'
import {
  NAVIGATION_ITEMS,
  NAVIGATION_DROPDOWN_ID,
} from '../navigation/constants'

import { BASE_CLASS_NAME } from './constants'
import messages from './messages'

/**
 * Backoffice dashboard
 */
export class Dashboard extends Component {

  static propTypes = {
    navigationDropdownSetActive: PropTypes.func.isRequired,
    dashboardWidgets: PropTypes.node,
  }

  static defaultProps = {
    dashboardWidgets: undefined,
  }

  /**
   * Set navigation item
   */
  componentDidMount() {
    const {
      navigationDropdownSetActive,
    } = this.props

    navigationDropdownSetActive(NAVIGATION_DROPDOWN_ID.LEFT, NAVIGATION_ITEMS.HOME)
  }

  /**
   * Unset navigation item
   */
  componentWillUnmount() {
    const {
      navigationDropdownSetActive,
    } = this.props

    navigationDropdownSetActive(NAVIGATION_DROPDOWN_ID.LEFT, undefined)
  }

  /**
   * Renders backoffice dashboard
   * @returns {ReactNode}
   */
  render() {
    return (
      <Page
        baseClassName={BASE_CLASS_NAME}
        heading={<FormattedMessage {...messages.home} tagName="h1" />}
      >

        <CardDashboard>
          {this.props.dashboardWidgets}
        </CardDashboard>

      </Page>
    )
  }
}

export default connect(undefined, {
  navigationDropdownSetActive,
})(Dashboard)
