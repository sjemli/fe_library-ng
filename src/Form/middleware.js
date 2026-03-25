import { middleware } from '@leveris/form'

if (process.env.NODE_ENV === 'development') {
  // eslint-disable-next-line no-console, max-len
  console.warn('DEPRECATED: @leveris/library-form/middleware is deprecated use @leveris/form')
}

export default middleware
