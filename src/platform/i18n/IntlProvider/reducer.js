import { Map } from 'immutable'
import moment from 'moment'

import {
  AS_LOCALISATION_FETCHED,
  AS_LOCALISATION_LANGUAGE,
  AS_LOCALISATION_SET_LOCALE_MAP,
} from './constants'

const initialState = Map({
  messages: Map(),
  language: undefined,
})

export const REDUCER_NAME = 'localisations'

/**
 * Redux data transformer for intl localisation aware components
 *
 * @param {Immutable.Map} state - redux subtree store state
 * @param {Object} action - redux action to be processed
 *
 * @return {Immutable.Map} new (transformed) redux state
 */
export default (state = initialState, action) => {

  switch (action.type) {

    case AS_LOCALISATION_FETCHED: {
      const { language } = action
      const messagesPath = ['messages', language]
      const availableLocales = state.getIn(messagesPath, Map())

      return state.setIn(messagesPath, Map(action.messages).merge(availableLocales))
    }

    case AS_LOCALISATION_LANGUAGE: {
      const { language } = action
      moment.locale(state.getIn([ 'languagesLocale', language ]))
      return state.set('language', language)
    }

    case AS_LOCALISATION_SET_LOCALE_MAP: {
      const { languagesLocale } = action
      return state.set('languagesLocale', languagesLocale)
    }
  }

  return state
}
