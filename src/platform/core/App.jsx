import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import Pending from '@leveris/library-pending'

import { syncTime } from '@leveris/middleware-time'

import { loadRights } from '@leveris/platform-rights'

import formats from '@leveris/library-common/locale/formats'
import storage from '@leveris/library-utils/storage'
import {
  reportError,
  ERROR_CATEGORY,
  bindFunction,
} from '@leveris/library-utils/errors'
import IntlProvider from '@leveris/platform-i18n/IntlProvider'
import {
  ModulesContext,
} from '@leveris/platform-modules'
import commonPropTypes from '@leveris/library-common/PropTypes'
import { isAuthenticated } from '@leveris/platform-auth'
import { isDefined } from '@leveris/library-utils/common'

import { setContextFromStorage } from './context/actions'
import { loadEnv } from './environment/actions'
import mapStateToProps from './selectors'

/**
 * Application class
 */
class App extends Component {

  static propTypes = {
    ready: PropTypes.bool,
    setContextFromStorage: PropTypes.func.isRequired,
    loadRights: PropTypes.func.isRequired,
    rights: PropTypes.object.isRequired,
    loadEnv: PropTypes.func.isRequired,
    syncTime: PropTypes.func.isRequired,
    defaultLanguage: PropTypes.string,
    languagesLocale: PropTypes.objectOf(PropTypes.string),
    applicationComponent: commonPropTypes.component,
    errorComponent: commonPropTypes.component,
    config: PropTypes.object.isRequired,
  }

  static defaultProps = {
    ready: false,
    defaultLanguage: undefined,
    languagesLocale: undefined,
    applicationComponent: undefined,
    errorComponent: () => <span />,
  }

  static contextType = ModulesContext

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.state = {}

    this.handleRemoveError = bindFunction(this.handleRemoveError, this)
  }

  /**
   * Sets default form options on mount
   */
  componentDidMount() {
    const {
      syncTime,
      setContextFromStorage,
      loadRights,
      loadEnv,
      rights,
      config,
    } = this.props

    const queryString = window.location.search.replace(/^\?/, '')
    if (queryString !== '') {
      storage.set('queryString', queryString)
    }

    setContextFromStorage()
    syncTime()
    loadEnv()

    if (isAuthenticated() && isDefined(rights.get('loaded'))) {
      loadRights(config.session.sessionEndpoints)
    }

    this.context.loadModules()
  }

  /**
   * Catch app error
   * @param {string} error
   * @param {Object} info
   */
  componentDidCatch(error, info) {
    reportError(
      ERROR_CATEGORY.APP,
      error.message,
      error.stack,
      { info }
    )
    this.setState({ error })
  }

  /**
   * Unset error flag when user navigates out of error page
   */
  handleRemoveError() {
    this.setState({ error: undefined })
  }

  /**
   * Top Level Application
   *
   * @returns {ReactNode}
   */
  render() {
    const {
      error,
    } = this.state

    const {
      ready,
      defaultLanguage,
      languagesLocale,
      rights,
      applicationComponent: Application,
      errorComponent: ErrorComponent,
    } = this.props

    const rightsLoaded = rights.get('loaded')

    const waitForRender = !ready
      || (
        isAuthenticated()
        && isDefined(rightsLoaded)
        && rightsLoaded === false
      )

    if (waitForRender) {
      return <Pending />
    }

    const appContent = error
      ? (
        <ErrorComponent
          onLeave={this.handleRemoveError}
        />
      )
      : (
        <Application ready={ready} />
      )

    return (
      <IntlProvider
        formats={formats}
        defaultLocale={languagesLocale[defaultLanguage]}
        textComponent={'span'}
      >
        {appContent}
      </IntlProvider>
    )
  }

}

const mapDipatchToProps = {
  setContextFromStorage,
  syncTime,
  loadRights,
  loadEnv,
}

export default connect(
  mapStateToProps,
  mapDipatchToProps
)(App)
