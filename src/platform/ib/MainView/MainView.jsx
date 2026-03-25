import React, { Component } from 'react'
import { injectIntl } from 'react-intl'
import PropTypes from 'prop-types'
import { Switch, Redirect } from 'react-router-dom'

import {
  Route,
  injectRoutes,
  injectRouter,
} from '@leveris/platform-router'
import { decorate } from '@leveris/library-utils/common'
import { injectShared } from '@leveris/platform-shared'
import Modals from '@leveris/library-modal/Modals'
import Notifications from '@leveris/library-notifications'
import Pending from '@leveris/library-pending'

import paths from '../paths'
import { DEFAULT_LANGUAGE } from '../config'

import SubRoutes from './SubRoutes'

/**
 * Application main container
 */
export class MainView extends Component {

  static propTypes = {
    ready: PropTypes.bool.isRequired,
    paths: PropTypes.object.isRequired,
    linkTo: PropTypes.func.isRequired,
  }

  /**
   * Renders application root
   * @returns {ReactElement}
   */
  render() {
    const {
      ready,
      paths,
      linkTo,
    } = this.props

    if (!ready) {
      return <Pending />
    }

    const redirectLinkTo = linkTo('root', { activeLanguage: DEFAULT_LANGUAGE })

    return (
      <div className={process.env.BASE_CLASS_NAME}>
        <Modals />
        <Notifications />

        <Switch>
          <Route
            path={paths.root.path}
            component={SubRoutes}
          />
          <Redirect to={redirectLinkTo} />
        </Switch>
      </div>
    )
  }
}

export default decorate(
  injectIntl,
  injectRoutes(paths),
  injectRouter,
  injectShared(),
)(MainView)
