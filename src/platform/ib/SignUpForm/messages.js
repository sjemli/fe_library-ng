/* eslint-disable max-len */
import { defineMessages } from 'react-intl'
import { FORM_INPUT_NAMES } from './constants'

export default defineMessages({
  title: {
    id: 'signup.form.title',
    description: 'Sign up form title',
    defaultMessage: 'Create new account',
  },
  mobileCredentialsTitle: {
    id: 'signup.form.mobileCredentialsTitle',
    description: 'Mobile credentials form title',
    defaultMessage: 'Set mobile credentials',
  },
  [`${FORM_INPUT_NAMES.FIRST_NAME}-label`]: {
    id: 'signup.form.label.firstName',
    description: 'Sign up form - first name field label',
    defaultMessage: 'Your name',
  },
  [`${FORM_INPUT_NAMES.SURNAME}-label`]: {
    id: 'signup.form.label.surname',
    description: 'Sign up form - first name field label',
    defaultMessage: 'Your surname',
  },
  [`${FORM_INPUT_NAMES.EMAIL}-label`]: {
    id: 'signup.form.label.primaryEmail',
    description: 'Sign up form - email field label',
    defaultMessage: 'Your email',
  },
  [`${FORM_INPUT_NAMES.COUNTRY}-label`]: {
    id: ' signup.form.label.country',
    description: 'Country input field label',
    defaultMessage: 'Your country of residence',
  },
  [`${FORM_INPUT_NAMES.PREFERRED_LANGUAGE}-label`]: {
    id: ' signup.form.label.preferredLanguage',
    description: 'Preferred language input field label',
    defaultMessage: 'Preferred language',
  },
  [`${FORM_INPUT_NAMES.COUNTRY}-placeholder`]: {
    id: 'signup.form.placeholder.country',
    description: 'Country input field placeholder',
    defaultMessage: '(Select your country)',
  },
  [`${FORM_INPUT_NAMES.PRIMARY_PHONE}-label`]: {
    id: 'signup.form.label.primaryPhone',
    description: 'Phone prefix input field label',
    defaultMessage: 'Your phone',
  },
  [`${FORM_INPUT_NAMES.PASSWORD}-label`]: {
    id: 'signup.form.validation.password',
    description: 'Form input validation message',
    defaultMessage: 'Your password',
  },
  [`${FORM_INPUT_NAMES.DEVICE_ID}-label`]: {
    id: 'signup.mobileCredentials.deviceId',
    description: 'Input label - device id',
    defaultMessage: 'Device ID',
  },
  [`${FORM_INPUT_NAMES.DEVICE_NAME}-label`]: {
    id: 'signup.mobileCredentials.deviceName',
    description: 'Input label - device name',
    defaultMessage: 'Device name',
  },
  [`${FORM_INPUT_NAMES.REFERRAL_CODE}-label`]: {
    id: 'signup.mobileCredentials.referralCode',
    description: 'Input label - referral code',
    defaultMessage: 'Your referral code',
  },
  continue: {
    id: 'signup.form.label.continue',
    description: 'Sign up form continue button label',
    defaultMessage: 'Continue',
  },
  submitting: {
    id: 'signup.form.submitting',
    description: ' Sign up form submitting button label',
    defaultMessage: 'Submitting...',
  },
  nameRequiredValidationMessage: {
    id: 'signup.form.validation.name',
    description: 'Form input validation message',
    defaultMessage: 'Please enter your name.',
  },
  surnameRequiredValidationMessage: {
    id: 'signup.form.validation.surname',
    description: 'Form input validation message',
    defaultMessage: 'Please enter your surname.',
  },
  emailRequiredValidationMessage: {
    id: 'signup.form.validation.emailRequired',
    description: 'Form input validation message',
    defaultMessage: 'Please enter your email address.',
  },
  emailFormatValidationMessage: {
    id: 'signup.form.validation.emailFormat',
    description: 'Form input validation message',
    defaultMessage: 'Please enter valid email address.',
  },
  referralCodeFormatValidationMessage: {
    id: 'signup.form.validation.referralCodeFormat',
    description: 'Form input validation message',
    defaultMessage: 'The Referral code must be between 2 and 12 characters and can contain alphanumeric characters only.',
  },
  accessingChannel: {
    id: 'signup.form.accessingChannel',
    description: 'Channel select label',
    defaultMessage: 'Accessing channel',
  },
  processChannelWeb: {
    id: 'signup.form.accessingChannelWeb',
    description: 'Channel option label - web',
    defaultMessage: 'Web',
  },
  processChannelMobile: {
    id: 'signup.form.processChannelMobile',
    description: 'Channel option label - mobile',
    defaultMessage: 'Mobile',
  },
  'MW.UA.ReferralCode.InvalidFormat': {
    id: 'signup.form.mwValidationReferralCode',
    description: 'MW validation - Referral code invalid format',
    defaultMessage: 'Invalid format of referral code.',
  },
})
