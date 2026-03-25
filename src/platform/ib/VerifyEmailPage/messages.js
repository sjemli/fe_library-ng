import { defineMessages } from 'react-intl'

export default defineMessages({
  verifyEmailTitle: {
    id: 'signUp.title.verifyEmail',
    description: 'Verify your email page title',
    defaultMessage: 'Verify your email',
  },
  verifyEmailMessage: {
    id: 'signUp.verifyEmail',
    description: 'Verify your email page message',
    defaultMessage: 'Log into your mailbox and verify your email address or',
  },
  verifyEmailResendTitle: {
    id: 'signUp.title.resendVerificationEmail',
    description: 'Resend verification email message',
    defaultMessage: 'resend verification email',
  },
  verifyEmailResendLabel: {
    id: 'signUp.label.resendVerificationEmailCountdown',
    description: 'Resend verification Email message',
    defaultMessage: 'You will be able to resend email in {seconds} seconds.',
  },
  mailProviderYahoo: {
    id: 'signUp.label.yahoo',
    description: 'Mail provider icon label',
    defaultMessage: 'Yahoo!',
  },
  mailProviderGmail: {
    id: 'signUp.label.gmail',
    description: 'Mail provider icon label',
    defaultMessage: 'Gmail',
  },
  mailProviderOutlook: {
    id: 'signUp.label.outlook',
    description: 'Mail provider icon label',
    defaultMessage: 'Outlook',
  },
  newMailSent: {
    id: 'signUp.emailOtpSent',
    description: 'Success notification message',
    defaultMessage: 'A new verification email has been sent.',
  },
})
