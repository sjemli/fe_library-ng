import { injectRights, componentRights } from './decorator'
import {
  injectEntityRights,
} from './entityDecorator'
import { CUSTOM_DYNAMIC_RIGHT } from './constants'
import {
  loadRights,
} from './actions'
import reducer, {
  REDUCER_NAME,
} from './reducer'
import {
  rightsStateSelector,
} from './selectors'
import {
  getRightsFromState,
  getCheckRights,
} from './utils'
import { useHasRights, useRights } from './hooks'

export {
  reducer,
  REDUCER_NAME,
  loadRights,
  injectRights,
  injectEntityRights,
  componentRights,
  rightsStateSelector,
  getCheckRights,
  getRightsFromState,
  useHasRights,
  useRights,
  CUSTOM_DYNAMIC_RIGHT,
}
