/* eslint-disable max-len */

import { defineMessages } from 'react-intl'
import { ALLOWED_RESULTS } from '@leveris/library-common/constants/authentication'

export default defineMessages({

  smsTitle: {
    id: 'ib.authForm.smsTitle',
    description: 'Authorization form - SMS - title',
    defaultMessage: 'Check your SMS',
  },
  smsDescription: {
    id: 'ib.authForm.smsDescription',
    description: 'Authorization form - SMS - description',
    defaultMessage: 'You have received a one-time password by SMS. {resendText}',
  },
  smsDescriptionResend: {
    id: 'ib.authForm.smsDescriptionResend',
    description: 'Authorization form - SMS - description resend',
    defaultMessage: 'Resend SMS code.',
  },
  smsInputLabel: {
    id: 'ib.authForm.smsInputLabel',
    description: 'Authorization form - SMS - label',
    defaultMessage: 'Enter one-time password',
  },
  // username
  usernameTitle: {
    id: 'ib.authForm.usernameTitle',
    description: 'Authorization form - USERNAME - title',
    defaultMessage: 'Forgotten password',
  },
  usernameInputLabel: {
    id: 'ib.authForm.usernameInputLabel',
    description: 'Authorization form - USERNAME - label',
    defaultMessage: 'Email',
  },
  usernameTooltip: {
    id: 'ib.authForm.usernameTooltip',
    description: 'Tooltip for username',
    defaultMessage: 'Enter your username here. That is the e-mail address you provided when you requested for your mortgage.',
  },
  countdownWaitText: {
    id: 'ib.authForm.smsDescriptionResend.CountdownWaitText',
    description: 'Resend next sms counter waiting state',
    defaultMessage: `You can resend the code in {seconds, plural,
      =0 {now}
      one {# second}
      other {# seconds}
    }.`,
  },
  [ALLOWED_RESULTS.WRONG_VALUE]: {
    id: 'ib.authForm.validation.wrongValue',
    description: 'Authorization form - WRONG_VALUE',
    defaultMessage: 'Wrong value',
  },
  emailTitle: {
    id: 'ib.authForm.emailTitle',
    description: 'Authorization form - EMAIL - title',
    defaultMessage: 'Email',
  },
  emailInputLabel: {
    id: 'ib.authForm.emailInputLabel',
    description: 'Authorization form - EMAIL - label',
    defaultMessage: 'Email',
  },
  emailTooltip: {
    id: 'ib.authForm.emailTooltip',
    description: 'Tooltip for email',
    defaultMessage: 'Enter your email here.',
  },
  phoneNumberTitle: {
    id: 'ib.authForm.phoneNumberTitle',
    description: 'Authorization form - EMAIL - title',
    defaultMessage: 'Email',
  },
  phoneNumberInputLabel: {
    id: 'ib.authForm.phoneNumberInputLabel',
    description: 'Authorization form - phone number - label',
    defaultMessage: 'Phone number',
  },
  phoneNumberTooltip: {
    id: 'ib.authForm.phoneNumberTooltip',
    description: 'Tooltip for phone number',
    defaultMessage: 'Enter your phone number here.',
  },
})
