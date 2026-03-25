import React, { Component } from 'react'
import { connect } from 'react-redux'
import { Map } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'

import { bindFunction } from '@leveris/library-utils/errors'

import mapStateToProps from './selectors'
import { ENVIRONMENT_PROPS } from './constants'

/**
 * Creates simple wrapper for getting environment variables
 *
 * @param {ReactNode} WrappedComponent - component to be wrapped
 * @returns {function}
 */
const createWrappedComponent = WrappedComponent => {

  /**
   * Wrapping class for rights
   */
  class EnvironmentWrapper extends Component {

    static propTypes = {
      environment: ImmutablePropTypes.map,
    }

    static defaultProps = {
      environment: Map(),
    }

    /**
     * @constructor
     */
    constructor() {
      super(...arguments)
      this.hasFlag = bindFunction(this.hasFlag, this)
    }

    /**
     * Check if the flag defined in the environment
     *
     * @param {string} flagName
     * @returns {boolean}
     */
    hasFlag(flagName) {
      return this.props.environment
        .get(ENVIRONMENT_PROPS.FLAGS)
        .includes(flagName)
    }

    /**
     * Renders wrapped component
     *
     * @returns {ReactNode}
     */
    render() {
      return (
        <WrappedComponent
          {...this.props}
          hasFlag={this.hasFlag}
        />
      )
    }

  }

  return connect(mapStateToProps)(EnvironmentWrapper)
}

/**
 * Inject environment interface into a component
 *
 * @param {ReactNode} wrappedComponent - component to be wrapped
 *
 * @returns {ReactNode}
 */
export const injectEnv = wrappedComponent => createWrappedComponent(wrappedComponent)
