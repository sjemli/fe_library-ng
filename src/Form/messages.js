import messages from '@leveris/library-common/messages/formValidation'

if (process.env.NODE_ENV === 'development') {
  // eslint-disable-next-line no-console, max-len
  console.warn('DEPRECATED: @leveris/library-form/messages is deprecated use @leveris/library-common/messages/formValidation')
}

export default messages
