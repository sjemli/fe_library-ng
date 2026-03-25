import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import { Switch } from 'react-router-dom'
import { connect } from 'react-redux'

import authEndpoints from '@leveris/endpoints-mw-auth-ib-auth-private-ib'

import {
  Route,
  injectRoutes,
  injectRouter,
} from '@leveris/platform-router'
import { injectShared } from '@leveris/platform-shared'
import Module from '@leveris/library-module'
import { APP_CONTEXT } from '@leveris/library-common/constants/shared'

import {
  decorate,
} from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import { bindFunction } from '@leveris/library-utils/errors'

import NavigationMenu, {
  navigationMenuSetItems,
} from '@leveris/library-navigation-menu'

import NotFound from '@leveris/library-not-found-page'
import Breadcrumbs from '@leveris/library-breadcrumbs'
import {
  createRoute,
  PATH_NAMES,
  NAVIGATION_DROPDOWN_ID,
} from '@leveris/platform-ib/navigation'

import NavigationDropdown, {
  NavigationResponsiveDropdown,
  NAVIGATION_DROPDOWN_POSITION,
} from '@leveris/library-navigation-dropdown'
import CurrentDate from '@leveris/library-current-date'
import Websockets from '@leveris/platform-websockets'

import breadcrumbsMessages from '../common/messages/breadcrumbs'
import Logout from '../Logout'
import Onboarding from '../Onboarding'
import SignUpAccountApplication from '../SignUpAccountApplication'
import paths from '../paths'
import endpoints from '../endpoints'
import {
  MODULE_NAME,
} from '../config'

import Dashboard from './Dashboard'
import {
  REDUCER_NAME,
} from './reducer'
import {
  IB_MESSAGES_MODULE_NAME,
} from './constants'
import {
  LEFT_DROPDOWN_ITEMS,
  NAVIGATION_MENU,
  RIGHT_DROPDOWN_ITEMS,
} from './navigation'
import {
  resetState,
  setOnboardingDone,
  getUserName,
} from './actions'

const BLOCK_NAME = 'client-private-container'
const bem = createBem(BLOCK_NAME)

/**
 * Portal private layout
 */
export class PrivateLayout extends Component {
  static propTypes = {
    goTo: PropTypes.func.isRequired,
    paths: PropTypes.object.isRequired,
    location: PropTypes.object.isRequired,
    getUserName: PropTypes.func.isRequired,
    navigationMenuSetItems: PropTypes.func.isRequired,
    resetState: PropTypes.func.isRequired,
    linkTo: PropTypes.func.isRequired,
    setOnboardingDone: PropTypes.func.isRequired,
    getConfig: PropTypes.func.isRequired,
    onboardingDone: PropTypes.bool,
    userName: PropTypes.string,
  }

  static defaultProps = {
    onboardingDone: undefined,
    userName: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleFinishApplications = bindFunction(this.handleFinishApplications, this)
  }

  /**
   * Load user name on component mount
   */
  componentDidMount() {
    const {
      getUserName,
      navigationMenuSetItems,
    } = this.props

    getUserName()

    navigationMenuSetItems(
      this.getNavigationMenus(NAVIGATION_MENU)
    )
  }

  /**
   * Reset state
   */
  componentWillUnmount() {
    this.props.resetState()
  }

  /**
   * Handle finish applications
   * redirect to dashboard
   */
  handleFinishApplications() {
    this.props.goTo('root')
  }

  /**
   * Resolves links for navigation menu
   * @param {Array} items
   * @returns {Array}
   */
  getNavigationMenus(items) {
    return items.map(item => ({
      ...item,
      url: item.link
        ? this.props.linkTo(item.link)
        : item.url,
    }))
  }

  /**
   * Renders private layout
   * @returns {ReactElement}
   */
  render() {
    const {
      paths,
      onboardingDone,
      setOnboardingDone,
      userName,
      getConfig,
    } = this.props

    const sharedConfig = getConfig()
    const appContext = sharedConfig[APP_CONTEXT]

    const navContentClassName = bem('nav-content')
    const navContentRightClasses = composeClassName(
      navContentClassName,
      `${navContentClassName}_right`
    )

    const leftDropdownMenuItems = this.getNavigationMenus(LEFT_DROPDOWN_ITEMS)
    const rightDropdownMenuItems = this.getNavigationMenus(RIGHT_DROPDOWN_ITEMS)

    return (
      <div className={bem()}>
        <Websockets
          endpoint={endpoints.ASYNCCOMM}
        />
        <Module
          name="gen_auth"
          options={{
            endpoints: authEndpoints,
            authContext: appContext,
          }}
        />

        <div className={bem('navigation', 'wrapper')}>
          <div className={bem('navigation', 'aligner')}>

            <div className={bem('navigation', 'logo')} />

            <div className={bem('navigation', 'right')}>
              <Module
                name={IB_MESSAGES_MODULE_NAME}
              />
              <div className={bem('nav')}>
                <NavigationResponsiveDropdown
                  id={NAVIGATION_DROPDOWN_ID.RESPONSIVE}
                  menuClassName={bem('navigation')}
                  menuItems={{
                    [NAVIGATION_DROPDOWN_ID.LEFT]: leftDropdownMenuItems,
                    [NAVIGATION_DROPDOWN_ID.RIGHT]: rightDropdownMenuItems,
                  }}
                  secondaryMenuHeading={userName}
                />
                <div className={navContentRightClasses}>
                  <NavigationMenu />
                  <NavigationDropdown
                    id={NAVIGATION_DROPDOWN_ID.RIGHT}
                    menuItems={rightDropdownMenuItems}
                    menuTitle={userName}
                    position={NAVIGATION_DROPDOWN_POSITION.RIGHT}
                    hiddenXs
                  >
                    <CurrentDate />
                  </NavigationDropdown>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={bem('content')} >

          {!onboardingDone &&
            <Onboarding
              paths={paths}
              setOnboardingDone={setOnboardingDone}
            />
          }

          {onboardingDone &&
            <Fragment>
              <div className={bem('bread-crumbs')}>
                <Breadcrumbs
                  customBreadcrumbsMessages={breadcrumbsMessages}
                />
              </div>

              <Switch>
                {createRoute(paths, PATH_NAMES.LOGOUT, Logout)}
                <Route
                  {...paths[PATH_NAMES.DEPOSITS]}
                />
                <Route
                  {...paths.cards}
                />
                <Route
                  {...paths.loans}
                />
                <Route
                  {...paths.inbox}
                />
                <Route
                  {...paths.applications}
                  component={SignUpAccountApplication}
                  props={{
                    executeProcessStep: this.handleFinishApplications,
                  }}
                />
                <Route
                  {...paths.settings}
                />
                <Route
                  {...paths[PATH_NAMES.CHANGE_PASSWORD]}
                />
                <Route
                  {...paths.consents}
                />
                <Route
                  {...paths.dashboard}
                  component={Dashboard}
                />
                <Route path="*" component={NotFound} />
              </Switch>
            </Fragment>
          }
        </div>

        <footer className={bem('footer')} />
      </div>)
  }
}

/**
 * Map state to props
 * @param {Object} state
 * @returns Object
 */
const mapStateToProps = state => {
  const privateLayoutStore = state[MODULE_NAME][REDUCER_NAME]

  return {
    onboardingDone: privateLayoutStore.get('onboardingDone', false),
    userName: privateLayoutStore.get('userName', ''),
  }
}

const mapDispatchToProps = {
  navigationMenuSetItems,
  resetState,
  setOnboardingDone,
  getUserName,
}

export default decorate(
  connect(mapStateToProps, mapDispatchToProps),
  injectRoutes(paths.root.subroutes),
  injectRouter,
  injectShared(),
)(PrivateLayout)
