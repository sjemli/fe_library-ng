import { Map, OrderedMap, List, fromJS } from 'immutable'

import {
  listToIndexedMap,
} from '@leveris/library-utils/immutableUtils'
import {
  getInitialApiState,
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
} from '@leveris/library-utils/reducer'

import {
  AS_LOCALISATION_LANGUAGE,
} from '@leveris/platform-i18n/IntlProvider'

import {
  LIB_GET_CODELIST_LEGACY_REQUEST,
  LIB_GET_CODELIST_LEGACY_SUCCESS,
  LIB_GET_CODELIST_LEGACY_ERROR,
  AS_CODELISTS_PREFIX,
} from './constants'

const initialState = getInitialApiState(AS_CODELISTS_PREFIX).merge(fromJS({
  lists: {},
  queue: {},
}))

export const REDUCER_NAME = 'codelists'

/**
 * Shared Agendas Redux subtree reducer
 *
 * @param {Immutable.Map} state - store subtree
 * @param {Object} action - redux action
 *
 * @returns {Immutable.Map} new store subtree
 */
export default (state = initialState, { type, payload, service }) => {

  if (type === LIB_GET_CODELIST_LEGACY_REQUEST) {
    return getRequestingApiState(state, AS_CODELISTS_PREFIX)
      .setIn(['queue', service], true)
  }

  if (type === LIB_GET_CODELIST_LEGACY_SUCCESS) {
    let codelists = state.get('lists')
    const codelistPayload = List(payload)

    codelists = codelists.set(service, codelistPayload.reduce((reduced, data) => {

      const codelistName = data.code
      const indexedData = listToIndexedMap(fromJS(data.data), 'code', OrderedMap())

      return reduced.set(codelistName, indexedData)
    }, state.get(service, Map())))

    state = state.set('queue', state.get('queue').delete(service))
    return getLoadedApiState(state, AS_CODELISTS_PREFIX)
      .mergeDeepIn(['lists'], codelists)
  }

  if (type === LIB_GET_CODELIST_LEGACY_ERROR) {
    return getErrorApiState(state, AS_CODELISTS_PREFIX)
  }

  if (type === AS_LOCALISATION_LANGUAGE) {
    return initialState
  }

  return state
}
