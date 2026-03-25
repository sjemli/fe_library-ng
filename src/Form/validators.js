import { validators } from '@leveris/form'

if (process.env.NODE_ENV === 'development') {
  // eslint-disable-next-line no-console, max-len
  console.warn('DEPRECATED: @leveris/library-form/validators is deprecated use @leveris/form')
}

export * from '@leveris/form/validations/validators'

export {
  validators,
}
