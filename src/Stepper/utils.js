import { fromJS, List } from 'immutable'

import { isUndefined, isDefined } from '@leveris/library-utils/common'

import messages from './messages'

/**
 * Show validation from MW
 * Find step with error attribute, set this step as active and show validation
 * @param {Immutable.Map} data - response payload from MW
 * @param {function} setInputValidationStatus
 * @param {Immutable.Map} stepper - stepper object
 * @param {Object} validationMessages
 */
export const setStepperValidation = (
  data,
  setInputValidationStatus,
  stepper,
  validationMessages,
) => {
  const {
    stepsData,
    steps,
    setActiveStep,
    name,
  } = stepper

  const errors = fromJS(data).get('errors', List())
  errors.forEach(error => {
    const data = error.get('data')

    if (isUndefined(data)) {
      return
    }

    const attributes = data.get('attributes', List())
    const inputField = attributes.first()

    const errorCode = data.get('errorCode', '')
    const message =  validationMessages[errorCode] || messages.unknownError

    //find step with error
    const index = steps.findIndex(step => isDefined(stepsData.getIn([step.name, inputField])))

    if (isDefined(index)) {
      setActiveStep(name, index)
      setInputValidationStatus(
        steps[index].name,
        inputField,
        { message }
      )
    }
  })
}
