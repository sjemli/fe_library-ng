import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { Switch } from 'react-router-dom'

import authEndpoints from '@leveris/endpoints-mw-auth-bo-auth-private-bo'

import Module from '@leveris/library-module'

import Websockets from '@leveris/platform-websockets'
import {
  Route,
  injectRouter,
} from '@leveris/platform-router'
import { injectShared } from '@leveris/platform-shared'

import AccessDenied from '@leveris/library-access-denied'
import Expired from '@leveris/library-expired'
import NotFoundPage from '@leveris/library-not-found-page'
import {
  decorate,
} from '@leveris/library-utils/common'
import { APP_CONTEXT } from '@leveris/library-common/constants/shared'

import {
  LDB_BO_TASKS,
} from '../constants/modules'
import {
  createRoute,
  PATH_NAMES,
} from '../navigation'
import {
  ENDPOINTS,
} from '../constants/services'

import Breadcrumbs from '../Breadcrumbs'
import Logout from '../Logout'
import NavigationSidebar from '@leveris/library-navigation-sidebar'

import Dashboard from './Dashboard'
import {
  TASKS_ACTIVE_TASK_VIEW,
} from './constants'
import mapStateToProps from './selectors'

const BLOCK_NAME = 'backoffice-container'

/**
 * Backoffice layout
 */
export class BackofficeLayout extends Component {
  static propTypes = {
    paths: PropTypes.object.isRequired,
    useWebsocket: PropTypes.bool.isRequired,
    getConfig: PropTypes.func.isRequired,
    customBreadcrumbsMessages: PropTypes.object,
    dashboardWidgets: PropTypes.node,
  }

  static defaultProps = {
    useWebsocket: true,
    customBreadcrumbsMessages: undefined,
    dashboardWidgets: undefined,
  }

  /**
   * Renders backoffice layout
   * @returns {ReactElement}
   */
  render() {
    const {
      paths,
      customBreadcrumbsMessages,
      useWebsocket,
      dashboardWidgets,
      children,
      getConfig,
    } = this.props

    const sharedConfig = getConfig()
    const appContext = sharedConfig[APP_CONTEXT]

    return (
      <Fragment>
        {useWebsocket && (
          <Websockets endpoint={ENDPOINTS.ASYNCCOMM} />
        )}

        <Module
          name="gen_auth"
          options={{
            endpoints: authEndpoints,
            authContext: appContext,
          }}
        />

        <div className={BLOCK_NAME}>
          <NavigationSidebar
            viewModuleName={LDB_BO_TASKS}
            viewName={TASKS_ACTIVE_TASK_VIEW}
            logoLink={PATH_NAMES.DASHBOARD}
          >
            <div className={`${BLOCK_NAME}__content`}>
              <div className={`${BLOCK_NAME}__bread-crumbs`}>
                <Breadcrumbs customBreadcrumbsMessages={customBreadcrumbsMessages} />
              </div>
              <Switch>
                {createRoute(paths, PATH_NAMES.DASHBOARD, Dashboard, { dashboardWidgets })}
                {createRoute(paths, PATH_NAMES.LOGOUT, Logout)}
                {createRoute(paths, PATH_NAMES.ACCESS_DENIED, AccessDenied)}
                {createRoute(paths, PATH_NAMES.EXPIRED, Expired)}
                {createRoute(paths, PATH_NAMES.LOAN_MANAGER)}
                {createRoute(paths, PATH_NAMES.GEN_LOAN_MANAGER)}
                {createRoute(paths, PATH_NAMES.SINGLE_VIEW_OF_CUSTOMER)}
                {createRoute(paths, PATH_NAMES.ADMINISTRATION)}
                {createRoute(paths, PATH_NAMES.PAYMENTS)}
                {createRoute(paths, PATH_NAMES.PAYMENTCARD)}
                {createRoute(paths, PATH_NAMES.TASKS)}
                {createRoute(paths, PATH_NAMES.DEPOSITS)}
                {createRoute(paths, PATH_NAMES.ONBOARDING)}
                {createRoute(paths, PATH_NAMES.USER_SETTINGS)}
                {createRoute(paths, PATH_NAMES.AML)}
                {createRoute(paths, PATH_NAMES.DIRECT_DEBIT)}
                {createRoute(paths, PATH_NAMES.CARD_TOP_UP)}
                {createRoute(paths, PATH_NAMES.UNDERWRITING)}
                {createRoute(paths, PATH_NAMES.ACCOUNTING)}
                {children}
                <Route
                  component={NotFoundPage}
                />
              </Switch>
            </div>
          </NavigationSidebar>
          <footer className={`${BLOCK_NAME}__footer`} />
        </div>
      </Fragment>
    )
  }
}

export default decorate(
  connect(mapStateToProps),
  injectRouter,
  injectShared(),
)(BackofficeLayout)
