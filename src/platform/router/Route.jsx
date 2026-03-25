import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Route as ReactRoute } from 'react-router-dom'

import Module from '@leveris/library-module'

/**
 * AppStore router Route component
 *
 * This custom Route component is a wrapper over React Router component.
 * It adds support for using path definitions and if there is a module in definition,
 * automatically loads it. Also it avoids writing render={() => ... } on every Route.
 */
export class Route extends Component {
  static propTypes = {
    module: PropTypes.string,
    view: PropTypes.string,
    path: PropTypes.string,
    render: PropTypes.func,
    component: PropTypes.elementType,
    asyncComponent: PropTypes.elementType,
    accessDenied: PropTypes.elementType,
    moduleError: PropTypes.elementType,
    props: PropTypes.object,
    options: PropTypes.object,
  }

  static defaultProps = {
    module: '',
    path: '',
    view: undefined,
    render: undefined,
    component: undefined,
    asyncComponent: undefined,
    accessDenied: undefined,
    moduleError: undefined,
    props: undefined,
    options: {},
  }

  static displayName = 'AppstoreRoute'

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.routeModuleRender = this.routeModuleRender.bind(this)
  }

  /**
   * Route render
   * @returns {ReactElement}
   */
  routeModuleRender() {
    const {
      module,
      view,
      accessDenied,
      moduleError,
      options,
    } = this.props

    return (
      <Module
        name={module}
        view={view}
        accessDenied={accessDenied}
        moduleError={moduleError}
        options={options}
      />
    )
  }

  /**
   * Render Module route
   *
   * @return {ReactElement}
   */
  render() {
    const {
      path,
      module,
      component,
      render,
      props,
      ...rest
    } = this.props

    const routeParams = {}

    if (component) {
      if (props) {
        const RouteComponent = component
        routeParams.render = routerProps => <RouteComponent {...routerProps} {...props} />
      } else {
        routeParams.component = component
      }
    } else if (render) {
      routeParams.render = render
    } else if (module) {
      routeParams.render = this.routeModuleRender
    }

    return (
      <ReactRoute
        path={path}
        {...routeParams}
        {...rest}
      />
    )
  }
}

export default Route
