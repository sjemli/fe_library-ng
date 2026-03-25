import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { withRouter } from 'react-router'
import { Map } from 'immutable'
import { parse } from 'qs'

import { getActiveLanguage } from '@leveris/platform-i18n'

import { bindFunction } from '@leveris/library-utils/errors'

import {
  goTo,
} from './actions'

import {
  linkTo,
} from './utils'

/**
 * Inject router into a component
 *
 * @param {ReactElement} WrappedComponent - component to be wrapped with router
 * @returns {ReactElement}
 */
export default WrappedComponent => {

  /**
   * Wrapping class for rights
   */
  class RouteLinksWrapper extends Component {

    static propTypes = {
      pathStructure: PropTypes.object.isRequired,
      location: PropTypes.object.isRequired,
      match: PropTypes.object.isRequired,
      goTo: PropTypes.func.isRequired,
      activeLanguage: PropTypes.string.isRequired,
      currentLocation: PropTypes.string,
      previousLocation: PropTypes.string,
    }

    static defaultProps = {
      currentLocation: '',
      previousLocation: '',
    }

    /**
     * Original wrapped component
     *
     * @type {ReactElement}
     */
    static wrappedComponent = WrappedComponent

    /**
     * Checks whether module name is provided in context
     * @constructor
     */
    constructor() {
      super(...arguments)

      this.linkTo = bindFunction(this.linkTo, this)
      this.goTo = bindFunction(this.goTo, this)
    }

    /**
     * Merge url params with router params
     * @param  {Object} params
     * @return {Object}
     */
    mergeParams(params = {}) {
      const {
        match: {
          params: routerParams = {},
        } = {},
        activeLanguage,
      } = this.props

      return { ...routerParams, activeLanguage, ...params }
    }

    /**
     * Link To
     * @param {string} path
     * @param {Object} params
     * @param {Object} queryParams
     * @return {?string}
     */
    linkTo(path, params, queryParams) {
      const {
        pathStructure,
      } = this.props

      return linkTo(
        path,
        this.mergeParams(params || {}),
        pathStructure,
        queryParams,
      )
    }

    /**
     * Go To
     * @param {string} path
     * @param {Object} params
     * @param {Object} queryParams
     */
    goTo(path, params, queryParams) {
      this.props.goTo(
        path,
        this.mergeParams(params || {}),
        queryParams,
      )
    }

    /**
     * Renders wrapped component
     *
     * @returns {ReactElement}
     */
    render() {
      /* eslint-disable no-unused-vars, react/prop-types */
      const {
        router,
        routes,
        currentLocation,
        previousLocation,
        ...props
      } = this.props
      /* eslint-enable */

      const queryParams = parse(this.props.location.search.slice(1))

      return (
        <WrappedComponent
          {...props}
          linkTo={this.linkTo}
          goTo={this.goTo}
          queryParams={queryParams}
          currentLocation={currentLocation}
          previousLocation={previousLocation}
        />
      )
    }
  }

  /**
   * Map state to props
   * @param {Object} state
   * @returns {Object}
   */
  const mapStateToProps = state => {
    const {
      router = Map(),
    } = state.root || {}

    return {
      pathStructure: router.get('paths', Map()),
      activeLanguage: getActiveLanguage(state),
      currentLocation: router.get('currentLocation', ''),
      previousLocation: router.get('previousLocation', ''),
    }
  }

  const mapDispatchToProps = {
    goTo,
  }

  return withRouter(
    connect(
      mapStateToProps,
      mapDispatchToProps,
    )(RouteLinksWrapper)
  )
}
