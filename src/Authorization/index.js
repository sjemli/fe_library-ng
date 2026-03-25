import importedComponent from 'react-imported-component'
import authorizationReducer, { REDUCER_NAME } from './common/authorization/reducer'
import  {
  LIB_AUTH_SCENARIO_PROPS,
  LIB_IN_PROGRESS_DATA_PROPS,
  LIB_AUTH_CURRENT_STEP_PROPS,
} from './common/authorization/constants'
import {
  LIB_AUTH_SCENARIO_CODES,
  LIB_AUTH_DETAIL_TYPE,
  LIB_AUTH_FIRST_STEP_INITIALIZATION_TYPE as LIB_AUTH_FIRST_STEP_INIT_TYPE,
} from './common/enums'
import { LIB_AUTH_SECURITY_DETAILS } from './config'
const Authorization = importedComponent(() => import('./Authorization'))

export {
  Authorization,
  LIB_AUTH_SCENARIO_CODES,
  LIB_AUTH_DETAIL_TYPE,
  LIB_AUTH_SECURITY_DETAILS,
  LIB_AUTH_FIRST_STEP_INIT_TYPE,
  LIB_AUTH_SCENARIO_PROPS,
  LIB_AUTH_CURRENT_STEP_PROPS,
  LIB_IN_PROGRESS_DATA_PROPS,
  REDUCER_NAME,
  authorizationReducer,
}

export default Authorization
