import { Map, fromJS } from 'immutable'

import {
  getRequestingApiState,
  getInitialApiState,
  getLoadedApiState,
  getErrorApiState,
  handleActions,
} from '@leveris/library-utils/reducer'

import {
  LIB_LOAN_RATESETS_GET_REQUEST,
  LIB_LOAN_RATESETS_GET_SUCCESS,
  LIB_LOAN_RATESETS_GET_ERROR,
  LIB_LOAN_RATESETS_RESET,
} from './constants'

const initialState = fromJS({
  data: {},
  apiState: getInitialApiState(),
})

export const REDUCER_NAME = 'rateSets'

const reducers = {
  [LIB_LOAN_RATESETS_GET_REQUEST]: state =>
    state.update('apiState', (apiState = Map()) => getRequestingApiState(apiState)),
  [LIB_LOAN_RATESETS_GET_SUCCESS]: (state, { loanType, payload }) => state
    .update('apiState', (apiState = Map()) => getLoadedApiState(apiState))
    .setIn(['data', loanType], fromJS(payload?.loanPartRateSetMappings)),
  [LIB_LOAN_RATESETS_GET_ERROR]: (state, { loanType }) => state
    .update('apiState', (apiState = Map()) => getErrorApiState(apiState))
    .setIn(['data', loanType], fromJS({})),
  [LIB_LOAN_RATESETS_RESET]: (state, { loanType }) => state
    .update('data', data => data.delete(loanType)),
}

export default handleActions(reducers, initialState)
