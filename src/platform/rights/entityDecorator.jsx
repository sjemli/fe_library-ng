import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { createEntityRightsSelector } from './selectors'
import { loadEntityRights } from './actions'
import { getIdFromProps } from './utils'

const dispatchToProps = {
  loadEntityRights,
}

/**
 * Create function for checking rights
 * @param {Object} rights
 * @return {function}
 */
const getCheckEntityRights = (rights = {}) => requiredRight => {
  return rights[requiredRight] === true
}

/**
 * Creates a wrapper for rights component
 *
 * @param {Object} endpoint - endpoint object to get rights for entity
 * @param {Object} options - configuration
 * @param {ReactNode} WrappedComponent - component to be wrapped to be shown
 *
 * @see README.md
 * @returns {ReactNode}
 */
const createEntityWrappedComponent = (endpoint, options, WrappedComponent) => {

  const mapStateToProps = createEntityRightsSelector(endpoint, options)

  /**
   * Wrapping class for entity rights
   */
  class RequiredEntityRights extends Component {

    static propTypes = {
      rights: PropTypes.object,
      entityApiState: PropTypes.object,
      loadEntityRights: PropTypes.func.isRequired,
    }

    static defaultProps = {
      rights: undefined,
      entityApiState: {},
    }

    /**
     * Load right for entity
     */
    componentDidMount() {
      const {
        entityApiState,
        loadEntityRights,
      } = this.props

      if (entityApiState.loaded || entityApiState.requesting) {
        return
      }

      const id = getIdFromProps(this.props, options)
      loadEntityRights(endpoint, id, options.paramName)
    }

    /**
     * Renders wrapped component
     *
     * @returns {ReactNode}
     */
    render() {
      const {
        rights,
        entityApiState, // eslint-disable-line no-unused-vars
        ...props
      } = this.props

      const hasRights = rights
        ? getCheckEntityRights(rights)
        : () => false

      const propName = options.propName || 'hasEntityRights'

      return (
        <WrappedComponent
          {...props}
          {...{ [propName]: hasRights }}
        />
      )
    }
  }

  return connect(mapStateToProps, dispatchToProps)(RequiredEntityRights)
}

/**
 * Inject rights into a component for specific id
 *
 * @param {Object} endpoint - endpoint object to get rights for entity
 * @param {Object} options - configuration
 * @returns {ReactNode}
 */
export const injectEntityRights = (endpoint, options) => WrappedComponent =>
  createEntityWrappedComponent(endpoint, options, WrappedComponent)

export default (endpoint, options, WrappedComponentOpt) => {
  if (WrappedComponentOpt) {
    return createEntityWrappedComponent(endpoint, options, WrappedComponentOpt)
  } else {
    return WrappedComponent => createEntityWrappedComponent(endpoint, options, WrappedComponent)
  }
}
