import { defineMessages } from 'react-intl'
import { ONBOARDING_FAILED_TASKS_REASON_CODES } from '../constants/tasks'

export default defineMessages({
  [ONBOARDING_FAILED_TASKS_REASON_CODES.FAILED_WITH_NO_CIF_ADDRESS]: {
    id: 'ldb.taskReason.failedNoCifAddress',
    description: 'Onboarding case log reason message',
    defaultMessage: 'No match result, not usable address',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.FAILED]: {
    id: 'ldb.taskReason.failed',
    description: 'Onboarding case log reason message',
    defaultMessage: 'No match result',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.SUCCESS_WITH_NO_ADDRESS]: {
    id: 'ldb.taskReason.successNoAddress',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Missing cleansed address',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.FAILED_WITH_NO_ADDRESS]: {
    id: 'ldb.taskReason.failedNoAddress',
    description: 'Onboarding case log reason message',
    defaultMessage: 'No match result, missing cleansed address',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.SUCCESS_WITH_NO_CIF_ADDRESS]: {
    id: 'ldb.taskReason.successNoCifAddress',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Not usable address',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.FAILED_WITH_NO_CIF_ADDRESS]: {
    id: 'ldb.taskReason.failedNoCifAddress',
    description: 'Onboarding case log reason message',
    defaultMessage: 'No match result, not usable address',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.ISSUE_DATE_MISSING]: {
    id: 'ldb.taskReason.issueDateMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Issue date is missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.COUNTRY_MISSING]: {
    id: 'ldb.taskReason.countryMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Extracted country is missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.COUNTRY_AND_RESIDENCE_NOT_MATCHED]: {
    id: 'ldb.taskReason.countryResidenceNotMatched',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Extracted country and Residence country not matched',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.ADDRESS_LINE_MISSING]: {
    id: 'ldb.taskReason.addressLineMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Address line is missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.POSTCODE_MISSING]: {
    id: 'ldb.taskReason.postcodeMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Postcode is missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.REQUIRED_POA_DOCUMENT_NOT_RETRIEVED]: {
    id: 'ldb.taskReason.poaDocumentNotRetrieved',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Required POA document was not retrieved',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.REQUIRED_POI_DOCUMENT_NOT_RETRIEVED]: {
    id: 'ldb.taskReason.poiDocumentNotRetrieved',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Required POI document was not retrieved',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.EXPIRATION_DATE_MISSING]: {
    id: 'ldb.taskReason.expirationDateMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Expiration date is missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.DOB_MISSING]: {
    id: 'ldb.taskReason.dobMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'DOB is missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.INCORRECT_NAME_EXTRACTION]: {
    id: 'ldb.taskReason.incorrectNameExtraction',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Incorrect name extraction',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.EXPIRED_DOCUMENT]: {
    id: 'ldb.taskReason.expiredDocument',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Expired document',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.IDENTIFY_VERIFICATION_NO_MATCH]: {
    id: 'ldb.taskReason.identifyVerificationNoMatch',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Identify verification - no match',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.IDENTIFY_VERIFICATION_NOT_POSSIBLE]: {
    id: 'ldb.taskReason.identifyVerificationNotPossible',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Identify verification is not possible',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.UNABLE_TO_VERIFY_DOCUMENT]: {
    id: 'ldb.taskReason.unableDocumentVerification',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Unable to verify document',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.DOCUMENT_VERIFICATION_FAILED]: {
    id: 'ldb.taskReason.docVerificationFailed',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Document verification failed',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.DOCUMENT_IS_FAKE]: {
    id: 'ldb.taskReason.docFake',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Document is fake',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.FIRST_NAME_MISSING]: {
    id: 'ldb.taskReason.firstNameMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'FirstName missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.SURNAME_MISSING]: {
    id: 'ldb.taskReason.surNameMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'SurName missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.CITY_MISSING]: {
    id: 'ldb.taskReason.cityMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'City is missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.ISSUE_DATE_NOT_VALID]: {
    id: 'ldb.taskReason.issueDateNotValid',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Document is too old',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.NO_MATCH]: {
    id: 'ldb.taskReason.noMatch',
    description: 'Onboarding case log reason message',
    defaultMessage: 'No match result',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.FAILED_ADDRESS_NOT_OBTAINED]: {
    id: 'ldb.taskReason.addressNotObtained',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Missing address',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.FAILED_ADDRESS_NOT_SAVED]: {
    id: 'ldb.taskReason.addressNotSaved',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Not usable address',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.NAME_MISSING]: {
    id: 'ldb.taskReason.nameMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Customer name is missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.NO_POA_DOCUMENT_UPLOADED]: {
    id: 'ldb.taskReason.noPoaDocumentUpload',
    description: 'Onboarding case log reason message',
    defaultMessage: 'No POA document uploaded',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.NO_ID_DOCUMENT_UPLOADED]: {
    id: 'ldb.taskReason.noIdDocumentUploaded',
    description: 'Onboarding case log reason message',
    defaultMessage: 'No ID document uploaded',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.SCAN_RESULT_NOT_AVAILABLE]: {
    id: 'ldb.taskReason.scanResultNotAvailable',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Service provider callback was not retrieved/scan result is not available',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.NOT_VERIFIED_ADDRESS]: {
    id: 'ldb.taskReason.notVerifiedAddress',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Not verified address',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.NOT_CLEANSED_ADDRESS]: {
    id: 'ldb.taskReason.notCleansedAddress',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Not cleansed address',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.MINIMUM_AGE_NOT_REACHED]: {
    id: 'ldb.taskReason.minimumAgeNotReached',
    description: 'Onboarding case log reason message',
    defaultMessage: 'The prospect does not reached the minimal age',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.ISSUING_COUNTRY_MISSING]: {
    id: 'ldb.taskReason.issuingCountryMissing',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Issuing country is missing',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.REQUEST_TO_THIRD_PARTY_FAILED]: {
    id: 'ldb.taskReason.requestToThirdPartyFailed',
    description: 'Onboarding case log reason message',
    defaultMessage: 'Request to third party failed',
  },
  [ONBOARDING_FAILED_TASKS_REASON_CODES.KYC_AML_SYSTEM_CHECK_CREATE]: {
    id: 'ldb.taskReason.kycAmlSystemCheckCreate',
    description: 'Onboarding case log reason message',
    defaultMessage: 'KYC/AML system update check',
  },
})
