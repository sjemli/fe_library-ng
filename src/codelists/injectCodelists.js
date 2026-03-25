import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Map } from 'immutable'
import { connect } from 'react-redux'

import { getCodeLists } from './actions'
import { REDUCER_NAME } from './reducer'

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
   * @property {Array} codelists - an array of requested endpoints
   */
  class CodeListInterface extends Component {

    static propTypes = {
      codelists: ImmutablePropTypes.map,
      getCodeLists: PropTypes.func.isRequired,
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
        const codeListsToLoad = requestedCodeLists.reduce((acc, codelistPath) => {
          return codelists.has(codelistPath.path) === false
            ? acc.concat([codelistPath])
            : acc
        }, [])

        this.loadCodeLists(Object.values(codeListsToLoad))
      }
    }

    /**
     * Loads codelists
     *
     * @param {Array<Object>} endpoints - list of endpoints to load codelists from
     */
    loadCodeLists(endpoints) {
      endpoints.forEach(endpoint => this.props.getCodeLists(endpoint))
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
        />
      )
    }
  }

  return connect(state => ({
    codelists: state.library[REDUCER_NAME]['codelists'].get('lists'),
  }), {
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
