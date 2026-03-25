import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import importedComponent from 'react-imported-component'

import {
  injectRoutes,
} from '@leveris/platform-router'
import Pending from '@leveris/library-pending'
import Modals from '@leveris/library-modal/Modals'
import { isAuthenticated } from '@leveris/platform-auth'
import DateWidget from '@leveris/library-widgets-date-widget'
import Module from '@leveris/library-module'
import LibPropTypes from '@leveris/library-common/PropTypes'

import BackofficeLayout from '../BackofficeLayout'
import PublicLayout from '@leveris/platform-core/PublicLayout'
import {
  LDB_BO_TASKS,
} from '../constants/modules'
import paths from '../paths'

const Notifications = importedComponent(() => import('@leveris/library-notifications'))

/**
 * Logout container
 */
export class MainView extends Component {

  static propTypes = {
    ready: PropTypes.bool.isRequired,
    paths: PropTypes.object.isRequired,
    publicLayoutComponent: LibPropTypes.component,
    backofficeLayoutComponent: LibPropTypes.component,
  }

  static defaultProps = {
    publicLayoutComponent: PublicLayout,
    backofficeLayoutComponent: BackofficeLayout,
  }

  /**
   * Renders application root
   * @returns {ReactElement}
   */
  render() {
    const {
      ready,
      paths,
      publicLayoutComponent: PublicLayoutComp = PublicLayout,
      backofficeLayoutComponent: BackofficeLayoutComp = BackofficeLayout,
    } = this.props

    if (!ready) {
      return <Pending />
    }

    return (
      <div className={process.env.BASE_CLASS_NAME}>
        <Modals />
        <Notifications />

        {isAuthenticated()
          ? (
            <BackofficeLayoutComp
              paths={paths}
              dashboardWidgets={
                <Fragment>
                  <Module
                    name={LDB_BO_TASKS}
                    view={'taskQueuesView'}
                  />
                  <DateWidget />
                </Fragment>
              }
            />
          )
          : (
            <PublicLayoutComp
              paths={paths}
            />
          )
        }
      </div>
    )
  }
}
export default injectRoutes(paths, MainView)
