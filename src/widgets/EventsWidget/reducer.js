import { fromJS, Map } from 'immutable'

import {
  getInitialApiState,
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
} from '@leveris/library-utils/reducer'

import {
  LIB_EVENTS_WIDGET_GET_EVENT_TYPES_REQUEST,
  LIB_EVENTS_WIDGET_GET_EVENT_TYPES_SUCCESS,
  LIB_EVENTS_WIDGET_GET_EVENT_TYPES_ERROR,
  LIB_EVENTS_WIDGET_GET_EVENT_TYPES_RESET,
} from './constants'

const initialState = fromJS({
  types: {},
})

export const REDUCER_NAME = 'gen_events_widget'

/**
 * Events reducer
 * @param {Immutable.Map} state
 * @param {Object} action
 * @return {Immutable.Map}
 */
export default (state = initialState, action) => {
  const {
    type,
    payload = {},
    entityType,
  } = action

  const entityTypesPath = [ 'types', entityType ]

  if (type === LIB_EVENTS_WIDGET_GET_EVENT_TYPES_REQUEST) {
    const entityTypeState = state.getIn(entityTypesPath, getInitialApiState())
    return state.setIn(entityTypesPath, getRequestingApiState(entityTypeState))
  }

  if (type === LIB_EVENTS_WIDGET_GET_EVENT_TYPES_SUCCESS) {
    return state.updateIn(
      entityTypesPath,
      entityTypeState =>
        getLoadedApiState((entityTypeState || getInitialApiState())
          .merge({
            data: (Array.isArray(payload.data) ? payload.data : []).reduce(
              (acc, item) => acc.set(item.code, item.name),
              Map()
            ),
          })
        )
    )
  }

  if (type === LIB_EVENTS_WIDGET_GET_EVENT_TYPES_ERROR) {
    return state.updateIn(
      entityTypesPath,
      entityTypeState => getErrorApiState(entityTypeState || getInitialApiState())
    )
  }

  if (type === LIB_EVENTS_WIDGET_GET_EVENT_TYPES_RESET) {
    return state.deleteIn(entityTypesPath)
  }

  return state
}

