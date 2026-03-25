import {
  LIB_STEPPER_INIT,
  LIB_STEPPER_SET_STEP,
  LIB_STEPPER_SUBMIT_STEP,
  LIB_STEPPER_RESET_STEPPER,
  LIB_STEPPER_RESET_STEP,
  LIB_STEPPER_RESET_STEP_FIELD,
} from './constants'

/**
 * Init stepper
 * @param {string} name
 * @param {Array.<Object>} steps
 * @returns {Object}
 */
export const initStepper = (name, steps) => ({
  type: LIB_STEPPER_INIT,
  name,
  steps,
})

/**
 * Set step
 * @param {string} name
 * @param {Number} index
 * @returns {Object}
 */
export const setActiveStep = (name, index) => ({
  type: LIB_STEPPER_SET_STEP,
  name,
  index,
})

/**
 * Set step
 * @param {string} name - stepper name
 * @param {string} stepName
 * @param {*} data
 * @returns {Object}
 */
export const submitStep = (name, stepName, data) => ({
  type: LIB_STEPPER_SUBMIT_STEP,
  name,
  stepName,
  data,
})

/**
 * Reset step
 * @param {string} name - stepper name
 * @param {string} stepName
 * @returns {Object}
 */
export const resetStep = (name, stepName) => ({
  type: LIB_STEPPER_RESET_STEP,
  name,
  stepName,
})

/**
 * Reset steppper
 * @param {string} name - stepper name
 * @returns {Object}
 */
export const resetStepper = name => ({
  type: LIB_STEPPER_RESET_STEPPER,
  name,
})

/**
 * Reset step field
 * @param {string} name - stepper name
 * @param {string} stepName
 * @param {string} fieldName
 * @returns {Object}
 */
export const resetStepField = (name, stepName, fieldName) => ({
  type: LIB_STEPPER_RESET_STEP_FIELD,
  name,
  stepName,
  fieldName,
})
