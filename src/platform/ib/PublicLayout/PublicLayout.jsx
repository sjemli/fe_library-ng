import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Switch } from 'react-router-dom'

import {
  Route,
  injectRoutes,
} from '@leveris/platform-router'

import {
  PATH_NAMES,
} from '@leveris/platform-ib/navigation'

import LoginPage from '../LoginPage'
import appPaths from '../paths'

const BLOCK_NAME = 'portal-public-container'

/**
 * Public layout layout
 */
export class PublicLayout extends Component {
  static propTypes = {
    paths: PropTypes.object.isRequired,
  }

  /**
   * Renders public layout
   * @returns {ReactElement}
   */
  render() {
    const {
      paths,
    } = this.props

    return (
      <div className={BLOCK_NAME}>
        <div className={`${BLOCK_NAME}__logo`} />
        <div className={`${BLOCK_NAME}__content`}>

          <Switch>
            <Route
              {...paths.mobileActivation}
            />
            <Route
              {...paths[PATH_NAMES.USER_ACTIVATION]}
            />
            <Route
              {...paths[PATH_NAMES.FORGOTTEN_PASSWORD_UNLOCK]}
            />
            <Route
              {...paths[PATH_NAMES.FORGOTTEN_PASSWORD]}
            />
            <Route
              {...paths.mobileLogin}
              component={LoginPage}
            />
            <Route
              {...paths.login}
              component={LoginPage}
            />
          </Switch>
        </div>
        <footer className={`${BLOCK_NAME}__footer`} />
      </div>
    )
  }
}

export default injectRoutes(appPaths.root.subroutes, PublicLayout)
