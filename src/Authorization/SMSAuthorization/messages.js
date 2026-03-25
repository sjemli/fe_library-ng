/* eslint-disable max-len */
import { defineMessages } from 'react-intl'

export default defineMessages({
  securityCode: {
    id: 'auth.SMSAuthorization.securityCodeLabel',
    description: 'SMS authorization - Security code label',
    defaultMessage: 'Enter the code from SMS',
  },
  informationText: {
    id: 'auth.SMSAuthorization.informationText',
    description: 'SMS authorization - Information text under heading',
    defaultMessage: 'A verification message was sent to number: {phone}',
  },
  inputPlaceholder: {
    id: 'auth.SMSAuthorization.inputPlaceholder',
    description: 'SMS authorization - Input placeholder',
    defaultMessage: 'Enter security SMS code here',
  },
  inputRequiredMessage: {
    id: 'auth.SMSAuthorization.inputRequiredMessage',
    description: 'SMS authorization - Input required validation message',
    defaultMessage: 'SMS code is required',
  },
  verifyPhoneResendTitle: {
    id: 'auth.SMSAuthorization.verifyPhoneResendTitle',
    description: 'Resend verification SMS message',
    defaultMessage: 'Resend verification sms',
  },
  newCodeSent: {
    id: 'auth.SMSAuthorization.newCodeSent',
    description: 'Resend verification SMS message',
    defaultMessage: 'New security code has been successfully sent.',
  },
  verifyPhoneResendLabel: {
    id: 'auth.SMSAuthorization.verifyPhoneResendLabel',
    description: 'Resend verification SMS message',
    defaultMessage: 'You can resend code in {seconds} seconds.',
  },
})
