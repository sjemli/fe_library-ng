import {
  AS_API_REQUEST_ERROR,
  AS_API_ERROR_STATUS_BAD_REQUEST,
  AS_API_ERROR_STATUS_NOT_ACCEPTABLE,
  AS_API_ERROR_STATUS_TOO_LARGE,
} from '@leveris/platform-api'

import {
  setFormValidationError,
} from '@leveris/library-form/actions'

import {
  setActiveStep,
} from './actions'

import {
  REDUCER_NAME,
} from './reducer'

export default store => next => action => {

  const {
    type,
    payload = {},
  } = action

  const {
    statusCode,
    errorMappings,
    errors = [],
    stepperName,
  } = payload

  if (!stepperName) {
    return next(action)
  }

  if (
    type === AS_API_REQUEST_ERROR
    && (
      statusCode === AS_API_ERROR_STATUS_BAD_REQUEST ||
      statusCode === AS_API_ERROR_STATUS_NOT_ACCEPTABLE ||
      statusCode === AS_API_ERROR_STATUS_TOO_LARGE
    )
  ) {
    const steppersState = store.getState().library[REDUCER_NAME]
    const stepperState = steppersState && steppersState.get(stepperName)

    if (stepperState && Array.isArray(errors)) {
      const {
        nameMappings = {},
      } = errorMappings || {}

      const steps = stepperState
        .get('stepsData')
        .keySeq()
        .toArray()

      const fieldToStepMap = steps.reduce((accu, stepName) => ({
        ...accu,
        ...(
          stepperState
            .getIn(['stepsData', stepName])
            .keySeq()
            .toArray()
            .reduce((accuInner, inputName) => ({
              ...accuInner,
              [inputName]: stepName,
            }), {})
        ),
      }), {})

      const globalErrors = []

      // divide errors into arrays by stepName (formName)
      const errorsByStep = errors.reduce((accu, error) => {
        const { attributeName } = error

        const attrName = nameMappings[attributeName] || attributeName

        const stepName = fieldToStepMap[attrName]

        if (stepName) {
          accu[stepName] = accu[stepName] || []
          accu[stepName].push(error)
        } else {
          globalErrors.push(error)
        }

        return accu
      }, {})

      const stepsWithErrors = Object.keys(errorsByStep)

      if (stepsWithErrors.length > 0) {
        const stepsWithErrorsIndexes = stepsWithErrors.map(
          stepName => stepperState.getIn(['steps', stepName])
        )

        const firstStepWithError = Math.min(...stepsWithErrorsIndexes)

        store.dispatch(setActiveStep(stepperName, firstStepWithError))

        // Put the form validation to next tick so the Stepper is able
        // to switch to the step before the validation.
        // Otherwise there is a problem that error is set and FORM_RESURRECT action
        // removes the errors.
        setTimeout(() => {
          stepsWithErrors.forEach(stepName => {
            const errors = errorsByStep[stepName]
            store.dispatch(setFormValidationError(stepName, errors, errorMappings))
          })
        }, 0)
      } else if (globalErrors.length > 0) {
        const currentStep = stepperState.get('currentStepIndex', steps.length - 1)
        const lastStep = steps[currentStep]
        store.dispatch(setFormValidationError(lastStep, globalErrors, errorMappings))
      }
    }
  }
}
