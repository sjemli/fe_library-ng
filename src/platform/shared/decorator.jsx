import React, { Component } from 'react'
import { Map } from 'immutable'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { connect } from 'react-redux'

import { getObjectKeyByPath } from '@leveris/library-utils/object'
import { isDefined } from '@leveris/library-utils/common'

import {
  setSharedKey,
  resetSharedKey,
} from './actions'

/**
 * Creates a wrapper for sharing interface
 *
 * @param {string} moduleName
 * @param {string|Array|function} injectPropsOrComponent - Inject props can by * for all
 * @param {function} OptionalWrappedComponent - component to be wrapped
 *
 * @returns {function}
 */
const createWrappedComponent = (moduleName, injectPropsOrComponent, OptionalWrappedComponent) => {
  const WrappedComponent = isDefined(OptionalWrappedComponent)
    ? OptionalWrappedComponent
    : Array.isArray(injectPropsOrComponent)
      ? OptionalWrappedComponent
      : injectPropsOrComponent

  const injectSharedProps = Array.isArray(injectPropsOrComponent)
    ? injectPropsOrComponent
    : undefined

  /**
   * Wrapping class for rights
   */
  class SharedInterface extends Component {

    static propTypes = {
      shared: ImmutablePropTypes.map.isRequired,
      setSharedKey: PropTypes.func.isRequired,
      resetSharedKey: PropTypes.func.isRequired,
    }

    /**
     * Checks whether module name is provided in context
     *
     * @param {Object} props - props
     * @param {Object} context - context
     */
    constructor() {
      super(...arguments)

      this.getConfig = this.getConfig.bind(this)
    }

    /**
     * Get shared props with current values
     *
     * @param {Immutable.Map} shared
     * @return {Object}
     */
    getSharedProps(shared) {
      if (isDefined(injectSharedProps)) {
        if (injectSharedProps === '*') {
          return shared.getIn(['module', moduleName], Map()).toJS()
        }
        return injectSharedProps.reduce((set, key) => {
          set[key] = this.sharedGet(shared, key)
          return set
        }, {})
      }
      return {}
    }

    /**
     * Gets shared config
     * @param {?string} path - path of the objects structure to return
     * @returns {?Object}
     */
    getConfig(path) {
      const sharedConfig = this.props.shared.get('config')

      if (!sharedConfig) {
        return null
      }

      if (!path) {
        return sharedConfig
      }

      return getObjectKeyByPath(sharedConfig, path)
    }

    /**
     * Gets shared data for current module
     *
     * @param {Immutable.Map} shared
     * @param {string} key
     *
     * @returns {*}
     */
    sharedGet(shared = Map(), key) {
      return shared.getIn([
        'modules',
        moduleName,
        key,
      ])
    }

    /**
     * Renders wrapped component
     *
     * @returns {ReactNode}
     */
    render() {
      const {
        shared,
        ...props
      } = this.props

      return (
        <WrappedComponent
          {...props}
          {...this.getSharedProps(shared)}
          getConfig={this.getConfig}
        />
      )
    }

  }

  return connect(state => ({
    shared: state.root.shared || Map(),
  }), {
    setSharedKey,
    resetSharedKey,
  })(SharedInterface)
}

/**
 * Inject shared interface into a component
 *
 * @param {string} moduleName
 * @param {Array<String>} injectSharedProps - a list of shared data to provide
 *  to component
 * @param {ReactNode} WrappedComponentOpt - component to be wrapped with rights
 *
 * @returns {ReactNode}
 */
export default (moduleName, injectSharedProps, WrappedComponentOpt) => {
  if (WrappedComponentOpt) {
    return createWrappedComponent(
      moduleName,
      injectSharedProps,
      WrappedComponentOpt,
    )
  } else {
    return WrappedComponent => createWrappedComponent(
      moduleName,
      injectSharedProps,
      WrappedComponent,
    )
  }
}
