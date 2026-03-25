import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Switch } from 'react-router-dom'

import {
  Route,
  injectRoutes,
} from '@leveris/platform-router'
import { isAuthenticated } from '@leveris/platform-auth/utils'

import Expired from '@leveris/library-expired'

import PrivateLayout from '../PrivateLayout'
import PublicLayout from '../PublicLayout'
import appPaths from '../paths'

/**
 * Main application routes switch
 */
export class SubRoutes extends Component {

  static propTypes = {
    paths: PropTypes.object.isRequired,
  }

  /**
   * Decide what layout should be used
   * @return {ReactElement}
   */
  getLayoutComponent() {
    if (isAuthenticated()) {
      return PrivateLayout
    }

    return PublicLayout
  }

  /**
   * Renders application root
   * @returns {ReactElement}
   */
  render() {
    const {
      paths,
    } = this.props

    return (
      <div>
        <Switch>
          <Route
            {...paths.expired}
            component={Expired}
          />
          <Route
            component={this.getLayoutComponent()}
          />
        </Switch>
      </div>
    )
  }
}

export default injectRoutes(appPaths.root.subroutes, SubRoutes)
