import { defineMessages } from 'react-intl'
import {
  LIB_AUTH_DETAIL_TYPE,
  LIB_AUTH_PROCESS_ERROR_CODES,
  LIB_AUTH_VERIFY_STEP_ERROR_CODES,
} from '../enums'

/* eslint-disable max-len */
export default defineMessages({
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_DETAIL_TYPE.EMAIL}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.WRONG_CREDENTIALS}`]: {
    id: 'auth.stepVerification.emailWrongCredentials',
    description: 'Wrong OTP from email',
    defaultMessage: 'We are sorry, link is not valid or expired, please generate new one.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_DETAIL_TYPE.PWD}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.WRONG_CREDENTIALS}`]: {
    id: 'auth.stepVerification.passwordWrongCredentials',
    description: 'Wrong password',
    defaultMessage: 'Password is wrong.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_DETAIL_TYPE.PWD}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.SECURITY_DETAIL_LOCKED}`]: {
    id: 'auth.stepVerification.passwordLocked',
    description: 'Password has been locked',
    defaultMessage: 'Your password has been locked. Please reset your password.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_DETAIL_TYPE.SMS}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.WRONG_CREDENTIALS}`]: {
    id: 'auth.stepVerification.smsWrongCredentials',
    description: 'Wrong OTP from SMS',
    defaultMessage: 'We are sorry, provided code is not correct, please generate new one.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.SECURITY_DETAIL_LOCKED}`]: {
    id: 'auth.stepVerification.securityDetailLocked',
    description: 'Step verification validation error',
    defaultMessage: 'We are sorry, your password has been locked from security reason, please reset your password to unlock.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.VERIFICATION_ATTEMPTS_EXCEEDED}`]: {
    id: 'auth.stepVerification.verificationAttemptsExceeded',
    description: 'Validation for SMS is expired',
    defaultMessage: 'We are sorry, provided code is expired, please generate new one.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.OTP_CODE_EXPIRED}`]: {
    id: 'auth.stepVerification.otpExpired',
    description: 'Step verification validation error',
    defaultMessage: 'We are sorry, provided code is expired, please generate new one.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.WRONG_OTP_CODE}`]: {
    id: 'auth.stepVerification.wrongOtp',
    description: 'Step verification validation error',
    defaultMessage: 'We are sorry, provided code is not correct, please generate new one.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.WRONG_PASSWORD}`]: {
    id: 'auth.stepVerification.wrongPassword',
    description: 'Step verification validation error',
    defaultMessage: 'Password is wrong.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.WRONG_CREDENTIALS}`]: {
    id: 'auth.stepVerification.wrongCredentials',
    description: 'Step verification validation error',
    defaultMessage: 'We are sorry, your credentials are wrong.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}-${LIB_AUTH_VERIFY_STEP_ERROR_CODES.IDENTITY_LOCKED}`]: {
    id: 'auth.stepVerification.identityLocked',
    description: 'Step verification validation error',
    defaultMessage: 'Your account has been locked. Please try again after {time}',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.MISSING_INPUT_FOR_SECURITY_DETAIL}`]: {
    id: 'auth.stepVerification.missingInputForSecurityDetail',
    description: 'Missing input for step verification.',
    defaultMessage: 'Something is missing.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.PROCESS_EXPIRED}`]: {
    id: 'auth.commonValidation.authProcessExpired',
    description: 'Auth process expiration error message',
    defaultMessage: 'We are sorry, the authorization process has expired, please authorize this operation again.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_INITIALIZATION_FAILED}`]: {
    id: 'auth.commonValidation.authProcessStepInitialization',
    description: 'Auth process step error',
    defaultMessage: 'Authorization step initialization failed. Please try again.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_VERIFICATION_FAILED}`]: {
    id: 'auth.commonValidation.AuthProcessStepVerificationFailed',
    description: 'Auth process step error',
    defaultMessage: 'We are sorry, We cannot verify your identity, please report this problem to your IT helpdesk.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEPUP_PROCESS_VERIFY_FAILED}`]: {
    id: 'auth.commonValidation.StepUpAuthenticationProcessVerify',
    description: 'Auth process step-up error',
    defaultMessage: 'We are sorry, We cannot verify your identity, please report this problem to your IT helpdesk.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.VERIFY_ERROR}`]: {
    id: 'auth.commonValidation.AuthenticationProcessVerify',
    description: 'Auth process verify error',
    defaultMessage: 'We are sorry, We cannot verify your identity, please report this problem to your IT helpdesk.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.INACTIVE_IDENTITY}`]: {
    id: 'auth.commonValidation.InactiveIdentity',
    description: 'Auth process inactive identity error',
    defaultMessage: 'We are sorry, Your identity is not valid/locked/unknown, please report this problem to your IT helpdesk.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.LOCKED_IDENTITY}`]: {
    id: 'auth.commonValidation.LockedIdentity',
    description: 'Auth process locked identity error',
    defaultMessage: 'Your account has been locked. {permanentLock, select, permanent {Please contact the service center.} temporary {Please try again after {time}.} other {Please contact the service center.}}',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.UNKNOWN_IDENTITY}`]: {
    id: 'auth.commonValidation.UnknownIdentity',
    description: 'Auth process unknown identity error',
    defaultMessage: 'We are sorry, Your identity is unknown, please report this problem to your IT helpdesk.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.SCENARIO_INVALID}`]: {
    id: 'auth.commonValidation.AuthenticationScenarioInvalid',
    description: 'Auth process scenario invalid error',
    defaultMessage: 'We are sorry, the authorization method failed, please report this problem to your IT helpdesk.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.STEP_INITIALIZATION_FAILED}`]: {
    id: 'auth.commonValidation.AuthProcessStepInitialization',
    description: 'Auth process scenario initialization error',
    defaultMessage: 'We are sorry, the authorization cannot be re-initialised, please report this problem to your IT helpdesk.',
  },
  [`auth-${LIB_AUTH_PROCESS_ERROR_CODES.WRONG_STATUS}`]: {
    id: 'auth.commonValidation.AuthProcessWrongStatus',
    description: 'Auth process scenario initialization error',
    defaultMessage: 'Link is not valid or expired. Please, try again.',
  },
  specificInitializationFailed: {
    id: 'auth.commonValidation.specificInitializationFailed',
    description: 'Auth process initialization step error',
    defaultMessage: 'We are sorry about that, please report this problem to your IT helpdesk (error: {code}).',
  },
  ['MW.IdentityProvider.Session']: {
    id: 'auth.commonValidation.specificInitializationFailed',
    description: 'Auth process initialization step error',
    defaultMessage: 'We are sorry about that, please report this problem to your IT helpdesk (error: {code}).',
  },
})
