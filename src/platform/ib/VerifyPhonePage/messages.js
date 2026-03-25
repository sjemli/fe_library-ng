import { defineMessages } from 'react-intl'

export default defineMessages({
  verifyPhoneTitle: {
    id: 'signUp.title.verifyPhone',
    description: 'Verify phone page title',
    defaultMessage: 'Enter the code from SMS',
  },
  phoneLabel: {
    id: 'signUp.phone',
    description: 'Form input label',
    defaultMessage: 'Your phone',
  },
  smsCodeLabel: {
    id: 'signUp.smsCode',
    description: 'Form input label',
    defaultMessage: 'Enter the code from SMS',
  },
  verifyPhoneResendTitle: {
    id: 'signUp.title.resendVerificationSMS',
    description: 'Resend verification SMS message',
    defaultMessage: 'Resend verification sms',
  },
  verifyPhoneResendLabel: {
    id: 'signUp.label.resendVerificationSMS',
    description: 'Resend verification SMS message',
    defaultMessage: 'You can resend code in {seconds} seconds.',
  },
  smsCodeRequiredValidationMessage: {
    id: 'signUp.form.validation.smsCode',
    description: 'Form input validation message',
    defaultMessage: 'Please enter sms code.',
  },
  continue: {
    id: 'signUp.form.label.continue',
    description: 'Sign up form continue button label',
    defaultMessage: 'Continue',
  },
  newCodeSent: {
    id: 'su.notification.smsOtpSent',
    description: 'Success notification message',
    defaultMessage: 'A new SMS code has been sent.',
  },
  phoneVerified: {
    id: 'su.notification.phoneVerified',
    description: 'Success notification message',
    defaultMessage: 'Your phone number has been verified.',
  },
})
