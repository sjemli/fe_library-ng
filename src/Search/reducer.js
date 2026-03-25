import { fromJS, OrderedMap, List, Map } from 'immutable'

import { RESET_STORE } from '@leveris/library-common/constants/actions'
import { generateKey } from '@leveris/library-utils/math'

import {
  LIB_SEARCH_STATE_RESET,
  LIB_SEARCH_ADD_SEARCH_INSTANCE,
  LIB_SEARCH_REMOVE_SEARCH_INSTANCE,
  LIB_SEARCH_GET_IDS_REQUEST,
  LIB_SEARCH_GET_IDS_SUCCESS,
  LIB_SEARCH_GET_IDS_ERROR,
  LIB_SEARCH_GET_RESULTS_REQUEST,
  LIB_SEARCH_GET_RESULTS_SUCCESS,
  LIB_SEARCH_GET_RESULTS_ERROR,
  LIB_SEARCH_SET_NONE_FOUND,
  LIB_SEARCH_RESET_SEARCH_INSTANCE,
  LIB_SEARCH_SET_SUBMIT_AVAILABILITY,
  LIB_SEARCH_SAVE_INSTANCE_FILTERS,
  LIB_SEARCH_CLEAR_SAVED_INSTANCE_FILTERS,
  LIB_SEARCH_UPDATE_RESULT,
  LIB_SEARCH_REMOVE_RESULT,
} from './constants'

const initialInstanceState = fromJS({
  searching: false,
  searched: false,
  initial: true,
  error: false,
  submitAvailable: false,
  ids: [],
  result: [],
  limitExceeded: false,
  lazyLoading: false,
})

const initialState = fromJS({
  instances: OrderedMap(),
  instancesFilters: Map(),
})

export const REDUCER_NAME = 'searchReducer'

/**
 * Reset instance filters
 * @param {Immutable.Map} state
 * @param {string} searchName
 * @returns {Immutable.Map}
 */
const resetInstanceFilters = (state, searchName) => {
  if (searchName) {
    return state.deleteIn([ 'instancesFilters', searchName ])
  }
  return state.set('instancesFilters', initialState.get('instancesFilters'))
}

/**
 * Search reducer
 *
 * @param {Immutable.Map} state
 * @param {Object} action
 *
 * @return {Immutable.Map}
 */
export const searchReducer = (state = initialState, action) => {

  const {
    type,
    payload = {},
  } = action

  const {
    id,
    params,
    data,
    submitAvailable,
    filterValues,
  } = payload

  // this is intentional as params might be null and
  // destructuralisation compares to undefined only
  const {
    maxItemsApplied,
  } = params || {}

  const searchName = action.searchName || payload.searchName

  const instancePath = [ 'instances', searchName ]

  switch (type) {

    case LIB_SEARCH_STATE_RESET:
    case RESET_STORE:
      return initialState

    case LIB_SEARCH_ADD_SEARCH_INSTANCE:
      return state.setIn(instancePath, initialInstanceState
        .set('searchName', searchName)
        .set('uniqueKey', generateKey())
      )

    case LIB_SEARCH_REMOVE_SEARCH_INSTANCE:
      return state.deleteIn(instancePath)

    case LIB_SEARCH_GET_IDS_REQUEST:
      return state.mergeIn(instancePath, {
        searching: true,
        error: false,
        result: List(),
        ids: List(),
        limitExceeded: false,
      })

    case LIB_SEARCH_GET_IDS_SUCCESS:
      return state.mergeIn(instancePath, {
        ids: List(id),
        limitExceeded: maxItemsApplied,
        searched: true,
      })

    case LIB_SEARCH_GET_IDS_ERROR:
      return state.mergeIn(instancePath, {
        searching: false,
        error: true,
      })

    case LIB_SEARCH_GET_RESULTS_REQUEST:
      return state.mergeIn(instancePath, {
        searching: true,
        result: List(),
      })

    case LIB_SEARCH_GET_RESULTS_SUCCESS: {
      const ids = state.getIn([...instancePath, 'ids'], List())
      const stateResult = state.getIn([...instancePath, 'result'], List())
      const result = stateResult.concat(fromJS(data))
      const stateUniqueKey = state.getIn([...instancePath, 'uniqueKey'])
      const actionUniqueKey = action.uniqueKey

      if (!Object.is(stateUniqueKey, actionUniqueKey)) {
        return state
      }

      return state.mergeIn(instancePath, {
        result,
        searching: false,
        searched: true,
        error: false,
        initial: false,
        lazyLoading: ids.size > result.size,
      })
    }

    case LIB_SEARCH_GET_RESULTS_ERROR:
      return state.mergeIn(instancePath, {
        searching: false,
        error: true,
      })

    case LIB_SEARCH_SET_NONE_FOUND:
      return state.mergeIn(instancePath, {
        result: List(),
        searching: false,
        initial: false,
      })

    case LIB_SEARCH_RESET_SEARCH_INSTANCE:
      return resetInstanceFilters(
        state.setIn(
          instancePath,
          initialInstanceState.set('uniqueKey', generateKey())
        ),
        searchName
      )

    case LIB_SEARCH_SET_SUBMIT_AVAILABILITY:
      return state.setIn(instancePath.concat('submitAvailable'), submitAvailable)

    case LIB_SEARCH_SAVE_INSTANCE_FILTERS:
      return state.mergeIn(['instancesFilters', searchName], {
        filterValues,
        searched: state.getIn([...instancePath, 'searched']),
      })

    case LIB_SEARCH_CLEAR_SAVED_INSTANCE_FILTERS: {
      return resetInstanceFilters(state, searchName)
    }

    case LIB_SEARCH_UPDATE_RESULT: {
      const ids = state.getIn([...instancePath, 'ids'], List())
      const searched = state.getIn([...instancePath, 'searched'], false)
      const updatedValue = fromJS(payload.values || {})

      return state.updateIn([...instancePath, 'result'], List(), result => {
        if (!ids.includes(id) && searched === true) {
          return result.unshift(updatedValue)
        }
        return result.map(item => {
          if (item.get(action.idPropName) !== id) {
            return item
          }
          return action.replace
            ? updatedValue
            : item.mergeDeep(updatedValue)
        })
      })
    }

    case LIB_SEARCH_REMOVE_RESULT: {
      return state.updateIn(
        [...instancePath, 'result'],
        List(),
        result => result.filter(item => item.get(action.idPropName) !== id)
      )
    }
  }

  return state
}
