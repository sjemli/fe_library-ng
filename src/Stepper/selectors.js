import { Map } from 'immutable'
import { createSelector } from 'reselect'

/**
 * Get steps data from props
 * @param {Object} state
 * @param {Object} [ownProps]
 * @return {Immutable.Map}
 */
export const getStepsData = (state, ownProps = {}) => {
  const {
    stepper: {
      stepsData = Map(),
    } = {},
  } = ownProps

  return stepsData
}

/**
 * Get current step name
 * @param {Object} state
 * @param {Object} [ownProps]
 * @return {string|undefined}
 */
export const getCurrentStepName = (state, ownProps = {}) => {
  const {
    stepper: {
      currentStep: {
        name,
      } = {},
    } = {},
  } = ownProps

  return name
}

export const getCurrentStepData = createSelector([
  getStepsData,
  getCurrentStepName,
], (steps, currentStepName) => steps.get(currentStepName, Map()))
