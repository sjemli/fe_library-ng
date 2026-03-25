/**
 * Enum of all known auth detail code
 * USERNAME - Basic user identification.
 * LDAPUSERNAME - LDAP static password.
 * PWD - Basic static password.
 * LDAPPWD - LDAP static password.
 * SMS - SMS code.
 * EMAIL - E-mail link.
 * DEVICE_ID - Device ID.
 * DEVICE_SECRET - Device secret.
 * FOUR_FINGER - Four-finger identification.
 * @enum {string}
 */
export const LIB_AUTH_DETAIL_TYPE = {
  USERNAME: 'USERNAME',
  LDAPUSERNAME: 'LDAPUSERNAME',
  PWD: 'PASSWORD',
  LDAPPWD: 'LDAPPWD',
  SMS: 'SMS',
  EMAIL: 'EMAIL',
  DEVICE_ID: 'DEVICE_ID',
  DEVICE_SECRET: 'DEVICE_SECRET',
  FOUR_FINGER: 'FOUR_FINGER',
  OAUTH: 'OAUTH',
}

/**
 * Validate auth step result state
 * NEXT_STEP: Need next step
 * FINISH: Scenario finished
 * @enum {string}
 */
export const LIB_AUTH_PROCESS_STATUS = {
  IN_PROGRESS: 'IN_PROGRESS',
  FINISH: 'FINISHED',
  CREATED: 'CREATED',
}

/**
 * Validation code
 * @enum {string}
 */
export const LIB_AUTH_PROCESS_ERROR_CODES = {
  PROCESS_ERROR: 'MW.Auth.AuthProcess',
  PROCESS_EXPIRED: 'MW.Auth.AuthProcessExpired',
  STEP_VERIFICATION_FAILED: 'MW.Auth.AuthProcessStepVerification',
  STEP_INITIALIZATION_FAILED: 'MW.Auth.AuthProcessStepInitialization',
  STEPUP_PROCESS_VERIFY_FAILED: 'MW.Auth.StepUpAuthenticationProcessVerify',
  VERIFY_ERROR: 'MW.Auth.AuthenticationProcessVerify',
  WRONG_STATUS: 'MW.Auth.AuthProcessWrongStatus',
  INACTIVE_IDENTITY: 'MW.Auth.InactiveIdentity',
  LOCKED_IDENTITY: 'MW.Auth.LockedIdentity',
  UNKNOWN_IDENTITY: 'MW.Auth.UnknownIdentity',
  SCENARIO_INVALID: 'MW.Auth.AuthenticationScenarioInvalid',
  CREATE_FAILED: 'MW.Auth.AuthenticationProcessCreate',
  MISSING_INPUT_FOR_SECURITY_DETAIL: 'MW.Auth.MissingInputForSecurityDetail',
}

/**
 * All known auth scenario codes
 * @enum {string}
 */
export const LIB_AUTH_SCENARIO_CODES = {
  SMS: 'SMS',
  PWD: 'PWD',
  PWD_SMS: 'PWD_SMS',
  USR_PWD: 'USR_PWD',
  OAUTH: 'OAUTH',
  USR_EMAIL: 'USR_EMAIL',
}

/**
 * All known verify step error codes
 */
export const LIB_AUTH_VERIFY_STEP_ERROR_CODES = {
  OTP_CODE_EXPIRED: 'OTP_CODE_EXPIRED',
  VERIFICATION_ATTEMPTS_EXCEEDED: 'VERIFICATION_ATTEMPTS_EXCEEDED',
  WRONG_CREDENTIALS: 'WRONG_CREDENTIALS',
  MISSING_INPUT_FOR_SECURITY_DETAIL: 'MISSING_INPUT_FOR_SECURITY_DETAIL',
  SECURITY_DETAIL_LOCKED: 'SECURITY_DETAIL_LOCKED',
  IDENTITY_LOCKED: 'IDENTITY_LOCKED',
}

/**
 * All known hint options
 */
export const LIB_AUTH_HINTS = {
  EXPIRATION_TIME: 'expirationTimeInSeconds',
  NEXT_SEND: 'nextSendInSeconds',
  MAX_ATTEMPTS: 'maxAttempts',
  REMAINING_ATTEMTPS: 'remainingAttempts',
  CONTACT: 'contact',
  OAUTH_LOGIN_URL: 'oauthLoginUrl',
}

/**
 * First step initialization types
 */
export const LIB_AUTH_FIRST_STEP_INITIALIZATION_TYPE = {
  NO_INITIALIZATION: 'NO_INITIALIZATION',
  INITIALIZATION: 'INITIALIZATION',
}
