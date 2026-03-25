import { Map, fromJS } from 'immutable'

import {
  LIB_STEPPER_INIT,
  LIB_STEPPER_SET_STEP,
  LIB_STEPPER_SUBMIT_STEP,
  LIB_STEPPER_RESET_STEPPER,
  LIB_STEPPER_RESET_STEP,
  LIB_STEPPER_RESET_STEP_FIELD,
} from './constants'

const initialState = Map({})

const stepperInitState = fromJS({
  currentStepIndex: 0,
  stepsData: {},
  steps: {},
})

export const REDUCER_NAME = 'lib-stepper'

/**
 * Stepper reducer
 * @param {Immutable.Map?} state
 * @param {Object} action
 * @returns {Immutable.Map}
 */
export default (state = initialState, action) => {

  const {
    type,
    name,
    stepName,
    steps,
  } = action

  switch (type) {
    case LIB_STEPPER_INIT:
      const stepMapping = (Array.isArray(steps) ? steps : []).reduce((acc, step, index) => ({
        ...acc,
        [step.name]: index,
      }), {})

      return state
        .set(name, stepperInitState)
        .setIn([name, 'steps'], fromJS(stepMapping))

    case LIB_STEPPER_SET_STEP:
      return state.setIn(
        [
          name,
          'currentStepIndex',
        ],
        action.index,
      )

    case LIB_STEPPER_SUBMIT_STEP:
      return state
        .setIn(
          [
            name,
            'stepsData',
            stepName,
          ],
          fromJS(action.data),
        )

    case LIB_STEPPER_RESET_STEP:
      return state
        .deleteIn(
          [
            name,
            'stepsData',
            stepName,
          ]
        )

    case LIB_STEPPER_RESET_STEPPER:
      return state.delete(name)

    case LIB_STEPPER_RESET_STEP_FIELD:
      return state
        .deleteIn(
          [
            name,
            'stepsData',
            action.stepName,
            action.fieldName,
          ]
        )
  }

  return state
}

