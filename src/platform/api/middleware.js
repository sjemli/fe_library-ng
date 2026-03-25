import {
  AS_API_CALL,
} from './constants'
import {
  callApiAction,
} from './middleware/api'

export default store => next => action => {
  if (action && action.type === AS_API_CALL) {
    return callApiAction(
      next,
      store,
      action,
    )
  } else {
    return next(action)
  }
}
