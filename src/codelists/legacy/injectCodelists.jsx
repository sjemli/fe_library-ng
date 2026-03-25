import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { connect } from 'react-redux'
import { Map } from 'immutable'

import {
  getApiStateObject,
  generateApiStatePropTypes,
} from '@leveris/library-utils/reducer'

import { getCodeLists } from './actions'
import { REDUCER_NAME } from '../reducer'
import { AS_CODELISTS_PREFIX } from './constants'

/**
 * Creates a wrapper for codelists
 *
 * @param {Array} requestedCodeLists - an array of requested codelists
 * @param {ReactNode} WrappedComponent - component to be wrapped
 * to be shown
 *
 * @returns {ReactNode}
 */
const injectCodelists = (requestedCodeLists, WrappedComponent) => {
  /**
   * Wrapping class for rights
   *
   * @property {Array} codelists - an array of requested codelists
   */
  class CodeListInterface extends Component {

    static propTypes = {
      codelists: ImmutablePropTypes.map,
      getCodeLists: PropTypes.func.isRequired,
      ...generateApiStatePropTypes(AS_CODELISTS_PREFIX),
    }

    static defaultProps = {
      codelists: Map(),
    }

    /**
     * Check codelists when component loads
     */
    componentDidMount() {
      const {
        codelists,
      } = this.props

      if (codelists) {
        const codeListsToLoad = {}

        requestedCodeLists.forEach(codelistPath => {
          const immutablePath = codelistPath.split('.') || []

          // Check if we dont have data
          if (codelists.hasIn(immutablePath) === false) {
            codeListsToLoad[immutablePath[0]] = true
          }
        })

        this.loadCodeLists(Object.keys(codeListsToLoad))
      }
    }

    /**
     * Loads codelists
     *
     * @param {Array<string>} services - list of services to load codelists from
     */
    loadCodeLists(services) {
      services.forEach(service => this.props.getCodeLists(service))
    }

    /**
     * Renders wrapped component
     *
     * @returns {ReactNode}
     */
    render() {
      // remove unused props
      /* eslint-disable no-unused-vars */
      const {
        getCodeLists,
        ...props
      } = this.props
      /* eslint-enable no-unused-vars */
      return (
        <WrappedComponent
          {...props}
        />
      )
    }
  }

  return connect(state => {
    const codelistState = state.library[REDUCER_NAME]['legacy']
    return {
      codelists: codelistState.get('lists'),
      ...getApiStateObject(codelistState, AS_CODELISTS_PREFIX, AS_CODELISTS_PREFIX),
    }
  }, {
    getCodeLists,
  })(CodeListInterface)
}

/**
 * Creates a wrapper for sharing interface
 *
 * @param {Array} requestedCodeLists - an array of requested codelists
 * @param {ReactNode?} WrappedComponentOpt - component to be wrapped
 * to be shown
 *
 * @returns {ReactNode|function}
 */
export default (requestedCodeLists, WrappedComponentOpt) => {
  if (WrappedComponentOpt) {
    return injectCodelists(requestedCodeLists, WrappedComponentOpt)
  } else {
    return WrappedComponent => injectCodelists(requestedCodeLists, WrappedComponent)
  }
}
