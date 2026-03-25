import { Map, List } from 'immutable'

import {
  getApiStateObject,
} from '@leveris/library-utils/reducer'

import { getState } from './reducer'

import {
  LIB_AUTH_GET_SCENARIOS_PREFIX,
  LIB_AUTH_VALIDATION_PROCESS_PREFIX,
  LIB_AUTH_START_PROCESS_PREFIX,
} from './constants'

/**
 * Get active scenario
 * @param {Object} state
 * @return {Immutable.Map}
 */
export const getActiveScenario = state => {  return getState(state).get('activeScenario', Map()) }

/**
 * Active scenario available steps
 * @param {Object} state
 * @return {Immutable.List}
 */
export const getActiveAuthSteps = state => getState(state).get('activeAuthSteps', List())

/**
 * Get active scenario auth step
 * @param {Object} state
 * @return {Immutable.Map}
 */
export const getActiveScenarioAuthStep = state => getState(state).get('activeAuthStep', Map())

/**
 * Available scenarios getter
 * @param {Object} state
 * @return {Immutable.List}
 */
export const getAvailableScenarios = state => getState(state).get('availableScenarios', List())

/**
 * Is Auth process started
 * @param {Object} state
 * @return {boolean}
 */
export const getStartProcessApiStateObject = state => getApiStateObject(
  getState(state),
  LIB_AUTH_START_PROCESS_PREFIX,
  LIB_AUTH_START_PROCESS_PREFIX
)

/**
 * Aditional step information
 * @param {Object} state
 * @return {Immutable.List}
 */
export const getAditionalStepInformation = state =>
  getState(state).get('aditionalStepInformation', Map())

/**
 * Last data update timestamp
 * @param {Immutable.Map} state
 * @returns {number}
 */
export const getLastUpdate = state => getState(state).get('lastUpdate')

/**
 * Load scenarios api state object getter
 * @param {Immutable.Map} state
 * @return {Object}
 */
export const getLoadScenariosApiStateObject = state =>
  getApiStateObject(
    getState(state),
    LIB_AUTH_GET_SCENARIOS_PREFIX,
    LIB_AUTH_GET_SCENARIOS_PREFIX
  )

/**
 * Current step getter
 * @param {Immutable.Map} state
 * @return {Immutable.Map}
 */
export const getCurrentStep = state => getState(state).get('currentStep')

/**
 * Auth process status getter
 * @param {Immutable.map} state
 * @returns {string}
 */
export const getStatus = state => getState(state).get('status')

/**
 * Hints getter
 * @param {Immutale.map} state
 * @returns {Immutable.map}
 */
export const getHints = state => getState(state).get('hints')

/**
 * Get verify step api state object getter
 * @param {Immutable.Map} state
 * @return {Object}
 */
export const getVerifyStepApiStateObject = state => getApiStateObject(
  getState(state),
  LIB_AUTH_VALIDATION_PROCESS_PREFIX,
  LIB_AUTH_VALIDATION_PROCESS_PREFIX
)
