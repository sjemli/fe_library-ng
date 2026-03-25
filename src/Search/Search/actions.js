import { Map } from 'immutable'
import {
  setFormNotSubmitting,
  setFormDirty,
} from '@leveris/form'
import {
  callApi,
  AS_API_RETURN_EVERY_RESPONSE,
} from '@leveris/platform-api'

//constants and actions from Search core component
import {
  LIB_SEARCH_GET_IDS_REQUEST,
  LIB_SEARCH_GET_IDS_SUCCESS,
  LIB_SEARCH_GET_IDS_ERROR,
  LIB_SEARCH_GET_RESULTS_SUCCESS,
  LIB_SEARCH_GET_RESULTS_ERROR,
  LIB_SEARCH_UPDATE_RESULT,
  LIB_SEARCH_REMOVE_RESULT,
  ITERATION_STEP,
} from '../constants'

import { setNoneFound } from '../actions'

import { paginateIds } from '../utils'

/**
 * Submit search request
 * @param {String} formName
 * @returns {Array}
 */
export const finishSearch = formName  => ([
  // enable reset button
  setFormDirty(formName, true),
  //stop search/filter button animation
  setFormNotSubmitting(formName),
])

/**
 * Submit search request
 *
 * @param {string} searchName
 * @param {function} moduleApiCall
 * @param {string} searchMethodName
 * @param {Object} searchEndpoint
 * @param {string} getMethodName
 * @param {Object} getEndpoint
 * @param {Object} data
 * @param {string} formName
 * @param {number} [pageStart]
 * @param {number} [iteration]
 * @param {boolean} [disableLazyLoad]
 * @param {Object} searchParams
 * @param {Object} getParams
 * @param {Object} sort
 * @returns {Object}
 */
export const doSearch = (
  searchName,
  moduleApiCall,
  searchMethodName,
  searchEndpoint,
  getMethodName,
  getEndpoint,
  data,
  formName,
  pageStart = 0,
  iteration = ITERATION_STEP,
  disableLazyLoad = false,
  searchParams,
  getParams,
  sort,
) => dispatch => {
  const apiCallArgs = {
    actions: {
      request: LIB_SEARCH_GET_IDS_REQUEST,
      success: resp => {
        let ids = []

        if (typeof resp === 'object' && Array.isArray(resp.id) && resp.id.length > 0) {
          if (disableLazyLoad) {
            ids = resp.id
          } else {
            ids = paginateIds(resp.id, pageStart, iteration)
          }
        }

        return [
          LIB_SEARCH_GET_IDS_SUCCESS,
          ...(Array.isArray(ids) && ids.length > 0
            ? [
              dispatch(getResult(
                searchName,
                moduleApiCall,
                getMethodName,
                getEndpoint,
                ids,
                formName,
                getParams,
              )),
            ]
            : [
              setNoneFound(searchName),
              finishSearch(formName),
            ]
          ),
        ]
      },
      error: LIB_SEARCH_GET_IDS_ERROR,
    },
    params: searchParams,
  }

  const payload = {
    filter: data,
    sort,
  }

  // dynamic name mapping from data object
  const nameMappings = data
    ? Object.keys(data).reduce((reduced, item) => {
      reduced[`filter.${item}`] = item
      return reduced
    }, {})
    : {}

  const actionPayload = {
    searchName,
    formName,
    errorMappings: {
      nameMappings,
    },
    preventFormRefresh: true,
  }

  if (searchEndpoint) {
    dispatch(
      callApi({
        endpoint: searchEndpoint,
        body: payload,
        ...apiCallArgs,
      }, actionPayload)
    )
  } else if (moduleApiCall) {
    dispatch(
      moduleApiCall({
        method: searchMethodName,
        ...apiCallArgs,
        payload,
      }, actionPayload)
    )
  }
}

/**
 * Get results list
 *
 * @param {string} searchName
 * @param {function} moduleApiCall
 * @param {string} getMethodName
 * @param {Object} getEndpoint
 * @param {Array} ids
 * @param {string} formName
 * @param {Object} getParams
 * @returns {Object}
 */
export const getResult = (
  searchName,
  moduleApiCall,
  getMethodName,
  getEndpoint,
  ids,
  formName,
  getParams,
) => (dispatch, getState) => {
  const uniqueKey = (getState().library.searchReducer ?? Map())
    .getIn(['instances', searchName, 'uniqueKey'])

  const action = {
    actions: {
      success: [
        LIB_SEARCH_GET_RESULTS_SUCCESS,
        finishSearch(formName),
      ],
      error: LIB_SEARCH_GET_RESULTS_ERROR,
    },
    params: getParams,
  }

  const payload = {
    id: ids,
  }

  const actionPayload = {
    searchName,
    formName: searchName,
    preventFormRefresh: true,
    AS_API_RETURN_EVERY_RESPONSE,
    uniqueKey,
  }

  if (getEndpoint) {
    return dispatch(callApi({
      endpoint: getEndpoint,
      body: payload,
      ...action,
    }, actionPayload))
  } else {
    return dispatch(moduleApiCall({
      method: getMethodName,
      payload,
      ...action,
    }, actionPayload))
  }
}

/**
 * Action creator to adjust search result data
 *
 * It is useful when you need to adjust search result rows from server.
 *
 * @param {Array} ids
 * @param {string} searchName
 * @param {string} idPropName
 * @param {Object} getEndpoint
 *
 * @returns {Object}
 */
export const adjustResult = (ids, searchName, idPropName, getEndpoint) => {
  const action = {
    actions: {
      success: (results = {}) => ids.map(id => {
        const result = (results.data || []).find(result => result[idPropName] === id)
        return result
          ? updateResult(id, searchName, idPropName, result, true)
          : removeResult(id, searchName, idPropName)
      }),
    },
  }

  const payload = {
    id: ids,
  }

  const actionPayload = {
    idPropName,
    searchName,
    formName: searchName,
    preventFormRefresh: true,
  }

  return callApi({
    endpoint: getEndpoint,
    body: payload,
    ...action,
  }, actionPayload)
}

/**
 * Action creator to update search result data
 *
 * It is useful when you need to update row in search result
 * without resubmitting search form
 *
 * @param {string} id
 * @param {string} searchName
 * @param {string} idPropName
 * @param {Object} values
 * @param {boolean} replace
 *
 * @returns {Object}
 */
export const updateResult = (id, searchName, idPropName, values, replace = false) => ({
  type: LIB_SEARCH_UPDATE_RESULT,
  searchName,
  idPropName,
  replace,
  payload: {
    id,
    values,
  },
})

/**
 * Action creator to remove search result data
 *
 * It is useful when you need to remove row in search result
 * without resubmitting search form
 *
 * @param {string} id
 * @param {string} searchName
 * @param {string} idPropName
 *
 * @returns {Object}
 */
export const removeResult = (id, searchName, idPropName) => ({
  type: LIB_SEARCH_REMOVE_RESULT,
  searchName,
  idPropName,
  payload: {
    id,
  },
})
