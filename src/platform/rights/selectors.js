import { Map } from 'immutable'
import { createSelector } from 'reselect'

import {
  getApiStateObject,
} from '@leveris/library-utils/reducer'

import { REDUCER_NAME as RIGHTS_REDUCER_NAME } from './reducer'
import {
  createEntityPrefix,
  getIdFromProps,
} from './utils'

/**
 * Gets rights from state
 * @param {Object} state
 * @return {boolean}
 */
const getRightsState = state => state.root[RIGHTS_REDUCER_NAME] || Map()

/**
 * Rights selector
 */
export const rightsStateSelector = createSelector(
  getRightsState,
  rightsState => rightsState
)

/**
 * Rights selector
 */
export const rightsSelector = createSelector(
  getRightsState,
  rightsState => ({
    rights: rightsState.get('data'),
  })
)

/**
 * Create selector for entityRights api state
 * @param {Object} endpoint
 * @param {Object} options
 * @return {Fucntion}
 */
const createGetEntityRightsApiState = (endpoint, options = {}) => (state, ownProps) => {
  const id = getIdFromProps(ownProps, options)
  const prefix = createEntityPrefix(endpoint, id)
  const rightsState = getRightsState(state)

  return getApiStateObject(rightsState, prefix)
}

/**
 * Create selector for entity rights
 * @param {Object} endpoint
 * @param {Object} options
 * @return {Fucntion}
 */
const createGetEntityRights = (endpoint, options = {}) => (state, ownProps) => {
  const id = getIdFromProps(ownProps, options)
  const prefix = createEntityPrefix(endpoint, id)
  const rightsState = getRightsState(state)

  return rightsState.getIn(['entityRights', prefix])
}

/**
 * Create selector for entity
 * @param {Object} endpoint
 * @param {Object} options
 * @return {Function}
 */
export const createEntityRightsSelector = (endpoint, options) => {
  return createSelector([
    createGetEntityRightsApiState(endpoint, options),
    createGetEntityRights(endpoint, options),
  ], (
    rightsApiState,
    rights
  ) => ({
    entityApiState: rightsApiState,
    rights,
  }))
}
