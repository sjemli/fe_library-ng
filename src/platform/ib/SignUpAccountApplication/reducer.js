import { List } from 'immutable'

import {
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
  getInitialApiState,
} from '@leveris/library-utils/reducer'
import { RESET_STORE } from '@leveris/library-common/constants/actions'

import {
  IB_APPLICATION_LIST_ERROR,
  IB_APPLICATION_LIST_REQUEST,
  IB_APPLICATION_LIST_SUCCESS,
  IB_APPLICATION_LIST_PREFIX,
  IB_APPLICATION_DISABLE,
} from './constants'

export const REDUCER_NAME = 'accountApplicationStep'

const initialState = getInitialApiState(IB_APPLICATION_LIST_PREFIX)
  .merge({
    accountApplicationPending: undefined,
  })

export default (state = initialState, action) => {
  const {
    type,
    payload,
  } = action

  switch (type) {
    case RESET_STORE:
      return initialState

    case IB_APPLICATION_LIST_REQUEST:
      return getRequestingApiState(state, IB_APPLICATION_LIST_PREFIX)

    case IB_APPLICATION_LIST_ERROR:
      return getErrorApiState(state, IB_APPLICATION_LIST_PREFIX)

    case IB_APPLICATION_LIST_SUCCESS:
      return getLoadedApiState(state, IB_APPLICATION_LIST_PREFIX)
        .merge({
          accountApplicationPending: true,
          applicationCodes: payload.data,
        })

    case IB_APPLICATION_DISABLE:
      const {
        name,
        group,
      } = payload || {}
      const applicationCodes = state.get('applicationCodes', List())

      // find application in application list
      const indexOfApplication = applicationCodes
        .findIndex(item => (item.get('name') === name) && (item.get('group') === group))

      // set application to disabled
      const updatedApplicationCodes
        = applicationCodes.setIn([indexOfApplication, 'isDisabled'], true)

      return state.merge({ applicationCodes: updatedApplicationCodes })
  }

  return state
}
