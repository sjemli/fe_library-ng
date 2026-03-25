import { combineReducers } from 'redux'

import {
  REDUCER_NAME as dashboardReducerName,
  reducer as dashboardReducer,
} from './PrivateLayout'

import {
  REDUCER_NAME as mobileCredentialsReducerName,
  reducer as mobileCredentialsReducer,
} from './MobileCredentials'

import {
  REDUCER_NAME as accountApplicationReducerName,
  reducer as accountApplicationReducer,
} from './SignUpAccountApplication'

import {
  REDUCER_NAME as tacFormInputReducerName,
  reducer as tacFormInputReducer,
} from './TermsAndConditionsFormInput'

export default combineReducers({
  [dashboardReducerName]: dashboardReducer,
  [mobileCredentialsReducerName]: mobileCredentialsReducer,
  [accountApplicationReducerName]: accountApplicationReducer,
  [tacFormInputReducerName]: tacFormInputReducer,
})
