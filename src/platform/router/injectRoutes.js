import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { withRouter } from 'react-router-dom'

import { decorate } from '@leveris/library-utils/common'

import { injectRights } from '@leveris/platform-rights'
import { injectShared } from '@leveris/platform-shared'

import { preparePaths } from './utils'
import { AS_CONFIG_ACCESS_DENIED } from './constants'

/**
 * Inject router into a component
 * @param {Object} paths
 * @param {ReactElement} WrappedComponent - component to be wrapped with router
 * @returns {ReactElement}
 */
const createRouteWrapper = (paths, WrappedComponent) => {
  /**
   * Wrapping class for rights
   */
  class RoutesWrapper extends Component {

    static propTypes = {
      match: PropTypes.object.isRequired,
      hasRights: PropTypes.func.isRequired,
      getConfig: PropTypes.func.isRequired,
      paths: PropTypes.object,
    }

    static defaultProps = {
      paths: {},
    }

    /**
     * Original wrapped component
     *
     * @type {ReactElement}
     */
    static wrappedComponent = WrappedComponent

    /**
     * Renders wrapped component
     *
     * @returns {ReactElement}
     */
    render() {
      const {
        match,
        hasRights,
        getConfig,
        paths: externalPaths,
      } = this.props

      const AccessDeniedComponent = getConfig(AS_CONFIG_ACCESS_DENIED)
      const preparedPaths = preparePaths(paths, match, hasRights, AccessDeniedComponent)

      return (
        <WrappedComponent
          {...this.props}
          paths={{ ...externalPaths, ...preparedPaths }}
        />
      )
    }
  }

  return decorate(
    injectRights,
    injectShared(),
    withRouter,
  )(RoutesWrapper)
}

/**
 * Inject router into a component
 * @param {Object} paths
 * @param {ReactElement?} WrappedComponentOpt - component to be wrapped with router
 * @returns {ReactElement|function}
 */
export default (paths, WrappedComponentOpt) => {
  if (WrappedComponentOpt) {
    return createRouteWrapper(paths, WrappedComponentOpt)
  } else {
    return WrappedComponent => createRouteWrapper(paths, WrappedComponent)
  }
}

