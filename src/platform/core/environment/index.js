import environmentReducer, { REDUCER_NAME } from './reducer'
import { FEATURE_FLAGS } from './constants'
import { setEnvironments } from './actions'
import { getEnvironment } from './utils'
import { injectEnv } from './decorator'

export {
  setEnvironments,
  getEnvironment,
  environmentReducer,
  injectEnv,
  REDUCER_NAME,
  FEATURE_FLAGS,
}
