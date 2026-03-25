import { defineMessages } from 'react-intl'
import { ALLOWED_RESULTS } from '@leveris/library-common/constants/authentication'

export default defineMessages({

  smsTitle: {
    id: 'activation.form.smsTitle',
    description: 'Authorization form - SMS - title',
    defaultMessage: 'Verify your mobile number',
  },
  smsDescription: {
    id: 'activation.form.smsDescription',
    description: 'Authorization form - SMS - description',
    defaultMessage: 'You have received one-time password via SMS. {resendText}',
  },
  smsDescriptionResend: {
    id: 'activation.form.smsDescriptionResend',
    description: 'Authorization form - SMS - description resend',
    defaultMessage: 'Resend SMS code.',
  },
  smsInputLabel: {
    id: 'activation.form.smsInputLabel',
    description: 'Authorization form - SMS - label',
    defaultMessage: 'Enter one-time password',
  },
  // username
  usernameTitle: {
    id: 'activation.form.usernameTitle',
    description: 'Authorization form - USERNAME - title',
    defaultMessage: 'Forgotten password',
  },
  usernameInputLabel: {
    id: 'activation.form.usernameInputLabel',
    description: 'Authorization form - USERNAME - label',
    defaultMessage: 'Email',
  },
  countdownWaitText: {
    id: 'activation.form.smsDescriptionResend.CountdownWaitText',
    description: 'Resend next sms counter waiting state',
    defaultMessage: `You can resend the code in {seconds, plural,
      =0 {now}
      one {# second}
      other {# seconds}
    }.`,
  },
  [ALLOWED_RESULTS.WRONG_VALUE]: {
    id: 'activation.form.validation.wrongValue',
    description: 'Authorization form - WRONG_VALUE',
    defaultMessage: 'Wrong value',
  },
  forgottenPasswordMessage: {
    id: 'activation.form.forgottenPasswordMessage',
    description: 'Authorization form - USERNAME - explanation',
    defaultMessage: 'Message with instructions will be sent to the following email address',
  },
  sendInstructions: {
    id: 'activation.form.sendInstructions',
    description: 'Authorization form - USERNAME - send instructions button',
    defaultMessage: 'Send instructions',
  },
  sendingInstructions: {
    id: 'activation.form.sendingInstructions',
    description: 'Authorization form - USERNAME - send instructions button while submitting',
    defaultMessage: 'Sending...',
  },
})
