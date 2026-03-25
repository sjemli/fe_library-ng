import { List, Map } from 'immutable'

import { getInterestRate, getLoanPartRateType } from './rateSets/utils'
import {
  UW_LOAN_DETAILS_PROPS,
  UW_REQUESTED_LOAN_PROVIDER_PROPS,
  CODELISTS_PROPS,
  UW_APPLICANT_BUSINESS_NAME_PROPS,
  UW_APPLICANT_INDIVIDUAL_NAME_PROPS,
  UW_APPLICANT_LEGAL_TYPES,
  UW_APPLICANT_PARTY_BUSINESS_PROPS,
  UW_APPLICANT_PARTY_INDIVIDUAL_PROPS,
  UW_APPLICANT_PROFILE_PROVIDER_PROPS,
} from './constants'
import {
  getApplicantFullName,
  getCodelistsDescription,
} from './providers/utils'

/**
 * Obtains requested loan part data
 *
 * @param {Immutable.Map} data
 * @param {Object} rateSets
 *
 * @returns {Object}
 */
export const parseRequestedLoanData = (data, rateSets) => {
  const loanDetails = data.get(UW_REQUESTED_LOAN_PROVIDER_PROPS.LOAN_DETAILS, Map())
  const ltv = loanDetails.get(UW_LOAN_DETAILS_PROPS.LTV)
  const drawdown = data.get(UW_REQUESTED_LOAN_PROVIDER_PROPS.DRAWDOWN, Map())
  const bankAccountDetails = data.get(UW_REQUESTED_LOAN_PROVIDER_PROPS.BANK_ACCOUNT_DETAILS, Map())
  const payment = data.get(UW_REQUESTED_LOAN_PROVIDER_PROPS.PAYMENT, Map())
  const loanParts = data
    .get(UW_REQUESTED_LOAN_PROVIDER_PROPS.LOAN_PARTS, List())
    .map(loanPart => {
      const rateType = getLoanPartRateType(loanPart)
      const interestRate = getInterestRate(loanPart, rateSets, ltv, rateType)
      return loanPart.merge({
        rate: rateType,
        interestRate,
      })
    })

  return {
    loanDetails,
    drawdown,
    bankAccountDetails,
    payment,
    loanParts,
  }
}

/**
 * Obtains applicant data
 *
 * @param {Immutable.Map} data
 * @param {Immutable.Map} codelists
 *
 * @returns {Object}
 */
export const parseApplicantData = (data, codelists) => {
  const applicantLegalType = data.get(UW_APPLICANT_PROFILE_PROVIDER_PROPS.LEGAL_TYPE)

  const personalInformation = applicantLegalType === UW_APPLICANT_LEGAL_TYPES.BUSINESS
    ? Map({
      [UW_APPLICANT_PARTY_BUSINESS_PROPS.NAME]:
        data.getIn([
          UW_APPLICANT_PROFILE_PROVIDER_PROPS.BUSINESS_NAME,
          UW_APPLICANT_BUSINESS_NAME_PROPS.NAME,
        ]),
      [UW_APPLICANT_PARTY_BUSINESS_PROPS.ORGANIZATION_LEGAL_FORM]:
        getCodelistsDescription(
          CODELISTS_PROPS.LEGAL_TYPE,
          data.getIn([
            UW_APPLICANT_PROFILE_PROVIDER_PROPS.PARTY_IDENT_BUSINESS,
            UW_APPLICANT_PARTY_BUSINESS_PROPS.ORGANIZATION_LEGAL_FORM,
          ]),
          codelists
        ),
    })
    : Map({
      [UW_APPLICANT_INDIVIDUAL_NAME_PROPS.FULL_NAME]:
        getApplicantFullName(data, codelists),
      [UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.GENDER]:
        getCodelistsDescription(
          CODELISTS_PROPS.GENDER,
          data.getIn([
            UW_APPLICANT_PROFILE_PROVIDER_PROPS.PARTY_IDENT_INDIVIDUAL,
            UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.GENDER,
          ]),
          codelists,
        ),
      [UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.BIRTH_DATE]:
        data.getIn([
          UW_APPLICANT_PROFILE_PROVIDER_PROPS.PARTY_IDENT_INDIVIDUAL,
          UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.BIRTH_DATE,
        ]),
      [UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.NATIONALITY]:
        getCodelistsDescription(
          CODELISTS_PROPS.COUNTRY,
          data.getIn([
            UW_APPLICANT_PROFILE_PROVIDER_PROPS.PARTY_IDENT_INDIVIDUAL,
            UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.NATIONALITY,
          ]),
          codelists,
        ),
      [UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.MARITAL_STATUS]:
        getCodelistsDescription(
          CODELISTS_PROPS.MARITAL_STATUS,
          data.getIn([
            UW_APPLICANT_PROFILE_PROVIDER_PROPS.PARTY_IDENT_INDIVIDUAL,
            UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.MARITAL_STATUS,
          ]),
          codelists
        ),
    })

  const residency = Map({
    [UW_APPLICANT_PROFILE_PROVIDER_PROPS.ADDRESS]:
      data.get(UW_APPLICANT_PROFILE_PROVIDER_PROPS.ADDRESS),
    [UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.RESIDENCY]:
      getCodelistsDescription(
        CODELISTS_PROPS.COUNTRY,
        data.getIn([
          UW_APPLICANT_PROFILE_PROVIDER_PROPS.PARTY_IDENT_INDIVIDUAL,
          UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.RESIDENCY,
        ]),
        codelists,
      ),
  })

  const contactInformation = Map({
    [UW_APPLICANT_PROFILE_PROVIDER_PROPS.EMAIL]:
      data.get(UW_APPLICANT_PROFILE_PROVIDER_PROPS.EMAIL),
    [UW_APPLICANT_PROFILE_PROVIDER_PROPS.PHONE]:
      data.get(UW_APPLICANT_PROFILE_PROVIDER_PROPS.PHONE),
  })

  return {
    personalInformation,
    applicantLegalType,
    residency,
    contactInformation,
  }
}
