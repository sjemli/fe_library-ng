import { combineReducers } from 'redux'

import rateSetsReducer, {
  REDUCER_NAME as RATE_SETS_REDUCER_NAME,
} from './rateSets/reducer'

export const REDUCER_NAME = 'lib-loan'

export default combineReducers({
  [RATE_SETS_REDUCER_NAME]: rateSetsReducer,
})
