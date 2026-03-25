import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Switch } from 'react-router-dom'

/* eslint-disable-next-line max-len */
import userActivationEndpoints from '@leveris/endpoints-mw-user-activation-ib-user-activation-private-ib'

import { Route } from '@leveris/platform-router'
import { createBem } from '@leveris/library-utils/bem'

import {
  createRoute,
  PATH_NAMES,
} from '@leveris/platform-ib/navigation'

import Logout from '../Logout'

const getClasses = createBem('ib-onboarding')

/**
 * Onboarding process in private layout
 */
export class Onboarding extends Component {
  static propTypes = {
    paths: PropTypes.object.isRequired,
    setOnboardingDone: PropTypes.func.isRequired,
  }

  /**
   * Renders Onboarding private layout
   * @returns {ReactElement}
   */
  render() {
    const {
      paths,
      setOnboardingDone,
    } = this.props

    return (
      <div className={getClasses()}>
        <Switch>
          {createRoute(paths, PATH_NAMES.LOGOUT, Logout)}
          <Route
            {...paths.userActivationPrivate}
            options={{
              onboardingDoneCallback: setOnboardingDone,
              userActivationEndpoints,
            }}
          />
        </Switch>
      </div>
    )
  }
}

export default Onboarding
