import reducer, { REDUCER_NAME } from './reducer'
import injectCodelists from './injectCodelists'
import {
  AS_CODELISTS_PREFIX,
} from './constants'

export {
  reducer,
  REDUCER_NAME,
  injectCodelists,
  AS_CODELISTS_PREFIX as CODELISTS_API_PREFIX,
}

export default injectCodelists
