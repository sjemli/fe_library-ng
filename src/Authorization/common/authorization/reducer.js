import { Map, List, fromJS } from 'immutable'

import { RESET_STORE } from '@leveris/library-common/constants/actions'

import {
  getInitialApiState,
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
  handleActions,
} from '@leveris/library-utils/reducer'
import { now } from '@leveris/library-utils/time'

import { MODULE_NAME } from '../../config'
import { LIB_AUTH_PROCESS_STATUS } from '../enums'
import { sanitizeData } from './utils'

import {
  LIB_AUTH_START_PROCESS_SUCCESS,
  LIB_AUTH_START_PROCESS_REQUEST,
  LIB_AUTH_START_PROCESS_PREFIX,
  LIB_AUTH_VALIDATION_PROCESS_SUCCESS,
  LIB_AUTH_SET_ACTIVE_SCENARIO,
  LIB_AUTH_RESET,
  LIB_AUTH_UPDATE_SCENARIO_DATA,
  LIB_AUTH_GET_SCENARIOS_REQUEST,
  LIB_AUTH_GET_SCENARIOS_SUCCESS,
  LIB_AUTH_GET_SCENARIOS_PREFIX,
  LIB_AUTH_REINITIALIZE_DETAIL_SUCCESS,
  LIB_AUTH_VALIDATION_PROCESS_REQUEST,
  LIB_AUTH_VALIDATION_PROCESS_PREFIX,
  LIB_AUTH_VALIDATION_PROCESS_ERROR,
} from './constants'

export const REDUCER_NAME = MODULE_NAME

/**
 * Reducer state getter
 * @param {Object} state
 * @return {Immutable.Map}
 */
export const getState = state => state.root[MODULE_NAME] || Map()

const initialState = getInitialApiState(LIB_AUTH_GET_SCENARIOS_PREFIX)
  .merge({
    availableScenarios: List(),
    authProcessStarted: false,
  })

/**
 * Authorizations scenarios requesting reduce function
 * @param {Immutable.Map} state
 * @returns {Immutable.Map}
 */
const scenariosRequested = state => {
  return getRequestingApiState(state, LIB_AUTH_GET_SCENARIOS_PREFIX)
    .set('lastUpdate', now())
}

/**
 * Authorization scenarios loaded reduce function
 * @param {Object} state
 * @param {Object} action.payload
 * @returns {Immutable.Map}
 */
const scenariosLoaded = (state, { payload: { data } }) => {
  const iScenarios = fromJS(data)
  const resultState = getLoadedApiState(state, LIB_AUTH_GET_SCENARIOS_PREFIX)

  const availableScenarios = iScenarios.sortBy(scenario => scenario.get('priority'))

  return resultState
    .merge({
      availableScenarios,
      lastUpdate: now(),
    })
}

/**
 * Activate scenario reduce function
 * @param {Object} state
 * @param {Object} action
 * @param {Object} action.payload
 * @param {string} action.payload.code
 * @param {Immutable.Map} action.payload.data
 * @return {Immutable.Map}
 */
const activateScenario = (state, { payload: { code, data } }) => {
  const sanitizedData = sanitizeData(fromJS(data))
  const scenario = state.get('availableScenarios')
    .find(scenario => scenario.get('code') === code)

  if (!scenario) {
    return state
  }

  return state.merge({
    activeScenario: sanitizedData
      ? scenario.set('data', sanitizedData)
      : scenario,
  })
}

/**
 * Update scenario data reduce function
 * @param {Immutable.map} state
 * @param {string} payload.code
 * @param {Object} payload.data
 * @return {Immutable.map}
 */
const updateActiveScenariosData = (state, { payload: { data } }) => {
  const activeScenario = state.get('activeScenario') || Map()
  const scenarioData = activeScenario.get('data') || Map()
  const updatedData = sanitizeData(scenarioData.merge(data))

  return state.setIn(['activeScenario', 'data'], updatedData)
}

/**
 * Auth process start reduce function
 * @param {Object} state
 * @param {Object} action
 * @param {Object} action.payload
 * @return {Immutable.Map}
 */
const authProcessStartRequesting = state => {
  return getRequestingApiState(state, LIB_AUTH_START_PROCESS_PREFIX)
}

/**
 * Auth process start reduce function
 * @param {Object} state
 * @param {Object} action
 * @param {Object} action.payload
 * @param {string} scenarioCode
 * @param {Immutable.Map} scenarioData
 * @return {Immutable.Map}
 */
const authProcessStartSuccess = (state, { payload = {}, scenarioCode, scenarioData }) => {
  const sanitizedData = sanitizeData(fromJS(scenarioData))
  const scenario = state.get('availableScenarios')
    .find(scenario => scenario.get('code') === scenarioCode)

  return getLoadedApiState(state, LIB_AUTH_START_PROCESS_PREFIX)
    .merge(
      fromJS(payload),
      Map({ lastUpdate: now() }),
      {
        activeScenario: sanitizedData
          ? scenario.set('data', sanitizedData)
          : scenario,
      }
    )
}

/**
 * Auth validation step success
 * @param {Object} state
 * @param {Object} action
 * @param {Object} action.payload
 * @return {Immutable.Map}
 */
const authValidationSuccess = (state, { payload }) => {
  const iPayload = fromJS(payload)
  const resultState = getLoadedApiState(state, LIB_AUTH_VALIDATION_PROCESS_PREFIX)

  if (iPayload.get('status') === LIB_AUTH_PROCESS_STATUS.IN_PROGRESS) {
    return resultState.merge(iPayload).set('lastUpdate', now())
  }
  return resultState
}

/**
 * Resend OTP success handler
 * @param {Immutable.map} state
 * @param {Object} action.payload
 * @returns {Immutable.map}
 */
const reinitializeDetailSuccess = (state, { payload: { hints, securityDetailType } }) => {
  return state.merge({ hints: [{ properties: hints, securityDetailType }] })
}

/**
 * Validate step request reduce function
 * @param {Immutable.map} state
 * @return {Immutable.map}
 */
const validateStepRequest = state => {
  return getRequestingApiState(state, LIB_AUTH_VALIDATION_PROCESS_PREFIX)
    .set('lastUpdate', now())
}

/**
 * Validate step error reduce function
 * @param {Immutable.map} state
 * @return {Immutable.map}
 */
const validationStepError = state => {
  return getErrorApiState(state, LIB_AUTH_VALIDATION_PROCESS_PREFIX)
    .set('lastUpdate', now())
}

/**
 * Authorization reset to initial state
 * @param {Immutable.Map} state
 * @return {Immutable.Map}
 */
const authorizationReset = state => initialState.set('lastUpdate', state.get('lastUpdate'))

export default handleActions({
  [LIB_AUTH_GET_SCENARIOS_REQUEST]: scenariosRequested,
  [LIB_AUTH_GET_SCENARIOS_SUCCESS]: scenariosLoaded,
  [LIB_AUTH_SET_ACTIVE_SCENARIO]: activateScenario,
  [LIB_AUTH_UPDATE_SCENARIO_DATA]: updateActiveScenariosData,
  [LIB_AUTH_START_PROCESS_REQUEST]: authProcessStartRequesting,
  [LIB_AUTH_START_PROCESS_SUCCESS]: authProcessStartSuccess,
  [LIB_AUTH_VALIDATION_PROCESS_SUCCESS]: authValidationSuccess,
  [LIB_AUTH_REINITIALIZE_DETAIL_SUCCESS]: reinitializeDetailSuccess,
  [LIB_AUTH_VALIDATION_PROCESS_REQUEST]: validateStepRequest,
  [LIB_AUTH_VALIDATION_PROCESS_ERROR]: validationStepError,
  [LIB_AUTH_RESET]: authorizationReset,
  [RESET_STORE]: authorizationReset,
}, initialState)
