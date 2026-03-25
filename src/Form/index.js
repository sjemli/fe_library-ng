if (process.env.NODE_ENV === 'development') {
  /* eslint-disable no-console, max-len */
  console.warn('DEPRECATED: @leveris/library-form')
  console.warn('For GeneratedForm, fieldTypes, fieldTypeMappings, createFormBlueprint, renderInputField use @leveris/library-generated-form')
  console.warn('For addReducerLocation and FORM_REDUCER_LOCATION use @leveris/library-utils/forms')
  console.warn('For other form imports use @leveris/form')
  /* eslint-enable no-console, max-len */
}

import {
  Form,
  Subform,
  connectField,
  middleware,
  validators,
  renderSubmit,
  renderSubmitButtons,
  getFormFieldValue,
  getFormStatus,
  isValidFormField,
  defaultFieldsValidationRunner,
  defaultValidationRunner,
  extendedValidationRunner,
  isBusinessValidation,
  runValidator,
} from '@leveris/form'

import addReducerLocation, { FORM_REDUCER_LOCATION } from '@leveris/library-utils/forms'
import {
  GeneratedForm,
  fieldTypes,
  fieldTypeMappings,
  createFormBlueprint,
  renderInputField,
} from '@leveris/library-generated-form'

import reducer, { REDUCER_NAME } from './reducer'

export {
  // Library
  GeneratedForm,
  fieldTypes,
  fieldTypeMappings,
  addReducerLocation,
  FORM_REDUCER_LOCATION,

  // FE form
  Form,
  Subform,
  connectField,
  middleware,
  validators,
  renderInputField,
  renderSubmit,
  renderSubmitButtons,
  createFormBlueprint,
  getFormFieldValue,
  getFormStatus,
  isValidFormField,
  defaultFieldsValidationRunner,
  defaultValidationRunner,
  extendedValidationRunner,
  isBusinessValidation,
  runValidator,

  // Depricated
  reducer,
  REDUCER_NAME,
}

export default Form
