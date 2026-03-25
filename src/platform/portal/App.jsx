import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import Pending from '@leveris/library-pending'
import formats from '@leveris/library-common/locale/formats'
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

import { setContextFromStorage } from '@leveris/platform-core/context/actions'
import mapStateToProps from '@leveris/platform-core/selectors'

/**
 * Application class
 */
class App extends Component {

  static propTypes = {
    ready: PropTypes.bool,
    setContextFromStorage: PropTypes.func.isRequired,
    defaultLanguage: PropTypes.string,
    languagesLocale: PropTypes.objectOf(PropTypes.string),
    applicationComponent: commonPropTypes.component,
    errorComponent: commonPropTypes.component,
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
      setContextFromStorage,
    } = this.props

    setContextFromStorage()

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
      applicationComponent: Application,
      errorComponent: ErrorComponent,
    } = this.props

    if (!ready) {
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
}

export default connect(
  mapStateToProps,
  mapDipatchToProps
)(App)
