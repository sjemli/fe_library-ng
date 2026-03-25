import { callApi } from '@leveris/platform-api'
import { List } from 'immutable'

import {
  postConsentDefinitionsSearch as publicSearch,
  postConsentDefinitionsBatchGet as publicBatchGet,
} from '@leveris/endpoints-mw-consent-ib-consent-public-ib'
import {
  postConsentDefinitionsSearch as privateSearch,
  postConsentDefinitionsBatchGet as privateBatchGet,
} from '@leveris/endpoints-mw-consent-ib-consent-private-ib'

import {
  IB_TAC_SEARCH_CONSENTS_REQUEST,
  IB_TAC_SEARCH_CONSENTS_SUCCESS,
  IB_TAC_SEARCH_CONSENTS_ERROR,
  IB_TAC_GET_CONSENTS_REQUEST,
  IB_TAC_GET_CONSENTS_SUCCESS,
  IB_TAC_GET_CONSENTS_ERROR,
} from './constants'

/**
 * Get consents public
 * @param {Array} id
 * @return {Object}
 */
export const getConsentsPublic = (
  id = [],
) => callApi({
  endpoint: publicBatchGet,
  actions: {
    request: IB_TAC_GET_CONSENTS_REQUEST,
    success: IB_TAC_GET_CONSENTS_SUCCESS,
    error: IB_TAC_GET_CONSENTS_ERROR,
  },
  body: {
    id,
  },
})

/**
 * Get consents private
 * @param {Array} id
 * @return {Object}
 */
export const getConsentsPrivate = (
  id = [],
) => callApi({
  endpoint: privateBatchGet,
  actions: {
    request: IB_TAC_GET_CONSENTS_REQUEST,
    success: IB_TAC_GET_CONSENTS_SUCCESS,
    error: IB_TAC_GET_CONSENTS_ERROR,
  },
  body: {
    id,
  },
})

/**
 * Search consents public
 * @param {Immutable.list} codes
 * @return {Object}
 */
export const searchConsentsPublic = (
  codes = List(),
) => callApi({
  endpoint: publicSearch,
  actions: {
    request: IB_TAC_SEARCH_CONSENTS_REQUEST,
    success: [
      IB_TAC_SEARCH_CONSENTS_SUCCESS,
      (payload = {}) => getConsentsPublic(payload.id),
    ],
    error: IB_TAC_SEARCH_CONSENTS_ERROR,
  },
  body: {
    filter: {
      codes: codes.toJS(),
      status: 'ACTIVE',
    },
  },
})

/**
 * Search consents private
 * @param {Immutable.list} codes
 * @return {Object}
 */
export const searchConsentsPrivate = (
  codes = List(),
) => callApi({
  endpoint: privateSearch,
  actions: {
    request: IB_TAC_SEARCH_CONSENTS_REQUEST,
    success: [
      IB_TAC_SEARCH_CONSENTS_SUCCESS,
      (payload = {}) => getConsentsPrivate(payload.id),
    ],
    error: IB_TAC_SEARCH_CONSENTS_ERROR,
  },
  body: {
    filter: {
      codes: codes.toJS(),
      status: 'ACTIVE',
    },
  },
})
