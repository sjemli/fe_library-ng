export const IB_TAC_SEARCH_CONSENTS_REQUEST = 'IB_TAC_SEARCH_CONSENTS_REQUEST'
export const IB_TAC_SEARCH_CONSENTS_SUCCESS = 'IB_TAC_SEARCH_CONSENTS_SUCCESS'
export const IB_TAC_SEARCH_CONSENTS_ERROR = 'IB_TAC_SEARCH_CONSENTS_ERROR'
export const IB_TAC_GET_CONSENTS_REQUEST = 'IB_TAC_GET_CONSENTS_REQUEST'
export const IB_TAC_GET_CONSENTS_SUCCESS = 'IB_TAC_GET_CONSENTS_SUCCESS'
export const IB_TAC_GET_CONSENTS_ERROR = 'IB_TAC_GET_CONSENTS_ERROR'
export const IB_TAC_RESET_CONSENTS = 'IB_TAC_RESET_CONSENTS'

export const SEARCH_API_PREFIX = 'search'

export const STEP_PARAMS_PROPS = {
  CODE: 'code',
  STRING_LIST: 'stringList',
}

export const CONSENT_PROPS = {
  TYPE: 'type',
  CODE: 'code',
  NAME: 'name',
  DESCRIPTION: 'description',
  ID_CONSENT_DEFINITION: 'idConsentDefinition',
  DEFAULT_VALUE: 'defaultValue',
  REQUIRED_FOR_CUSTOMER: 'requiredForCustomer',
}

export const STEP_PARAM_PROPS = {
  CODE: 'code',
  STRING_LIST: 'stringList',
}

export const DEFAULT_VALUES = {
  YES: 'Yes',
  NO: 'No',
  OPT_IN: 'Opt-in',
}

export const VALUES = {
  YES: 'true',
  NO: 'false',
}

export const DEFAULT_VALUE_OPTIONS = [
  {
    label: DEFAULT_VALUES.OPT_IN,
    value: DEFAULT_VALUES.OPT_IN,
  },
  {
    label: DEFAULT_VALUES.YES,
    value: VALUES.YES,
  },
  {
    label: DEFAULT_VALUES.NO,
    value: VALUES.NO,
  },
]

export const INITIAL_VALUES = {
  [DEFAULT_VALUES.OPT_IN]: DEFAULT_VALUES.OPT_IN,
  [DEFAULT_VALUES.YES]: VALUES.YES,
  [DEFAULT_VALUES.NO]: VALUES.NO,
}
