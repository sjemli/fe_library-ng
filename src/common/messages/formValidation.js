/* eslint-disable max-len */
import { defineMessages } from 'react-intl'

export default defineMessages({
  noMessageFound: {
    id: 'form.validation.noMessage',
    description: 'Note that we don\'t have a translation for this error code',
    defaultMessage: 'Something went wrong. Unfortunately, this is all we can say now.',
  },
  required: {
    id: 'form.validation.required',
    description: 'Required field in the form is empty',
    defaultMessage: 'Cannot be empty.',
  },
  isChecked: {
    id: 'form.validation.isChecked',
    description: 'Checkbox in form needs to be checked be valid',
    defaultMessage: 'You have to check this',
  },
  minLength: {
    id: 'form.validation.minLength',
    description: 'Field in the form requires certain minimum number of characters',
    defaultMessage: 'You have to provide at least {count} characters.',
  },
  maxLength: {
    id: 'form.validation.maxLength',
    description: 'Field in the form requires certain maximum number of characters',
    defaultMessage: 'You have to provide at most {count} characters.',
  },
  exactLength: {
    id: 'form.validation.exactLength',
    description: 'Field in the form requires certain number of characters',
    defaultMessage: 'You have to provide exactly {count} characters.',
  },
  longString: {
    id: 'form.validation.longString',
    description: 'Field in the form requires certain minimum number of characters',
    defaultMessage: 'You have to provide at least 3 characters.',
  },
  isPhoneNumber: {
    id: 'form.validation.isPhoneNumber',
    description: 'Field in the form is not a phone number',
    defaultMessage: 'Not a valid phone number.',
  },
  isEmail: {
    id: 'form.validation.isEmail',
    description: 'Field in the form is not an email address',
    defaultMessage: 'Not a valid email address.',
  },
  isIrishIBAN: {
    id: 'form.validation.isIrishIBAN',
    description: 'Field in the form is not an irish IBAN',
    defaultMessage: 'You have to provide Irish IBAN.',
  },
  isDate: {
    id: 'form.validation.isDate',
    description: 'Field in the form is not a valid date',
    defaultMessage: 'Not a valid date.',
  },
  isDateObject: {
    id: 'form.validation.isDateObject',
    description: 'Field in the form is not a valid date',
    defaultMessage: 'Not a valid date.',
  },
  isDateRange: {
    id: 'form.validation.isDateRange',
    description: 'Field in the form is not a valid date range',
    defaultMessage: 'Not a valid date range.',
  },
  isDateRangeOptional: {
    id: 'form.validation.isDateRangeOptional',
    description: 'Field in the form is not a valid date',
    defaultMessage: 'Not a valid date range.',
  },
  isUpToToday: {
    id: 'form.validation.isUpToToday',
    description: 'Date value is not not in the past or on a current day',
    defaultMessage: 'The date needs to be in the past or today.',
  },
  isTodayOrAfter: {
    id: 'form.validation.isTodayOrAfter',
    description: 'Date value is today or greater',
    defaultMessage: 'The date cannot be in the past.',
  },
  isAfterDate: {
    id: 'form.validation.isAfterDate',
    description: 'Date value is not after {minDate}',
    defaultMessage: 'The date needs to be after {minDate}.',
  },
  isBeforeDate: {
    id: 'form.validation.isABeforeDate',
    description: 'Date value is not before {maxDate}',
    defaultMessage: 'The date needs to be before {maxDate}.',
  },
  isAfterOrSameDate: {
    id: 'form.validation.isAfterOrSameDate',
    description: 'Date value is not after {minDate}',
    defaultMessage: 'The date needs to be {minDate} or after.',
  },
  isBeforeOrSameDate: {
    id: 'form.validation.isBeforeOrSameDate',
    description: 'Date value is not before {maxDate}',
    defaultMessage: 'The date needs to be {maxDate} or before.',
  },
  isDateRangeAfterDate: {
    id: 'form.validation.isDateRangeAfterDate',
    description: 'Date values of date range are not after minDate',
    defaultMessage: 'The date needs to be after {minDate}.',
  },
  isDateRangeBeforeDate: {
    id: 'form.validation.isDateRangeBeforeDate',
    description: 'Date values of date range are not before maxDate',
    defaultMessage: 'The date needs to be before {maxDate}.',
  },
  isDateRangeAfterOrSameDate: {
    id: 'form.validation.isDateRangeAfterOrSameDate',
    description: 'Date values of date range are not after minDate',
    defaultMessage: 'The date needs to be {minDate} or after.',
  },
  isDateRangeBeforeOrSameDate: {
    id: 'form.validation.isDateRangeBeforeOrSameDate',
    description: 'Date values of date range are not before maxDate',
    defaultMessage: 'The date needs to be {maxDate} or before.',
  },
  isDateInRangeInclusive: {
    id: 'form.validation.isDateInRangeInclusive',
    description: 'Date value is not in range from {from} to {to},',
    defaultMessage: 'Value should be in range from {from} to {to}.',
  },
  isSameDate: {
    id: 'form.validation.isSameDate',
    description: 'Valide date with tested date is same',
    defaultMessage: 'The date cannot be {date}.',
  },
  isToday: {
    id: 'form.validation.isToday',
    description: 'Valide date with tested date is today',
    defaultMessage: 'The date should be today',
  },
  isSameAsOneOfDates: {
    id: 'form.validation.isSameAsOneOfDates',
    description: 'Validate date with list of date',
    defaultMessage: 'The date is not allowed.',
  },
  isAfterMinDate: {
    id: 'form.validation.isAfterMinDate',
    description: 'Date value is not after {minDate}',
    defaultMessage: 'The date needs to be after {minDate}.',
  },
  isNumber: {
    id: 'form.validation.isNumber',
    description: 'Not a valid number',
    defaultMessage: 'Not a valid number.',
  },
  isInteger: {
    id: 'form.validation.isInteger',
    description: 'Not a valid integer',
    defaultMessage: 'This value needs to be an integer.',
  },
  isNumberObject: {
    id: 'form.validation.isNumberObject',
    description: 'Not a valid number',
    defaultMessage: 'Not a valid number.',
  },
  isIntegerObject: {
    id: 'form.validation.isIntegerObject',
    description: 'Not a valid number',
    defaultMessage: 'Not a valid number.',
  },
  maxValue: {
    id: 'form.validation.maxValue',
    description: 'Field in the form requires to be less or equal to predefined value',
    defaultMessage: 'Entered value should be less or equal to {value}.',
  },
  minValue: {
    id: 'form.validation.minValue',
    description: 'Field in the form requires to have a value greater or equal to min value',
    defaultMessage: 'Entered value should be greater or equal to {value}.',
  },
  anyFieldRequired: {
    id: 'form.validation.anyFieldRequired',
    description: 'Form is required to have at least one any field filled-in',
    defaultMessage: 'You have to fill at least one field.',
  },
  isNumberInRangeInclusive: {
    id: 'form.validation.isNumberInRangeInclusive',
    description: 'Not a valid number',
    defaultMessage: 'Value should be in range from {0} to {1}.',
  },
  isPositiveValue: {
    id: 'form.validation.isPositiveValue',
    description: 'Field in the form requires to have a value greater than zero',
    defaultMessage: 'Entered value should be greater than zero.',
  },
  'allowedSpecialCharacters': {
    id: 'form.validation.allowedSpecialCharacters',
    description: 'Allowed chracter',
    defaultMessage: 'Please use only alphanumeric charactes and any of those: {allowedCharacters}',
  },
  'Object.Empty': {
    id: 'form.validation.Object.Empty',
    description: 'Required field in the form is empty',
    defaultMessage: 'Cannot be empty.',
  },
  'Date.TooLow': {
    id: 'form.validation.Date.TooLow',
    description: 'Error message: date is outside the valid interval',
    defaultMessage: 'Date is outside the valid interval.',
  },
  'Date.TooHigh': {
    id: 'form.validation.Date.TooHigh',
    description: 'Error message: date is outside the valid interval',
    defaultMessage: 'Date is outside the valid interval.',
  },
  'Date.InFuture': {
    id: 'form.validation.Date.InFuture',
    description: 'Error message: date is in the future when it should have been a past date',
    defaultMessage: 'The date cannot be in the future.',
  },
  'Date.InPast': {
    id: 'form.validation.Date.InPast',
    description: 'Error message: date is in the past when it should have been a future date',
    defaultMessage: 'The date cannot be in the past.',
  },
  'String.TooShort': {
    id: 'form.validation.String.TooShort',
    description: 'Error message: the value is too short',
    defaultMessage: 'The value is too short.',
  },
  'String.TooLong': {
    id: 'form.validation.String.TooLong',
    description: 'Error message: the value is too long',
    defaultMessage: 'The value is too long.',
  },
  'String.InvalidFormat': {
    id: 'form.validation.String.InvalidFormat',
    description: 'Error message: value is in the wrong format',
    defaultMessage: 'Value is in the wrong format.',
  },
  'Int.TooLow': {
    id: 'form.validation.Int.TooLow',
    description: 'Error message: the number is too low',
    defaultMessage: 'The value is too low.',
  },
  'Int.TooHigh': {
    id: 'form.validation.Int.TooHigh',
    description: 'Error message: the number is too high',
    defaultMessage: 'The value is too high.',
  },
  'Long.TooLow': {
    id: 'form.validation.Long.TooLow',
    description: 'Error message: the number is too low',
    defaultMessage: 'The value is too low.',
  },
  'Long.TooHigh': {
    id: 'form.validation.Long.TooHigh',
    description: 'Error message: the number is too high',
    defaultMessage: 'The value is too high.',
  },
  'BigDecimal.TooLow': {
    id: 'form.validation.BigDecimal.TooLow',
    description: 'Error message: the number is too low',
    defaultMessage: 'The value is too low.',
  },
  'BigDecimal.TooHigh': {
    id: 'form.validation.BigDecimal.TooHigh',
    description: 'Error message: the number is too high',
    defaultMessage: 'The value is too high.',
  },
  'Number.TooLow': {
    id: 'form.validation.Number.TooLow',
    description: 'Error message: the number is too low',
    defaultMessage: 'The value is too low.',
  },
  'Number.TooHigh': {
    id: 'form.validation.Number.TooHigh',
    description: 'Error message: the number is too high',
    defaultMessage: 'The value is too high.',
  },
  'Email.Invalid': {
    id: 'form.validation.Email.Invalid',
    description: 'Error message: email is not in a valid format',
    defaultMessage: 'This is not a valid email address.',
  },
  'CodeList.Invalid': {
    id: 'form.validation.CodeList.Invalid',
    description: 'Error message: invalid code (of any type)',
    defaultMessage: 'This is not a valid code.',
  },
  'Currency.Invalid': {
    id: 'form.validation.Currency.Invalid',
    description: 'Error message: invalid currency code',
    defaultMessage: 'The currency is not supported.',
  },
  'Phone.Invalid': {
    id: 'form.validation.Phone.Invalid',
    description: 'Error message: invalid phone format',
    defaultMessage: 'This is not a valid phone number.',
  },
  'AuthProcess.Step.WrongValue': {
    id: 'form.validation.AuthProcess.Step.WrongValue',
    description: 'Error message: wrong value sent in one of the authentication steps',
    defaultMessage: 'The code you entered is not correct.',
  },
  'Account.Number.Invalid': {
    id: 'form.validation.Account.Number.Invalid',
    description: 'Error message: account number format is not matching the country code',
    defaultMessage: 'Account number is not valid with the sort code.',
  },
  'Account.Not.Found': {
    id: 'form.validation.Account.NotFound',
    description: 'Error message: account is not in the database',
    defaultMessage: 'Account doesn\'t exist.',
  },
  'Swift.WrongFormat': {
    id: 'form.validation.Swift.WrongFormat',
    description: 'Error message: swift code is not in a valid format',
    defaultMessage: 'Swift code is not in the right format.',
  },
  'List.Empty': {
    id: 'form.validation.List.Empty',
    description: 'Error message: list, that needs at least one item, is empty',
    defaultMessage: 'At least one value is required.',
  },
  'PASSWORD_POLICY': {
    id: 'form.validation.password.weak',
    description: 'New password does not meet password policy',
    defaultMessage: 'Password is too weak.',
  },
  'FileUpload.TooBig': {
    id: 'form.validation.FileUpload.TooBig',
    description: 'User tried to upload file that exceeds our size limit',
    defaultMessage: 'File exceeds the maximum size.',
  },
  'isFullPhoneNumber': {
    id: 'form.validation.isFullPhoneNumber',
    description: 'User tried to save phone number without filling up both number and country code, or entered a non-number value',
    defaultMessage: 'This is not a valid phone number.',
  },
  'uploadError': {
    id: 'form.validation.uploadError',
    description: 'User tried to upload a file or files that are either too big, or have been moved from the disc',
    defaultMessage: 'There was an error while uploading. Either the file(s) is too big, or it could not be found.',
  },
  fieldsValidationError: {
    id: 'form.validation.fieldsValidationError',
    description: 'Fields validation error general message',
    defaultMessage: 'Form validation error. Check marked input fields.',
  },
  'IBAN.invalid': {
    id: 'form.validation.IBAN.invalid',
    description: 'User tried to set invalid IBAN',
    defaultMessage: 'IBAN is invalid.',
  },
  'phoneNumberParse': {
    id: 'form.validation.phoneNumberParse',
    description: 'Form validation error message',
    defaultMessage: 'Phone number is not possible.',
  },
  'phoneNumberNotPossible': {
    id: 'form.validation.phoneNumberNotPossible',
    description: 'Validation error - phone number not possible',
    defaultMessage: 'Phone number is not possible.',
  },
  'phoneNumberUnsupportedRegion': {
    id: 'form.validation.phoneNumberUnsupportedRegion',
    description: 'Validation error - phone number unsupported region',
    defaultMessage: 'Phone number is from denied country region.',
  },
  'MW.PhoneNumber.Parse': {
    id: 'form.validation.phoneNumberParse',
    description: 'Form validation error message',
    defaultMessage: 'Phone number is not possible.',
  },
  'MW.PhoneNumber.Taken': {
    id: 'form.validation.PhoneNumber.Taken',
    description: 'User tried to set a phone number to an already existing one',
    defaultMessage: 'This phone number is already in use.',
  },
  'MW.PhoneNumber.TooLong': {
    id: 'form.validation.phoneNumberTooLong',
    description: 'Form validation error message',
    defaultMessage: 'Phone number is too long.',
  },
  'MW.PhoneNumber.MissingInternationalPrefix': {
    id: 'form.validation.phoneNumberInternationalPrefix',
    description: 'Form validation error message',
    defaultMessage: 'Phone number international prefix is missing.',
  },
  'MW.PhoneNumber.NotANumber': {
    id: 'form.validation.phoneNumberNotANumber',
    description: 'Form validation error message',
    defaultMessage: 'Phone number is not a number.',
  },
  'MW.PhoneNumber.TooShort': {
    id: 'form.validation.phoneNumberTooShort',
    description: 'Form validation error message',
    defaultMessage: 'Phone number has too few numbers after international prefix.',
  },
  'PhoneNumber.Taken': {
    id: 'form.validation.PhoneNumber.Taken',
    description: 'User tried to set a phone number to an already existing one',
    defaultMessage: 'This phone number is already in use.',
  },
  isTime: {
    id: 'form.validation.time',
    description:' User tried to set time in invalid format',
    defaultMessage: 'Time is not in valid format',
  },
  isFileNameLongerThan: {
    id: 'form.validation.isFileNameLongerThan',
    description: 'User tried to choose a file with a too long name',
    defaultMessage: 'File name cannot be longer than {limit} characters',
  },
  isFilesAmountGreaterThan: {
    id: 'form.validation.isFilesAmountGreaterThan',
    description: 'User tried to choose more files than limit',
    defaultMessage: 'You can upload only {count, plural, one {1 file} other {# files}}',
  },
  formSaveConflict: {
    id: 'ldbLib.form.formSaveConflict',
    description: 'Edit form save conflict confirmation title',
    defaultMessage: 'Save conflict',
  },
  formSaveConflictMessage: {
    id: 'ldbLib.form.formSaveConflictMessage',
    description: 'Edit form save conflict confirmation message',
    defaultMessage: 'Uh, you were not fast enough and someone else has updated this page before you.',
  },
  formSaveConflictConfirmButton: {
    id: 'ldbLib.form.formSaveConflictConfirmButton',
    description: 'Edit form save conflict confirmation confirm button',
    defaultMessage: 'Reload page and lose changes',
  },
  formSaveConflictCancelButton: {
    id: 'ldbLib.form.formSaveConflictCancelButton',
    description: 'Edit form save conflict confirmation cancel button',
    defaultMessage: 'Close this message',
  },
  maxAllowedDecimals: {
    id: 'form.validation.maxAllowedDecimals',
    description: 'Field in the form requires to have only maximal number allowed decimals places',
    defaultMessage: 'Only {allowedDecimals} decimal places are allowed.',
  },
  validateByRegExp: {
    id: 'form.validation.validateByRegExp',
    description: 'The form field value must meet the desired pattern',
    defaultMessage: 'The value must be entered according to the desired pattern.',
  },
})
