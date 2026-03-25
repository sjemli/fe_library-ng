import { defineMessages } from 'react-intl'

export default defineMessages({
  securityCode: {
    id: 'auth.EmailAuthorization.emailLabel',
    description: 'Email authorization - Email label',
    defaultMessage: 'Enter the code from Email',
  },
  notValidOrExpiredLink: {
    id: 'auth.EmailAuthorization.notValidOrExpiredLink',
    description: 'Email authorization - Not valid or expired link',
    defaultMessage: 'Link is not valid or expired. Please, try again.',
  },
  verifyEmailResendTitle: {
    id: 'auth.EmailAuthorization.verifyEmailResendTitle',
    description: 'Resend verification Email message',
    defaultMessage: 'Try again',
  },
  newEmailSent: {
    id: 'auth.EmailAuthorization.newEmailSent',
    description: 'Resend verification Email message',
    defaultMessage: 'New email has been successfully sent.',
  },
  verifyEmailResendLabel: {
    id: 'auth.EmailAuthorization.verifyEmailResendLabel',
    description: 'Resend verification Email message',
    defaultMessage: 'You can resend code in {seconds} seconds.',
  },

})
