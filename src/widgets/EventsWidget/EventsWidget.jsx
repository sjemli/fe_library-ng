/* eslint-disable react/forbid-prop-types */
import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { Map } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'

import { bindFunction } from '@leveris/library-utils/errors'
import {
  getApiStateObject,
  getInitialApiState,
} from '@leveris/library-utils/reducer'
import {
  shouldComponentLoadData,
} from '@leveris/library-utils/components'
import {
  decorate,
} from '@leveris/library-utils/common'

import Widget from '@leveris/library-widget'

import EventsWidgetContent from './EventsWidgetContent'
import {
  getEventTypes,
  resetEventTypes,
} from './actions'
import {
  REDUCER_NAME,
} from './reducer'

const BLOCK_NAME = 'lib-events-widget'

/**
 * Events widget
 */
export class EventsWidget extends Component {

  static propTypes = {
    searchEndpoint: PropTypes.object.isRequired,
    searchEndpointParams: PropTypes.object,
    getEndpoint: PropTypes.object.isRequired,
    getEndpointParams: PropTypes.object,
    entityTypesEndpoint: PropTypes.object.isRequired,
    entityTypesEndpointParams: PropTypes.object,
    getEventTypes: PropTypes.func.isRequired,
    resetEventTypes: PropTypes.func.isRequired,
    entityType: PropTypes.string.isRequired,
    entityId: PropTypes.string,
    title: PropTypes.node.isRequired,
    typesRequesting: PropTypes.bool,
    typesLoaded: PropTypes.bool,
    typesError: PropTypes.bool,
    types: ImmutablePropTypes.mapOf(PropTypes.string),
  }

  static defaultProps = {
    typesRequesting: false,
    typesLoaded: false,
    typesError: false,
    searchEndpointParams: undefined,
    getEndpointParams: undefined,
    entityTypesEndpointParams: undefined,
    entityId: undefined,
    data: undefined,
    types: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.refreshData = bindFunction(this.refreshData, this)
  }

  /**
   * Load detail
   */
  componentDidMount() {
    this.loadData()
  }

  /**
   * Reload data when needed
   */
  componentDidUpdate() {
    this.loadData()
  }

  /**
   * Reset widget on unmount
   */
  componentWillUnmount() {
    const {
      resetEventTypes,
      entityType,
    } = this.props

    resetEventTypes(entityType)
  }

  /**
   * Load data
   * @param {boolean} force
   */
  loadData(force = false) {
    const {
      getEventTypes,
      entityType,
      entityTypesEndpoint,
      entityTypesEndpointParams,
    } = this.props

    if (force || shouldComponentLoadData(this.props, 'types')) {
      getEventTypes(
        entityType,
        entityTypesEndpoint,
        entityTypesEndpointParams,
      )
    }
  }

  /**
   * Refresh data
   */
  refreshData() {
    this.loadData(true)
  }

  /**
   * Render widget
   * @returns {ReactElement}
   */
  render() {
    const {
      title,
      typesRequesting,
      typesLoaded,
      typesError,
      types,
      searchEndpoint,
      searchEndpointParams,
      getEndpoint,
      getEndpointParams,
      entityType,
      entityId,
    } = this.props

    return (
      <Widget
        className={BLOCK_NAME}
        title={title}
        modifiers={[
          Widget.WIDTH_MODIFIER[9],
          Widget.HEIGHT_MODIFIER[1],
          Widget.SCROLLABLE,
        ]}
        loading={typesRequesting || typesLoaded === false}
        error={typesError}
      >
        <EventsWidgetContent
          searchEndpoint={searchEndpoint}
          searchEndpointParams={searchEndpointParams}
          getEndpoint={getEndpoint}
          getEndpointParams={getEndpointParams}
          entityType={entityType}
          entityId={entityId}
          types={types}
        />
      </Widget>
    )
  }
}

/**
 * Map state to props
 * @param {Object} state
 * @param {Object} ownProps
 * @returns {Object}
 */
const mapStateToProps = (state, ownProps) => {
  const eventsState = state.library[REDUCER_NAME] || Map()

  const {
    entityType,
  } = ownProps

  const entityTypesNamespace = entityType

  const entityTypePath = [ 'types', entityTypesNamespace ]

  return {
    ...getApiStateObject(
      eventsState.getIn(entityTypePath, getInitialApiState()),
      undefined,
      'types'
    ),
    types: eventsState.getIn([ 'types', entityTypesNamespace, 'data' ]),
  }
}

const mapDispatchToProps = {
  getEventTypes,
  resetEventTypes,
}

export default decorate(
  connect(mapStateToProps, mapDispatchToProps),
)(EventsWidget)
