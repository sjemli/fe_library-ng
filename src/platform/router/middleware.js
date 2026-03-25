import {
  push,
} from 'connected-react-router'

import { getActiveLanguage } from '@leveris/platform-i18n'

import {
  AS_GO_TO,
} from './constants'

import {
  linkToFromState,
} from './utils'

export default store => next => action => {
  if (action.type === AS_GO_TO) {

    const state = store.getState()
    const activeLanguage = getActiveLanguage(state)

    return store.dispatch(
      push(
        linkToFromState(
          state,
          action.path,
          // merge active language to params, same as injectRouter does
          { ...action.params, activeLanguage },
          action.queryParams
        )
      )
    )
  } else {
    return next(action)
  }
}
