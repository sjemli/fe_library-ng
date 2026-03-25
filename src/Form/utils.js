import {
  getFormFieldValue,
  getFormStatus,
  isValidFormField,
  renderSubmit,
  renderSubmitButtons,
  isBusinessValidation,
} from '@leveris/form'

import {
  createFormBlueprint,
  renderInputField,
} from '@leveris/library-generated-form'

if (process.env.NODE_ENV === 'development') {
  /* eslint-disable no-console, max-len */
  console.warn('DEPRECATED: @leveris/library-form/utils is deprecated')
  console.warn('For createFormBlueprint and renderInputField use @leveris/library-generated-form')
  console.warn('For other form imports use @leveris/form')
  /* eslint-enable no-console, max-len */
}

export {
  createFormBlueprint,
  getFormFieldValue,
  getFormStatus,
  isValidFormField,
  renderInputField,
  renderSubmit,
  renderSubmitButtons,
  isBusinessValidation,
}
