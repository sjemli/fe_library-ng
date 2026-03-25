import { Map, OrderedMap, fromJS } from 'immutable'

import {
  listToIndexedMap,
} from '@leveris/library-utils/immutableUtils'
import {
  getInitialApiState,
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
  handleActions,
} from '@leveris/library-utils/reducer'

import {
  AS_LOCALISATION_LANGUAGE,
} from '@leveris/platform-i18n/IntlProvider'

import {
  LIB_GET_CODELIST_REQUEST,
  LIB_GET_CODELIST_SUCCESS,
  LIB_GET_CODELIST_ERROR,
  LIB_GET_CODELIST_RESET,
} from './constants'

const initialState = fromJS({
  lists: {},
  queue: {},
})

export const REDUCER_NAME = 'lib-codelists'

const reducers = {
  [LIB_GET_CODELIST_REQUEST]: (state, { name }) => state
    .updateIn(['lists', name, 'apiState'], (apiState = Map()) => getRequestingApiState(apiState))
    .setIn(['queue', name], true),
  [LIB_GET_CODELIST_SUCCESS]: (state, { name, payload }) => {
    state = state.set('queue', state.get('queue').delete(name))
    return state
      .updateIn(
        ['lists', name, 'apiState'],
        (apiState = Map()) => getLoadedApiState(apiState)
      )
      .setIn(['lists', name, 'data'], listToIndexedMap(fromJS(payload.data), 'code', OrderedMap()))
  },
  [LIB_GET_CODELIST_ERROR]: (state, { name }) => state
    .updateIn(['lists', name, 'apiState'], (apiState = Map()) => getErrorApiState(apiState)),
  [LIB_GET_CODELIST_RESET]: (state, { name }) => state
    .updateIn(['lists', name, 'apiState'], () => getInitialApiState())
    .setIn(['lists', name, 'data'], undefined),
  [AS_LOCALISATION_LANGUAGE]: () => initialState,
}

export default handleActions(reducers, initialState)
