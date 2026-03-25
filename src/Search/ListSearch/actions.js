import {
  setFormNotSubmitting,
  setFormDirty,
} from '@leveris/form'
import {
  callApi,
} from '@leveris/platform-api'

//constants and actions from Search core component
import {
  LIB_SEARCH_GET_RESULTS_REQUEST,
  LIB_SEARCH_GET_RESULTS_SUCCESS,
  LIB_SEARCH_GET_RESULTS_ERROR,
} from '../constants'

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
  // eslint-disable-next-line no-unused-vars
  pageStart = 0,
  // eslint-disable-next-line no-unused-vars
  iteration = null,
  // eslint-disable-next-line no-unused-vars
  disableLazyLoad = false,
  searchParams,
  // eslint-disable-next-line no-unused-vars
  getParams,
  sort,
) => {

  return getResult(
    searchName,
    moduleApiCall,
    searchMethodName,
    getEndpoint,
    data,
    formName,
    searchParams,
    sort,
  )
}

/**
 * Get results list
 *
 * @param {string} searchName
 * @param {function} moduleApiCall
 * @param {string} searchMethodName
 * @param {Object} getEndpoint
 * @param {Object} data
 * @param {string} formName
 * @param {Object} searchParams
 * @param {Object} sort
 * @returns {Object}
 */
export const getResult = (
  searchName,
  moduleApiCall,
  searchMethodName,
  getEndpoint,
  data,
  formName,
  searchParams,
  sort,
) => (dispatch, getState) => {
  const uniqueKey = (getState().library.searchReducer ?? Map())
    .getIn(['instances', searchName, 'uniqueKey'])

  const action = {
    actions: {
      request: LIB_SEARCH_GET_RESULTS_REQUEST,
      success: [
        LIB_SEARCH_GET_RESULTS_SUCCESS,
        // enable reset button
        setFormDirty(formName, true),
        //stop search/filter button animation
        setFormNotSubmitting(formName),
      ],
      error: LIB_SEARCH_GET_RESULTS_ERROR,
    },
    params: searchParams,
  }

  const payload = {
    filter: data,
    sort,
  }

  const actionPayload = {
    formName,
    searchName,
    preventFormRefresh: true,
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
      method: searchMethodName,
      payload,
      ...action,
    }, actionPayload))
  }
}
