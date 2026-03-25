import { combineReducers } from 'redux'

import libReducer, { REDUCER_NAME } from './reducer'
import { reducer as legacyReducer } from './legacy'
import injectCodelists from './injectCodelists'
import {
  reloadCodeLists,
} from './actions'
import {
  getCodeList,
  codelistsPropType,
} from './utils'
import {
  useCodelist,
} from './hooks'

// add legacy reducer
const updatedReducer = combineReducers({
  'codelists': libReducer,
  'legacy': legacyReducer,
})

export {
  updatedReducer as reducer,
  REDUCER_NAME,
  injectCodelists,
  reloadCodeLists,
  getCodeList,
  codelistsPropType,
  useCodelist,
}

export default injectCodelists
