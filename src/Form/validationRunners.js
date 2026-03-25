import {
  runValidator,
  defaultFieldsValidationRunner,
  defaultValidationRunner,
  extendedValidationRunner,
} from '@leveris/form'

if (process.env.NODE_ENV === 'development') {
  // eslint-disable-next-line no-console, max-len
  console.warn('DEPRECATED: @leveris/library-form/validationRunners is deprecated use @leveris/form')
}

export {
  runValidator,
  defaultFieldsValidationRunner,
  defaultValidationRunner,
  extendedValidationRunner,
}
