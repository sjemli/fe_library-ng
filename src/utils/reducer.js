import { Map } from 'immutable'
import PropTypes from 'prop-types'

import {
  isDefined,
  prefixString,
  isFunction,
} from './common'
import { objectValues } from './object'

export const API_STATE_NAMES = {
  REQUESTING: 'requesting',
  LOADED: 'loaded',
  ERROR: 'error',
  STATUS_CODE: 'statusCode',
}

export const API_STATE_PROP_NAME = 'apiState'

const initialApiState = Map({
  [API_STATE_NAMES.REQUESTING]: false,
  [API_STATE_NAMES.LOADED]: false,
  [API_STATE_NAMES.ERROR]: false,
  [API_STATE_NAMES.STATUS_CODE]: undefined,
})

const nameTypesMapping = {
  [API_STATE_NAMES.REQUESTING]: PropTypes.bool,
  [API_STATE_NAMES.LOADED]: PropTypes.bool,
  [API_STATE_NAMES.ERROR]: PropTypes.bool,
  [API_STATE_NAMES.STATUS_CODE]: PropTypes.number,
}

export const apiStatePropType = PropTypes.shape(nameTypesMapping)

/**
 * Generate api state prop types by prefix
 * @example generateApiStatePropTypes('test') =>
 *  {testRequesting: PropTypes.bool, testLoaded: PropTypes.bool, testError: PropTypes.bool}
 * @param {string} [prefix]
 * @return {Object}
 */
export const generateApiStatePropTypes = prefix => {
  const output = {}
  objectValues(API_STATE_NAMES).forEach(stateName => {
    output[prefixString(stateName, prefix)] = nameTypesMapping[stateName]
  })
  return output
}

/**
 * API state object form state getter
 * @example getApiStateObject(state) => {requesting: false, loaded: false, error: false}
 * @param {Immutable.Map} state
 * @param {string} [inputPrefix]
 * @param {string} [ouputPrefix]
 * @return {Object}
 */
export const getApiStateObject = (state, inputPrefix, ouputPrefix) => {
  const output = {}
  objectValues(API_STATE_NAMES).forEach(stateName => {
    const outputPrefixedKey = prefixString(stateName, ouputPrefix)
    const inputPrefixedKey = prefixString(stateName, inputPrefix)
    output[outputPrefixedKey] = state.get(inputPrefixedKey)
  })
  return output
}

/**
 * Initial api state getting
 * @example getInitialApiState() => {requesting: false, loaded: false, error: false}
 * @example getInitialApiState('test')
 *  => {testRequesting: false, testLoaded: false, testError: false}
 * @param {string} [prefix]
 * @return {Immutable.Map}
 */
export const getInitialApiState = prefix => {
  if (isDefined(prefix)) {
    return initialApiState.mapKeys(key => prefixString(key, prefix))
  }

  return initialApiState
}

/**
 * Requesting api state getter
 * @example getRequestingApiState() => {requesting: true, loaded: false, error: false}
 * @example getRequestingApiState('test')
 *  => {testRequesting: true, testLoaded: false, testError: false}
 * @param {Immutable.Map} state
 * @param {string} [prefix]
 * @return {Immutable.Map}
 */
export const getRequestingApiState = (state, prefix) =>
  state.merge(
    getInitialApiState(prefix).set(
      prefixString(API_STATE_NAMES.REQUESTING, prefix),
      true
    )
  )

/**
 * Loaded api state getter
 * @example getLoadedApiState() => {requesting: false, loaded: true, error: false}
 * @example getLoadedApiState('test')
 *  => {testRequesting: false, testLoaded: true, testError: false}
 * @param {Immutable.Map} state
 * @param {string} [prefix]
 * @return {Immutable.Map}
 */
export const getLoadedApiState = (state, prefix) =>
  state.merge(
    getInitialApiState(prefix).set(
      prefixString(API_STATE_NAMES.LOADED, prefix),
      true
    )
  )

/**
 * Error api state getter
 * @example getErrorApiState() => {requesting: false, loaded: false, error: true}
 * @example getErrorApiState('test')
 *  => {testRequesting: false, testLoaded: false, testError: true}
 * @param {Immutable.Map} state
 * @param {string} [prefix]
 * @param {string} statusCode
 * @return {Immutable.Map}
 */
export const getErrorApiState = (state, prefix, statusCode) =>
  state.merge(
    getInitialApiState(prefix)
      .set(prefixString(API_STATE_NAMES.ERROR, prefix), true)
      .set(prefixString(API_STATE_NAMES.STATUS_CODE, prefix), statusCode)
  )

/**
 * Handle reducer actions
 * @param {Object} actions
 * @param {Immutable.Map} initialState
 * @returns {function}
 */
export const handleActions = (actions, initialState) => (state = initialState, action) => {
  const handler = actions[action.type]

  if (isFunction(handler)) {
    return handler(state, action)
  }

  return state
}

/**
 * Module state getter
 * @param {Object} state
 * @param {string} moduleName
 * @return {Object}
 */
export const getModuleState = (state, moduleName) => state['modules'][moduleName] || {}

/**
 * Reducer state getter for module
 * @param {Object} state
 * @param {string} moduleName
 * @param {string} reducerName
 * @return {Immutable.Map}
 */
export const getModuleReducerState = (state, moduleName, reducerName) =>
  getModuleState(state, moduleName)[reducerName] || Map()

/**
 * Library state getter
 * @param {Object} state
 * @param {string} libraryName
 * @return {Object}
 */
export const getLibraryState = (state, libraryName) => state['library'][libraryName] || {}

/**
 * Reducer state getter for library
 * @param {Object} state
 * @param {string} libraryName
 * @param {string} reducerName
 * @return {Immutable.Map}
 */
export const getLibraryReducerState = (state, libraryName, reducerName) =>
  getLibraryState(state, libraryName)[reducerName] || Map()

// Structured api state

const structureInitialState = Map({
  [API_STATE_PROP_NAME]: getInitialApiState(),
})

/**
 * Api state structure generator
 * @param {Immitable.Map} [state]
 * @param {function} [apiState]
 * @param {...any} [args]
 * @return {Immutable.Map}
 */
export const generateApiStateStructure = (state = structureInitialState, apiState, ...args) => {
  if (isFunction(apiState)) {
    return state.update(API_STATE_PROP_NAME, data => apiState(data, ...args))
  }

  return state
}

/**
 * Get api object from structure
 * @param {Immutable.Map} state
 * @return {Object}
 */
export const getStructureApiStateObject = state =>
  getApiStateObject(state.get(API_STATE_PROP_NAME, Map()))

/**
 * Add addons to api state object
 * @param {Immutable.Map} state
 * @param {Immutable.Map} addons
 * @return {Immutable.Map}
 */
export const addApiStateAddons = (state, addons) =>
  state.mergeIn([API_STATE_PROP_NAME], addons)

/**
 * Get whole api object with addons from structure
 * @param {Immutable.Map} state
 * @return {Object}
 */
export const getStructureApiStateObjectWithAddons = state =>
  state.get(API_STATE_PROP_NAME, Map()).toJS()
