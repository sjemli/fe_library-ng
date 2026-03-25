import { fromJS, List, Map } from 'immutable'

import { isPlainObject } from '@leveris/library-utils/object'
import { momentNow } from '@leveris/library-utils/time'

import {
  UW_APPLICATION_PROPS,
  UW_VIEW_PROVIDERS,
  UW_PROVIDER_PROPS,
  UW_CREDIT_HISTORY_PROVIDER_PROPS,
  UW_APPLICANT_PROFILE_PROVIDER_PROPS,
  UW_APPLICANT_INDIVIDUAL_NAME_PROPS,
  UW_APPLICANT_PARTY_INDIVIDUAL_PROPS,
  CODELISTS_PROPS,
} from '../constants'

/**
 * Determines whether provider name is calculation provider
 *
 * @param {string} providerName
 *
 * @returns {boolean}
 */
export const hasCalculationProviders = providerName => [
  UW_VIEW_PROVIDERS.CALCULATION_LTI,
  UW_VIEW_PROVIDERS.CALCULATION_NDI,
  UW_VIEW_PROVIDERS.CALCULATION_MSR,
].includes(providerName)

/**
 * Obtains application provider data
 *
 * @param {Immutable.Map} data
 * @param {string} providerName
 *
 * @returns {Immutable.Map}
 */
export const getApplicationProvider = (data = Map(), providerName) =>
  data
    .get(UW_APPLICATION_PROPS.VIEW_PROVIDERS_DATA, List())
    .find(
      provider => provider.get(UW_PROVIDER_PROPS.PROVIDER_NAME) === providerName,
      null,
      Map()
    )

/**
 * Obtains application provider index
 *
 * @param {Immutable.Map} data
 * @param {string} providerName
 *
 * @returns {Immutable.Map}
 */
export const getApplicationProviderIndex = (data, providerName) =>
  data
    .get(UW_APPLICATION_PROPS.VIEW_PROVIDERS_DATA, List())
    .findIndex(provider => provider.get(UW_PROVIDER_PROPS.PROVIDER_NAME) === providerName)

/**
 * Retrieves code list description for passed value
 *
 * @param {string} prop
 * @param {string} value
 * @param {Immutable.Map} codelists
 *
 * @returns {string}
 */
export const getCodelistsDescription = (prop, value, codelists = Map()) =>
  codelists.getIn(['PARTY-BO', prop, value, 'description'])

/**
 * Retrieves applicant full name
 *
 * @param {Immutable.Map} data
 * @param {Immutable.Map} codelists
 *
 * @returns {string}
 */
export const getApplicantFullName = (data, codelists) => {
  const birthName = data.getIn([
    UW_APPLICANT_PROFILE_PROVIDER_PROPS.PARTY_IDENT_INDIVIDUAL,
    UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.BIRTH_NAME,
  ])
  const birthNameInsert = data.getIn([
    UW_APPLICANT_PROFILE_PROVIDER_PROPS.PARTY_IDENT_INDIVIDUAL,
    UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.BIRTH_NAME_INSERT,
  ])

  return [
    getCodelistsDescription(
      CODELISTS_PROPS.SALUTATION,
      data.getIn([
        UW_APPLICANT_PROFILE_PROVIDER_PROPS.INDIVIDUAL_NAME,
        UW_APPLICANT_INDIVIDUAL_NAME_PROPS.SALUTATION,
      ]),
      codelists
    ),
    data.getIn([
      UW_APPLICANT_PROFILE_PROVIDER_PROPS.INDIVIDUAL_NAME,
      UW_APPLICANT_INDIVIDUAL_NAME_PROPS.FIRST_NAME,
    ]),
    data.getIn([
      UW_APPLICANT_PROFILE_PROVIDER_PROPS.INDIVIDUAL_NAME,
      UW_APPLICANT_INDIVIDUAL_NAME_PROPS.MIDDLE_NAME,
    ]),
    data.getIn([
      UW_APPLICANT_PROFILE_PROVIDER_PROPS.INDIVIDUAL_NAME,
      UW_APPLICANT_INDIVIDUAL_NAME_PROPS.INSERTS,
    ]),
    data.getIn([
      UW_APPLICANT_PROFILE_PROVIDER_PROPS.INDIVIDUAL_NAME,
      UW_APPLICANT_INDIVIDUAL_NAME_PROPS.SURNAME,
    ]),
    ...(birthName && birthNameInsert
      ? `(*${birthNameInsert} ${birthName})`
      : []
    ),
    data.getIn([
      UW_APPLICANT_PROFILE_PROVIDER_PROPS.INDIVIDUAL_NAME,
      UW_APPLICANT_INDIVIDUAL_NAME_PROPS.INITIALS,
    ]),
  ].join(' ')
}

/**
 * Calculates total income, expenses, etc.
 *
 * @param {Immutable.List} data
 *
 * @returns {number}
 */
export const calculateTotal = (data = List()) =>
  data.reduce((acc, entry = Map()) => acc + entry.get('value', 0), 0)

/**
 * Updates application credit history provider data in state
 *
 * @param {Immutable.Map} state
 * @param {Object} payload
 *
 * @returns {Immutable.Map}
 */
export const updateApplicationCreditHistory = (state = Map(), payload = {}) => {
  const data = state.get('data', Map())
  const index = getApplicationProviderIndex(data, UW_VIEW_PROVIDERS.EXPERIAN_CREDIT_HISTORY)
  return index !== -1 && isPlainObject(payload.data)
    ? state.mergeIn(
      ['data', UW_APPLICATION_PROPS.VIEW_PROVIDERS_DATA, index, UW_PROVIDER_PROPS.DATA],
      fromJS({
        [UW_CREDIT_HISTORY_PROVIDER_PROPS.EXPERIAN_FULL_INFO]: payload.data,
        [UW_CREDIT_HISTORY_PROVIDER_PROPS.VALID_FROM]: momentNow(),
      })
    )
    : state
}
