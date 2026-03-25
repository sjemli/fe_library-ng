import React, { Component } from 'react'
import PropTypes from 'prop-types'
import moment from 'moment'
import { injectIntl } from 'react-intl'

import { reportError, ERROR_CATEGORY } from '@leveris/library-utils/errors'
import { ModulesContext } from '@leveris/platform-modules'

const MAIN_VIEW = 'main'

/**
 * Container for a module. If module provides a MainView, such view is displayed
 * inside this container.
 */
export class Module extends Component {

  static propTypes = {
    options: PropTypes.object,
    name: PropTypes.string.isRequired,
    view: PropTypes.string,
    accessDenied: PropTypes.elementType,
    moduleError: PropTypes.elementType,
  }

  static defaultProps = {
    options: {},
    view: MAIN_VIEW,
    accessDenied: undefined,
    moduleError: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)
    this.state = { hasError: false }
  }

  /**
   * Component did mount
   */
  componentDidMount() {
    const {
      intl: { locale },
    } = this.props

    moment.locale(locale)
  }

  /**
   * Renders Module
   *
   * @returns {ReactElement}
   */
  render() {
    const dev = process.env.NODE_ENV === 'development'

    const {
      name,
      options,
      view,
      accessDenied: AccessDenied,
      moduleError: ModuleError,
      children,
    } = this.props

    return (
      <ModulesContext.Consumer>
        {moduleLoader => {
          if (moduleLoader.isModuleLoaded(name)) {
            const { views } = moduleLoader.getLoadedModule(name)

            const ModuleComponent = views && views[view]

            if (ModuleComponent) {
              return (
                <ModuleComponent {...options}>
                  {children}
                </ModuleComponent>
              )
            }

            reportError(ERROR_CATEGORY.MODULE_LOAD, `Module [${name}] is missing [${view}] view `)

            if (view === MAIN_VIEW) {
              return <ModuleError />
            }

            if (dev) {
              return `Module [${name}] is missing root [${view}] view ...`
            } else {
              return false
            }

          } else {
            const isModuleAvailable = moduleLoader.isModuleAvailable(name)
            if (!isModuleAvailable && AccessDenied) {
              return <AccessDenied />
            }

            if (isModuleAvailable && ModuleError) {
              return <ModuleError />
            }
          }

          return false
        }}
      </ModulesContext.Consumer>
    )
  }
}

export default injectIntl(Module)
